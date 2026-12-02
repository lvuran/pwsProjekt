package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.NotificationCategory;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.enumereation.NotificationState;
import tvz.hr.pws.projekt.repository.NotificationCategoryRepository;
import tvz.hr.pws.projekt.repository.NotificationRepository;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.NotificationService;
import tvz.hr.pws.projekt.service.UserService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class NotificationServiceImpl implements NotificationService {
    private final NotificationRepository notificationRepository;
    private final NotificationCategoryRepository notificationCategoryRepository;
    private final UserRepository userRepository;
    private final LogsService logsService;
    private final UserService userService;

    @Value("${image.directory:C:/Users/lejla/Documents/faks/web/pwsProjekt/images}")
    private String imageDirectory;


    public NotificationServiceImpl(NotificationRepository notificationRepository, NotificationCategoryRepository notificationCategoryRepository, UserRepository userRepository, LogsService logsService, UserService userService) {
        this.notificationRepository = notificationRepository;
        this.notificationCategoryRepository = notificationCategoryRepository;
        this.userRepository = userRepository;
        this.logsService = logsService;
        this.userService = userService;
    }


    @Override
    public Long createNotification(NotificationDTO notificationDTO, String name) {
        Notification notification = new Notification();
        notification.setTitle(notificationDTO.getTitle());
        notification.setDescription(notificationDTO.getDescription());
        Optional<AppUser> user = userRepository.findByUsername(name);
        user.ifPresent(notification::setUser);
        notification.setPosted(LocalDateTime.now());
        notification.setActive(true);
        NotificationCategory category =  notificationCategoryRepository.findByName(notificationDTO.getCategory());
        notification.setCategory(category);

        notification.setState(notificationDTO.getState());
        logsService.save(
                "INFO",
                "PostService",
                "Nova obavijest ."
                        + ", Korisnik=" + notification.getUser().getId()
                        + ", Naslov=" + notification.getTitle(),
                null
        );
        return notificationRepository.save(notification).getId();


    }

    @Override
    public NotificationDTO fetchNotificationById(Long notificationId) {
        try {
            NotificationDTO notification = notificationRepository.findById(notificationId).map(this::mapDTO).orElseThrow(()-> new RuntimeException("Notification not found"));
            return notification;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }

    }

    @Override
    public Long updateNotification(NotificationDTO notification) {
        try {
            Notification notification1 = notificationRepository.findById(notification.getId()).orElseThrow(()-> new RuntimeException("Obavijest nije pronađena"));
            notification1.setPosted(LocalDateTime.now());
            if (notification.getDescription()!=null){
            notification1.setDescription(notification.getDescription());}
            if (notification.getTitle()!= null) {
            notification1.setTitle(notification.getTitle());}
            if (notification.getCategory()!=null) {
                NotificationCategory category =  notificationCategoryRepository.findByName(notification.getCategory());
                notification1.setCategory(category);
            }
            if(notification.getState()!= null) {
                notification1.setState(notification.getState());
            }

            notificationRepository.save(notification1);
            return notification.getId();
        } catch (Exception e){
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }

    }

    @Override
    public Boolean deleteNotification(Long id) {
        try {
            Notification notification = notificationRepository.findById(id).orElseThrow(()-> new RuntimeException("Obavijest nije pronadena" + id));
            notificationRepository.delete(notification);
            return Boolean.TRUE;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }

    }

    @Override
    public List<NotificationDTO> getAllNotifications() {
        return mapDtos(notificationRepository.findAll().stream().filter(r -> r.getState().equals(NotificationState.ACTIVE)).toList());
    }

    @Override
    public Boolean deactivateNotification(Long id) {
        try {
            Notification notification = notificationRepository.findById(id).orElseThrow(() -> new RuntimeException("Obavijest nije pronadena"));
            notification.setState(NotificationState.INACTIVE);
            notificationRepository.save(notification);
            return Boolean.TRUE;
        } catch (Exception e){
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public List<NotificationDTO> getAllNotificationsByUser(String username) {
        try {
            Optional<AppUser> user = userRepository.findByUsername(username);
            List<Notification> notifications = notificationRepository.findByUserId(user.get().getId());
            return mapDtos(notifications);
        } catch (Exception e) {
            logsService.save("ERROR",
                    "NotificationService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public List<NotificationCategory> getCategories() {
        return notificationCategoryRepository.findAll();
    }

    @Override
    public Boolean saveCategory(String name) {
        notificationCategoryRepository.save(new NotificationCategory(name));
        return Boolean.TRUE;
    }

    @Override
    public Boolean deleteCategory(String name) {
        NotificationCategory notification = notificationCategoryRepository.findByName(name);

        notificationCategoryRepository.delete(notification);
        return Boolean.TRUE;
    }

    @Override
    public String uploadNotificationImage(Long notificationId, MultipartFile file) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Path uploadPath = Paths.get(imageDirectory);
        try {
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String fileName = "notification_" + notificationId + "_" + file.getOriginalFilename();
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            notification.setImagePath(fileName);
            notificationRepository.save(notification);

            return fileName;
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload image: " + e.getMessage());
        }
    }

    @Override
    public String updateNotificationImage(Long notificationId, MultipartFile file) {
        deleteNotificationImage(notificationId);
        return uploadNotificationImage(notificationId, file);
    }

    @Override
    public Boolean deleteNotificationImage(Long userId) {
        Notification notification = notificationRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        if (notification.getImagePath() != null) {
            Path imagePath = Paths.get(imageDirectory).resolve(notification.getImagePath());
            try {
                Files.deleteIfExists(imagePath);
                notification.setImagePath(null);
                notificationRepository.save(notification);
                return Boolean.TRUE;
            } catch (IOException e) {
                throw new RuntimeException("Failed to delete image: " + e.getMessage());

            }
        }
        return Boolean.FALSE;
    }


    private List<NotificationDTO> mapDtos(List<Notification> notifications){
        List<NotificationDTO> dtos = notifications.stream().map(this::mapDTO
        ).toList();
        return dtos;
    }

    private NotificationDTO mapDTO(Notification notification) {
        if (notification.getUser() != null) {
        return new NotificationDTO(
                notification.getId(),
                notification.getTitle(),
                notification.getDescription(),
                notification.getUser().getId(),
                notification.getUser().getUsername(),
                notification.getImagePath(),

                notification.getCategory().getName(),
                notification.getState(),
                notification.getPosted());
        } else {
            return new NotificationDTO(
                    notification.getId(),
                    notification.getTitle(),
                    notification.getDescription(),
                    null,
                    null,
                    notification.getImagePath(),

                    notification.getCategory().getName(),
                    notification.getState(),
                    notification.getPosted());
        }}
}

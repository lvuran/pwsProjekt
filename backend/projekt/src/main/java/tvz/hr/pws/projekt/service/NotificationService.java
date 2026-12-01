package tvz.hr.pws.projekt.service;

import org.springframework.web.multipart.MultipartFile;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.model.NotificationCategory;

import java.util.List;

public interface NotificationService {

    Long createNotification(NotificationDTO notificationDTO, String name);
    NotificationDTO fetchNotificationById(Long notificationId);
    Long updateNotification(NotificationDTO notification);
    Boolean deleteNotification(Long id);
    List<NotificationDTO> getAllNotifications();
    Boolean deactivateNotification(Long id);
    List<NotificationDTO> getAllNotificationsByUser(String name);
    List<NotificationCategory> getCategories();
    Boolean saveCategory(String name);
    Boolean deleteCategory(String name);
    String uploadNotificationImage(Long userId, MultipartFile file);
    String updateNotificationImage(Long userId, MultipartFile file);
    Boolean deleteNotificationImage(Long userId);
}

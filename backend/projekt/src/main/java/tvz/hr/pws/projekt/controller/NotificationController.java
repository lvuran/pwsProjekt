package tvz.hr.pws.projekt.controller;


import org.apache.coyote.Response;
import org.aspectj.weaver.ast.Not;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.model.NotificationCategory;
import tvz.hr.pws.projekt.model.enumereation.NotificationState;
import tvz.hr.pws.projekt.service.NotificationService;
import tvz.hr.pws.projekt.service.UserService;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/notification")
public class NotificationController {
    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @Secured({"ROLE_EDITOR"})
    @PostMapping("/create")
    public ResponseEntity<Long> create(@RequestBody NotificationDTO notificationDTO, Principal principal) {
        return ResponseEntity.ok(notificationService.createNotification(notificationDTO, principal.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<NotificationDTO> getById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.fetchNotificationById(id));
    }

    @Secured({"ROLE_EDITOR"})
    @PatchMapping("/edit")
    public ResponseEntity<Long> editNotification(@RequestBody NotificationDTO notificationDTO) {
        return ResponseEntity.ok(notificationService.updateNotification(notificationDTO));
    }

    @Secured({"ROLE_EDITOR"})
    @PatchMapping("/deactivate/{id}")
    public ResponseEntity<Boolean> deactivateNotification(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.deactivateNotification(id));
    }

    @Secured({"ROLE_EDITOR"})
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> deleteNotification(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.deleteNotification(id));
    }

    @GetMapping("/all")
    public ResponseEntity<List<NotificationDTO>> getAll(){
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }

    @Secured({"ROLE_EDITOR"})
    @PatchMapping("/update")
    public ResponseEntity<Long> updateNotification (@RequestBody NotificationDTO notificationDTO) {
        return ResponseEntity.ok(notificationService.updateNotification(notificationDTO));
    }

    @Secured({"ROLE_EDITOR"})
    @GetMapping("/user")
    public ResponseEntity<List<NotificationDTO>> getNotificationByUser (Principal principal) {
        return ResponseEntity.ok(notificationService.getAllNotificationsByUser(principal.getName()));
    }


    @GetMapping("/category")
    public ResponseEntity<List<NotificationCategory>> getCategories() {
        return ResponseEntity.ok(notificationService.getCategories());
    }

    @Secured({"ROLE_EDITOR"})
    @PostMapping("/category/create/{name}")
    public ResponseEntity<Boolean> saveCategory(@PathVariable("name") String category) {
        return ResponseEntity.ok(notificationService.saveCategory(category));
    }

    @Secured({"ROLE_EDITOR"})
    @DeleteMapping("/category/delete/{name}")
    public ResponseEntity<Boolean> deleteCategory(@PathVariable("name") String category) {
        return ResponseEntity.ok(notificationService.deleteCategory(category));
    }

    @Secured({"ROLE_EDITOR"})
    @PostMapping("/{notificationId}/image")
    public ResponseEntity<String> uploadNotificationImage(
            @PathVariable Long notificationId,
            @RequestParam("file") MultipartFile file) {

        return ResponseEntity.ok(
                notificationService.uploadNotificationImage(notificationId, file)
        );
    }

    @Secured({"ROLE_EDITOR"})
    @PutMapping("/{notificationId}/image")
    public ResponseEntity<String> updateNotificationImage(
            @PathVariable Long notificationId,
            @RequestParam("file") MultipartFile file) {

        return ResponseEntity.ok(
                notificationService.updateNotificationImage(notificationId, file)
        );
    }

    @Secured({"ROLE_EDITOR"})
    @DeleteMapping("/{notificationId}/image")
    public ResponseEntity<Boolean> deleteNotificationImage(
            @PathVariable Long notificationId) {

        return ResponseEntity.ok(
                notificationService.deleteNotificationImage(notificationId)
        );
    }


    @Value("${image.directory:C:/Users/lejla/Documents/faks/web/pwsProjekt/images}")
    private String imageDirectory;


    @GetMapping("/images/{fileName}")
    public ResponseEntity<Resource> getImage(@PathVariable String fileName)
            throws IOException {

        Path path = Paths.get(imageDirectory).resolve(fileName).normalize();

        Resource resource = new UrlResource(path.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok()
                .contentType(MediaTypeFactory.getMediaType(resource)
                        .orElse(MediaType.APPLICATION_OCTET_STREAM))
                .body(resource);
    }

}

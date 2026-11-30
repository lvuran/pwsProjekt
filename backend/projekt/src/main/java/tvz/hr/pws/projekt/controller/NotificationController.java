package tvz.hr.pws.projekt.controller;


import org.apache.coyote.Response;
import org.aspectj.weaver.ast.Not;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.model.NotificationCategory;
import tvz.hr.pws.projekt.model.enumereation.NotificationState;
import tvz.hr.pws.projekt.service.NotificationService;
import tvz.hr.pws.projekt.service.UserService;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/notification")
public class NotificationController {
    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @PostMapping("/create")
    public ResponseEntity<Boolean> create(@RequestBody NotificationDTO notificationDTO, Principal principal) {
        return ResponseEntity.ok(notificationService.createNotification(notificationDTO, principal.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<NotificationDTO> getById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.fetchNotificationById(id));
    }

    @PatchMapping("/edit")
    public ResponseEntity<Boolean> editNotification(@RequestBody NotificationDTO notificationDTO) {
        return ResponseEntity.ok(notificationService.updateNotification(notificationDTO));
    }

    @PatchMapping("/deactivate/{id}")
    public ResponseEntity<Boolean> deactivateNotification(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.deactivateNotification(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> deleteNotification(@PathVariable("id") Long id) {
        return ResponseEntity.ok(notificationService.deleteNotification(id));
    }

    @GetMapping("/all")
    public ResponseEntity<List<NotificationDTO>> getAll(){
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }

    @PatchMapping("/update")
    public ResponseEntity<Boolean> updateNotification (@RequestBody NotificationDTO notificationDTO) {
        return ResponseEntity.ok(notificationService.updateNotification(notificationDTO));
    }

    @GetMapping("/user")
    public ResponseEntity<List<NotificationDTO>> getNotificationByUser (Principal principal) {
        return ResponseEntity.ok(notificationService.getAllNotificationsByUser(principal.getName()));
    }


    @GetMapping("/category")
    public ResponseEntity<List<NotificationCategory>> getCategories() {
        return ResponseEntity.ok(notificationService.getCategories());
    }

    @PostMapping("/category/create/{name}")
    public ResponseEntity<Boolean> saveCategory(@PathVariable("name") String category) {
        return ResponseEntity.ok(notificationService.saveCategory(category));
    }

    @DeleteMapping("/category/delete/{name}")
    public ResponseEntity<Boolean> deleteCategory(@PathVariable("name") String category) {
        return ResponseEntity.ok(notificationService.deleteCategory(category));
    }

    @PostMapping("/images")
    public ResponseEntity<Boolean> image(){
        return ResponseEntity.ok(Boolean.TRUE);
    }

}

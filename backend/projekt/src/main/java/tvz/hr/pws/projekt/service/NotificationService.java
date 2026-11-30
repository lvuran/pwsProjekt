package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.NotificationCategory;
import tvz.hr.pws.projekt.model.enumereation.NotificationState;

import java.util.List;

public interface NotificationService {

    Boolean createNotification(NotificationDTO notificationDTO, String name);
    NotificationDTO fetchNotificationById(Long notificationId);
    Boolean updateNotification(NotificationDTO notification);
    Boolean deleteNotification(Long id);
    List<NotificationDTO> getAllNotifications();
    Boolean deactivateNotification(Long id);
    List<NotificationDTO> getAllNotificationsByUser(String name);
    List<NotificationCategory> getCategories();
    Boolean saveCategory(String name);
    Boolean deleteCategory(String name);
}

package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.model.Notification;

import java.util.List;

public interface NotificationService {

    Boolean createNotification(NotificationDTO notificationDTO);
    NotificationDTO fetchNotificationById(Long notificationId);
    Boolean updateNotification(NotificationDTO notification);
    Boolean deleteNotification(Long id);
    List<NotificationDTO> getAllNotifications();
    Boolean deactivateNotification(Long id);
    List<NotificationDTO> getAllNotificationsByUser();
}

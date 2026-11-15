package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.Notification;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
}

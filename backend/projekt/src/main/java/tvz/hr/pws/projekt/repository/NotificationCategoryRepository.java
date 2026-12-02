package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.NotificationCategory;

@Repository
public interface NotificationCategoryRepository extends JpaRepository<NotificationCategory, Long> {
    NotificationCategory findByName(String name);
}

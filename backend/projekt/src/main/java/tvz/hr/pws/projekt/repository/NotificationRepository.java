package tvz.hr.pws.projekt.repository;

import org.aspectj.weaver.ast.Not;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.Report;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserId(Long id);
}

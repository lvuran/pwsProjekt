package tvz.hr.pws.projekt.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.Request;

import java.util.List;

@Repository
public interface ReportRepository  extends JpaRepository<Report, Long> {
    List<Report> findByUserId(Long id);
}

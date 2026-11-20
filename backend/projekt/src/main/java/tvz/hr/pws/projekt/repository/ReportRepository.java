package tvz.hr.pws.projekt.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.Report;

@Repository
public interface ReportRepository  extends JpaRepository<Report, Long> {
}

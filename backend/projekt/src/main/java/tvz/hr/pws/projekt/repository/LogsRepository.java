package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;

@Repository
public interface LogsRepository extends JpaRepository<AppLog, Long> {
}

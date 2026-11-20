package tvz.hr.pws.projekt.repository;

import org.springframework.data.convert.ReadingConverter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.Humanitarian;

@Repository
public interface HumanitarianRepository extends JpaRepository<Humanitarian, Long> {
    Humanitarian findByUserId(Long id);
}

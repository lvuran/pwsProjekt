package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.util.List;

@Repository
public interface RequestRepository extends JpaRepository<Request, Long> {
    List<Request> findByHelpType(HelpType type);
    List<Request> findByUserId(Long id);
    List<Request> findByHumanitarianId(Long id);
}

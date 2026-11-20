package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.Stock;

import java.util.List;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {
    List<Stock> findByHumanitarianId(Long id);
}

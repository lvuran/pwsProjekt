package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.StockDTO;

import java.util.List;

public interface StockService {

    Boolean createStock(StockDTO stockDTO);
    StockDTO fetchStockById(Long stockId);
    Boolean updateStock(StockDTO stockDTO);
    Boolean deleteStock(Long id);
    List<StockDTO> getAllStockByHumanitarian(Long humanitarianId);
}

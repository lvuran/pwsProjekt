package tvz.hr.pws.projekt.service.implementation;

import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.StockDTO;
import tvz.hr.pws.projekt.service.StockService;

import java.util.List;

@Service
public class StockServiceImpl implements StockService {
    @Override
    public Boolean createStock(StockDTO stockDTO) {
        return null;
    }

    @Override
    public StockDTO fetchStockById(Long stockId) {
        return null;
    }

    @Override
    public Boolean updateStock(StockDTO stockDTO) {
        return null;
    }

    @Override
    public Boolean deleteStock(Long id) {
        return null;
    }

    @Override
    public List<StockDTO> getAllStockByHumanitarian(Long humanitarianId) {
        return List.of();
    }
}

package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.StockDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.Stock;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.repository.HumanitarianRepository;
import tvz.hr.pws.projekt.repository.LogsRepository;
import tvz.hr.pws.projekt.repository.StockRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.StockService;
import tvz.hr.pws.projekt.service.UserService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class StockServiceImpl implements StockService {
    private final HumanitarianRepository humanitarianRepository;
    private final StockRepository stockRepository;
    private final LogsService logsService;
    private final UserService userService;

    public StockServiceImpl(HumanitarianRepository humanitarianRepository, StockRepository stockRepository, LogsRepository logsRepository, LogsService logsService, UserService userService) {
        this.humanitarianRepository = humanitarianRepository;
        this.stockRepository = stockRepository;
        this.logsService = logsService;
        this.userService = userService;
    }


    @Override
    public Boolean createStock(StockDTO stockDTO) {
        Stock stock = new Stock();
        Optional<Humanitarian> user = humanitarianRepository.findById(stockDTO.getHumanitarianId());
        user.ifPresent(stock::setHumanitarian);
        stock.setHelpType(stockDTO.getHelpType());
        stock.setName(stockDTO.getName());
        stock.setStock(stockDTO.getStock());
        stockRepository.save(stock);
        logsService.save(
                "INFO",
                "PostService",
                "Nova obavijest ."
                        + ", Korisnik=" + stock.getHumanitarian().getId()
                        + ", Naslov=" + stock.getName(),
                null
        );
        return Boolean.TRUE;
    }

    @Override
    public StockDTO fetchStockById(Long stockId) {
        try {
            StockDTO stockDTO = stockRepository.findById(stockId).map(this::mapDTO).orElseThrow(()-> new RuntimeException("Stock not found"));
            return stockDTO;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "StockService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public Boolean updateStock(StockDTO stockDTO) {
        try {
            Stock stock1 = stockRepository.findById(stockDTO.getId()).orElseThrow(()-> new RuntimeException("Stock nije pronađena"));
            stock1.setHelpType(stockDTO.getHelpType());
            stock1.setName(stockDTO.getName());
            stock1.setStock(stockDTO.getStock());
            stockRepository.save(stock1);
            return Boolean.TRUE;
        } catch (Exception e){
            logsService.save("ERROR",
                    "StockService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public Boolean deleteStock(Long id) {
        try {
            Stock stock = stockRepository.findById(id).orElseThrow(()-> new RuntimeException("Stock nije pronadena" + id));
            stockRepository.delete(stock);
            return Boolean.TRUE;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "StockService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public List<StockDTO> getAllStockByHumanitarian(Long humanitarianId) {
        AppUser user = userService.loadCurrentUser();
        Humanitarian humanitarian = humanitarianRepository.findByUserId(user.getId());
        List<Stock> stock = stockRepository.findByHumanitarianId(humanitarian.getId());
        return mapDtos(stock);
    }


    private List<StockDTO> mapDtos(List<Stock> stocks){
        List<StockDTO> dtos = stocks.stream().map(this::mapDTO).toList();
        return dtos;
    }

    private StockDTO mapDTO(Stock stock) {
        return new StockDTO(
                stock.getId(),
                stock.getHumanitarian().getId(),
                stock.getHelpType(),
                stock.getName(),
                stock.getStock());
    }
}

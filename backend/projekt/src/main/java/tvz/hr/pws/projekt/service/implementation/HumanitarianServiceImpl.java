package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.HumanitarianDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.model.Stock;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.repository.HumanitarianRepository;
import tvz.hr.pws.projekt.repository.RequestRepository;
import tvz.hr.pws.projekt.service.HumanitarianService;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.RequestService;
import tvz.hr.pws.projekt.service.UserService;

import java.util.List;
import java.util.Optional;

@Service
public class HumanitarianServiceImpl implements HumanitarianService {
    private final HumanitarianRepository humanitarianRepository;
    private final LogsService logsService;
    private final RequestService requestService;
    private final RequestRepository requestRepository;
    private final UserService userService;

    public HumanitarianServiceImpl(HumanitarianRepository humanitarianRepository, LogsService logsService, RequestService requestService, RequestRepository requestRepository, UserService userService) {
        this.humanitarianRepository = humanitarianRepository;
        this.logsService = logsService;
        this.requestService = requestService;
        this.requestRepository = requestRepository;
        this.userService = userService;
    }

    @Override
    public List<HumanitarianDTO> getAllHumanitarians() {
        return mapDtos(humanitarianRepository.findAll());

    }

    @Override
    public Boolean acceptRequest(Long requestId) {

        Humanitarian humanitarian = humanitarianRepository.findByUserId(userService.loadCurrentUser().getId());
        try {
            Request request = requestRepository.findById(requestId).orElseThrow(()-> new RuntimeException("request not found"));
            request.setHumanitarian(humanitarian);
            requestRepository.save(request);
            return Boolean.TRUE;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "HumanitarianService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public HumanitarianDTO fetchHumanitarianById(Long humanitarianId) {
        try {
            HumanitarianDTO humanitarianDTO = humanitarianRepository.findById(humanitarianId).map(this::mapDTO).orElseThrow(()-> new RuntimeException("Humanitarian not found"));
            return humanitarianDTO;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "HumanitarianService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }


    private List<HumanitarianDTO> mapDtos(List<Humanitarian> humanitarians){
        List<HumanitarianDTO> dtos = humanitarians.stream().map(this::mapDTO).toList();
        return dtos;
    }

    private HumanitarianDTO mapDTO(Humanitarian humanitarian) {
        return new HumanitarianDTO(
                humanitarian.getId(),
                humanitarian.getUser().getId(),
                humanitarian.getHelpTypes(),
                humanitarian.getStocks(),
                requestService.mapDtos(humanitarian.getAcceptedRequests()));
    }

}

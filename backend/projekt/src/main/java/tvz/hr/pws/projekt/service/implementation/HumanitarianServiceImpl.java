package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.HumanitarianDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.Request;

import tvz.hr.pws.projekt.model.enumereation.Accepted;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.repository.HumanitarianRepository;
import tvz.hr.pws.projekt.repository.RequestRepository;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.HumanitarianService;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.RequestService;
import tvz.hr.pws.projekt.service.UserService;

import java.util.List;
import java.util.Optional;

@Service
public class HumanitarianServiceImpl implements HumanitarianService {
    private final HumanitarianRepository humanitarianRepository;
    private final UserRepository userRepository;
    private final LogsService logsService;
    private final RequestService requestService;
    private final RequestRepository requestRepository;
    private final UserService userService;

    public HumanitarianServiceImpl(HumanitarianRepository humanitarianRepository, UserRepository userRepository, LogsService logsService, RequestService requestService, RequestRepository requestRepository, UserService userService) {
        this.humanitarianRepository = humanitarianRepository;
        this.userRepository = userRepository;
        this.logsService = logsService;
        this.requestService = requestService;
        this.requestRepository = requestRepository;
        this.userService = userService;
    }

    @Override
    public List<HumanitarianDTO> getAllHumanitarians() {

        List<Humanitarian> humanitarians = humanitarianRepository.findAll();
        humanitarians = humanitarians.stream().filter(h -> h.getAccepted().equals(Accepted.ACCEPTED)).toList();
        return mapDtos(humanitarians);
    }

    @Override
    public List<HumanitarianDTO> getAllNewHumanitarians() {
        return mapDtos(humanitarianRepository.findAll().stream().filter(h -> h.getAccepted().equals(Accepted.UNDECIDED)).toList());
    }

    @Override
    public Boolean acceptRequest(Long requestId) {

         try {
            Request request = requestRepository.findById(requestId).orElseThrow(()-> new RuntimeException("request not found"));
           request.setAccepted(Boolean.TRUE);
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
    public Boolean rejectRequest(Long requestId) {
            try {
                Request request = requestRepository.findById(requestId).orElseThrow(()-> new RuntimeException("request not found"));
                request.setAccepted(Boolean.FALSE);
                request.setActive(Boolean.FALSE);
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
            Humanitarian humanitarianDTO = humanitarianRepository.findByUserId(humanitarianId);
            return this.mapDTO(humanitarianDTO);
        } catch (Exception e) {
            logsService.save("ERROR",
                    "HumanitarianService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public List<RequestDTO> fetchAcceptedByHumanitarian(String name) {

        Humanitarian humanitarian = humanitarianRepository.findByUserId(userRepository.findByUsername(name).get().getId());
            List<Request> requests = requestRepository.findByHumanitarianId(humanitarian.getId());
            return requestService.mapDtos(requests.stream().filter(request -> (request.getAccepted()==Boolean.TRUE) && (request.getActive()==Boolean.TRUE)).toList());
    }


    @Override
    public List<RequestDTO> fetchIncomingByHumanitarian(String name) {
        Optional<AppUser> user = userRepository.findByUsername(name);
        Humanitarian humanitarian = humanitarianRepository.findByUserId(userRepository.findByUsername(name).get().getId());
        List<Request> requests = requestRepository.findByHumanitarianId(humanitarian.getId());
        return requestService.mapDtos(requests.stream().filter(request -> (request.getAccepted()==Boolean.FALSE) && (request.getActive()==Boolean.TRUE) ).toList());
    }

    @Override
    public Boolean acceptHumanitarian(Long id) {
        Humanitarian humanitarian = humanitarianRepository.findById(id).orElseThrow(()-> new RuntimeException("Humanitarian not found"));
        humanitarian.setAccepted(Accepted.ACCEPTED);
        humanitarianRepository.save(humanitarian);
        return Boolean.TRUE;
    }

    @Override
    public Boolean rejectHumanitarian(Long id) {
        Humanitarian humanitarian = humanitarianRepository.findById(id).orElseThrow(()-> new RuntimeException("Humanitarian not found"));
        humanitarian.setAccepted(Accepted.REJECTED);
        humanitarianRepository.save(humanitarian);
        return Boolean.TRUE;
    }


    private List<HumanitarianDTO> mapDtos(List<Humanitarian> humanitarians){
        List<HumanitarianDTO> dtos = humanitarians.stream().map(this::mapDTO).toList();
        return dtos;
    }

    private HumanitarianDTO mapDTO(Humanitarian humanitarian) {

        return new HumanitarianDTO(
                humanitarian.getId(),
                humanitarian.getUser().getId(),
                humanitarian.getUser().getAddress(),
                humanitarian.getUser().getName(),
                humanitarian.getUser().getEmail(),
                humanitarian.getUser().getPhoneNum(),
                humanitarian.getHelpTypes(),
                requestService.mapDtos(humanitarian.getAcceptedRequests()),
                humanitarian.getAccepted());
    }

}

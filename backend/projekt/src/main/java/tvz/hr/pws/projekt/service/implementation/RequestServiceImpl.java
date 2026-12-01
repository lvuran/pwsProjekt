package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.repository.HumanitarianRepository;
import tvz.hr.pws.projekt.repository.NotificationRepository;
import tvz.hr.pws.projekt.repository.RequestRepository;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.HumanitarianService;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.RequestService;
import tvz.hr.pws.projekt.service.UserService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class RequestServiceImpl implements RequestService {
    private final RequestRepository requestRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final LogsService logsService;
    private final HumanitarianRepository humanitarianRepository;

    public RequestServiceImpl(RequestRepository requestRepository, UserRepository userRepository, UserRepository userRepository1, UserService userService, LogsService logsService, HumanitarianRepository humanitarianRepository) {
        this.requestRepository = requestRepository;
        this.userRepository = userRepository1;
        this.userService = userService;
        this.logsService = logsService;
        this.humanitarianRepository = humanitarianRepository;
    }


    @Override
    public Boolean createRequest(RequestDTO requestDTO, String name) {
        Request request = new Request();
        Optional<AppUser> user = userRepository.findByUsername(name);
        request.setUser(user.get());
        request.setHelpType(requestDTO.getHelpType());
        request.setTitle(requestDTO.getTitle());
        request.setDescription(requestDTO.getDescription());
        request.setPosted(LocalDateTime.now());
        request.setActive(true);
        request.setPlace(requestDTO.getPlace());
        request.setAddress(requestDTO.getAddress());
        request.setX(requestDTO.getX());
        request.setY(requestDTO.getY());
        request.setAccepted(Boolean.FALSE);
        Optional<Humanitarian> humanitarian = humanitarianRepository.findById(requestDTO.getHumanitarianId());
        if (humanitarian.isPresent()) {
        request.setHumanitarian(humanitarian.get());
        }else {
            return Boolean.FALSE;
        }
        requestRepository.save(request);
        logsService.save(
                "INFO",
                "RequestService",
                "Novi zahtjev ."
                        + ", Korisnik=" + request.getUser().getId()
                        + ", Opis=" + request.getDescription(),
                null
        );
        return Boolean.TRUE;
    }

    @Override
    public RequestDTO fetchRequestById(Long requestId) {
        try {
            RequestDTO request = requestRepository.findById(requestId).map(this::mapDTO).orElseThrow(()-> new RuntimeException("Request not found"));
            return request;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public Boolean updateRequest(RequestDTO requestDTO) {
        try {
            Request request1 = requestRepository.findById(requestDTO.getId()).orElseThrow(()-> new RuntimeException("report nije pronađena"));
            request1.setHelpType(requestDTO.getHelpType());
            request1.setTitle(requestDTO.getTitle());
            request1.setDescription(requestDTO.getDescription());
            request1.setPosted(LocalDateTime.now());
            request1.setActive(true);
            request1.setPlace(requestDTO.getPlace());
            request1.setAddress(requestDTO.getAddress());
            request1.setX(requestDTO.getX());
            request1.setY(requestDTO.getY());
            return Boolean.TRUE;
        } catch (Exception e){
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public Boolean deleteRequest(Long id) {
        try {
            AppUser user = userService.loadCurrentUser();
            Request request = requestRepository.findById(id).orElseThrow(()-> new RuntimeException("request nije pronadena" + id));
            requestRepository.delete(request);
            return Boolean.TRUE;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }

    }

    @Override
    public List<RequestDTO> getAllRequestsByUser(String name) {
        try {
            Optional<AppUser> user = userRepository.findByUsername(name);
            List<Request> requests = requestRepository.findByUserId(user.get().getId());
            return mapDtos(requests);
        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public Boolean deactivateRequest(Long id) {
        try {
            Request request = requestRepository.findById(id).orElseThrow(() -> new RuntimeException("Request nije pronađena"));
            request.setActive(false);
            requestRepository.save(request);
            logsService.save(
                    "INFO",
                    "RequestService",
                    "Deaktiviran zahtjev " + id,
                    null
            );
            return Boolean.TRUE;


        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }
    }

    @Override
    public List<RequestDTO> getAllRequestsByHelpType(HelpType type) {
        try {
            List<Request> requests = requestRepository.findByHelpType(type);
            return mapDtos(requests);
        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public List<RequestDTO> getAll() {
        try {
            List<Request> requests = requestRepository.findAll();
            return mapDtos(requests);
        } catch (Exception e) {
            logsService.save("ERROR",
                    "RequestService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public List<RequestDTO> mapDtos(List<Request> requests){
        List<RequestDTO> dtos = requests.stream().map(this::mapDTO).toList();
        return dtos;
    }

    private RequestDTO mapDTO(Request request) {
        return new RequestDTO(
                request.getId(),
                request.getUser().getPhoneNum(),
                request.getUser().getName().concat(" ".concat(request.getUser().getSurname())),
                request.getAccepted(),
                request.getHumanitarian().getId(),
                request.getY(),
                request.getX(),
                request.getAddress(),
                request.getPlace(),
                request.getActive(),
                request.getPosted(),
                request.getDescription(),
                request.getTitle(),
                request.getHelpType(),
                request.getUser().getId(),
                request.getUser().getEmail());
    }

}


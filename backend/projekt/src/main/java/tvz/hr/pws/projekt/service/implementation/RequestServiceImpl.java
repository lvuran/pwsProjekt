package tvz.hr.pws.projekt.service.implementation;

import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.service.RequestService;

import java.util.List;

@Service
public class RequestServiceImpl implements RequestService {
    @Override
    public Boolean createRequest(RequestDTO requestDTO) {
        return null;
    }

    @Override
    public RequestDTO fetchRequestById(Long requestId) {
        return null;
    }

    @Override
    public Boolean updateRequest(RequestDTO requestDTO) {
        return null;
    }

    @Override
    public Boolean deleteRequest(Long id) {
        return null;
    }

    @Override
    public List<RequestDTO> getAllRequestsByUser(Long userId) {
        return List.of();
    }

    @Override
    public Boolean deactivateRequest(Long id) {
        return null;
    }

    @Override
    public List<RequestDTO> getAllRequestsByHelpType(HelpType type) {
        return List.of();
    }
}

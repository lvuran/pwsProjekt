package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.dto.StockDTO;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.util.List;

public interface RequestService {


    Boolean createRequest(RequestDTO requestDTO, String name);
    RequestDTO fetchRequestById(Long requestId);
    Boolean updateRequest(RequestDTO requestDTO);
    Boolean deleteRequest(Long id);
    List<RequestDTO> getAllRequestsByUser(String name);
    Boolean deactivateRequest(Long id);
    List<RequestDTO> getAllRequestsByHelpType(HelpType type);
    List<RequestDTO> getAll();
    List<RequestDTO> mapDtos(List<Request> request);
}

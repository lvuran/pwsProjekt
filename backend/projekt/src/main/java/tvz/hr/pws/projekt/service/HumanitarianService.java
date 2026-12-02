package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.HumanitarianDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Request;

import java.util.List;
import java.util.Optional;

public interface HumanitarianService {

    List<HumanitarianDTO> getAllHumanitarians();
    List<HumanitarianDTO> getAllNewHumanitarians();
    Boolean acceptRequest(Long requestId);
    Boolean rejectRequest(Long requestId);
    HumanitarianDTO fetchHumanitarianById(Long id);
    List<RequestDTO> fetchAcceptedByHumanitarian(String name);
    List<RequestDTO> fetchIncomingByHumanitarian(String name);
    Boolean acceptHumanitarian(Long id);
    Boolean rejectHumanitarian(Long id);


}

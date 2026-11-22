package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.HumanitarianDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Request;

import java.util.List;
import java.util.Optional;

public interface HumanitarianService {

    List<HumanitarianDTO> getAllHumanitarians();
    Boolean acceptRequest(Long requestId);
    HumanitarianDTO fetchHumanitarianById(Long id);
    List<RequestDTO> fetchAcceptedByHumanitarian();
    List<RequestDTO> fetchIncomingByHumanitarian();


}

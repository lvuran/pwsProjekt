package tvz.hr.pws.projekt.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.service.RequestService;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/request")
public class RequestController {

    private final RequestService requestService;

    public RequestController(RequestService requestService) {
        this.requestService = requestService;
    }

    @PostMapping("/create")
    public ResponseEntity<Boolean> createReport (@RequestBody RequestDTO requestDTO, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(requestService.createRequest(requestDTO, principal.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<RequestDTO> getRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.fetchRequestById(id));
    }

    @PatchMapping("/update")
    public ResponseEntity<Boolean> updateRequest (@RequestBody RequestDTO requestDTO) {
        return ResponseEntity.ok(requestService.updateRequest(requestDTO));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> deleteRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.deleteRequest(id));
    }

    @PatchMapping("/deactivate/{id}")
    public ResponseEntity<Boolean> deactivateRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.deactivateRequest(id));
    }

    @GetMapping("/user")
    public ResponseEntity<List<RequestDTO>> getRequestByUser (Principal principal) {
        return ResponseEntity.ok(requestService.getAllRequestsByUser(principal.getName()));
    }

    @GetMapping("/type")
    public ResponseEntity<List<RequestDTO>> getRequestByHelpType (@RequestBody HelpType helpType) {
        return ResponseEntity.ok(requestService.getAllRequestsByHelpType(helpType));
    }

    @GetMapping("/all")
    public ResponseEntity<List<RequestDTO>> getAllRequests () {
        return ResponseEntity.ok(requestService.getAll());
    }
}


package tvz.hr.pws.projekt.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.service.RequestService;

import java.security.Principal;
import java.util.List;

import static tvz.hr.pws.projekt.model.enumereation.Role.ROLE_HUMANITARIAN;

@RestController
@RequestMapping("/request")
public class RequestController {

    private final RequestService requestService;

    public RequestController(RequestService requestService) {
        this.requestService = requestService;
    }

    @Secured({"ROLE_USER"})
    @PostMapping("/create")
    public ResponseEntity<Boolean> createReport (@RequestBody RequestDTO requestDTO, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(requestService.createRequest(requestDTO, principal.getName()));
    }
    @Secured({"ROLE_USER", "ROLE_HUMANITARIAN"})
    @GetMapping("/{id}")
    public ResponseEntity<RequestDTO> getRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.fetchRequestById(id));
    }

    @Secured({"ROLE_USER", "ROLE_HUMANITARIAN"})
    @PatchMapping("/update")
    public ResponseEntity<Boolean> updateRequest (@RequestBody RequestDTO requestDTO) {
        return ResponseEntity.ok(requestService.updateRequest(requestDTO));
    }

    @Secured({"ROLE_USER", "ROLE_HUMANITARIAN"})
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> deleteRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.deleteRequest(id));
    }

    @Secured({"ROLE_USER", "ROLE_HUMANITARIAN"})
    @PatchMapping("/deactivate/{id}")
    public ResponseEntity<Boolean> deactivateRequest (@PathVariable("id") Long id) {
        return ResponseEntity.ok(requestService.deactivateRequest(id));
    }

    @Secured({"ROLE_USER", "ROLE_HUMANITARIAN"})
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


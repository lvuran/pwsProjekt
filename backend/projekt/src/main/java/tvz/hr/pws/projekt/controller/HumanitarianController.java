package tvz.hr.pws.projekt.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.HumanitarianDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.service.HumanitarianService;
import tvz.hr.pws.projekt.service.UserService;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/humanitarian")
public class HumanitarianController {
    private final UserService userService;
    private final HumanitarianService humanitarianService;

    public HumanitarianController(UserService userService, HumanitarianService humanitarianService) {
        this.userService = userService;
        this.humanitarianService = humanitarianService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<HumanitarianDTO>> getAllHumanitarians() {
        return ResponseEntity.ok(humanitarianService.getAllHumanitarians());
    }

    @PatchMapping("/accept/{id}")
    @Secured({"ROLE_ADMIN", "ROLE_HUMANITARIAN"})
    public ResponseEntity<Boolean>acceptRequest(@PathVariable("id") Long id){

        return ResponseEntity.ok(humanitarianService.acceptRequest(id));
    }

    @PatchMapping("/reject/{id}")
    @Secured({"ROLE_ADMIN", "ROLE_HUMANITARIAN"})
    public ResponseEntity<Boolean>rejectRequest(@PathVariable("id") Long id){

        return ResponseEntity.ok(humanitarianService.rejectRequest(id));
    }

    @GetMapping("/{id}")
    public ResponseEntity<HumanitarianDTO> getHumanitarianById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(humanitarianService.fetchHumanitarianById(id));
    }

    @Secured({"ROLE_HUMANITARIAN"})
    @GetMapping("/accepted")
    public ResponseEntity<List<RequestDTO>> getAcceptedRequestByHumanitarian(Principal principal){
        return ResponseEntity.ok(humanitarianService.fetchAcceptedByHumanitarian(principal.getName()));
    }

    @Secured({"ROLE_HUMANITARIAN"})
    @GetMapping("/incoming")
    public ResponseEntity<List<RequestDTO>> getIncomingByHumanitarian(Principal principal){
        return ResponseEntity.ok(humanitarianService.fetchIncomingByHumanitarian(principal.getName()));
    }

    @Secured({"ROLE_ADMIN"})
    @PatchMapping("/status/accept/{id}")
    public ResponseEntity<Boolean> accept(@PathVariable("id") Long id) {
        return ResponseEntity.ok(humanitarianService.acceptHumanitarian(id));
    }

    @Secured({"ROLE_ADMIN"})
    @PatchMapping("/status/reject/{id}")
    public ResponseEntity<Boolean> reject(@PathVariable("id") Long id) {
        return ResponseEntity.ok(humanitarianService.rejectHumanitarian(id));
    }

    @Secured({"ROLE_ADMIN"})
    @GetMapping("/status/new")
    public ResponseEntity<List<HumanitarianDTO>> getAllNewHumanitarians() {
        return ResponseEntity.ok(humanitarianService.getAllNewHumanitarians());
    }

}




package tvz.hr.pws.projekt.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.dto.RequestDTO;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.enumereation.Type;
import tvz.hr.pws.projekt.service.NotificationService;
import tvz.hr.pws.projekt.service.ReportService;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/report")
public class ReportController {
    private final ReportService reportService;


    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @PostMapping("/create")
    public ResponseEntity<Boolean> createReport (@RequestBody ReportDTO reportDTO, Principal principal) {

        if (principal == null) {
            return ResponseEntity.ok(reportService.guestReport(reportDTO));
            //return ResponseEntity.status(401).build();
        }

        return ResponseEntity.ok(reportService.createReport(reportDTO, principal.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReportDTO> getReport (@PathVariable("id") Long id) {
        return ResponseEntity.ok(reportService.fetchReportById(id));
    }

    @Secured({"ROLE_USER"})
    @PatchMapping("/update")
    public ResponseEntity<Boolean> updateReport (@RequestBody ReportDTO reportDTO) {
        return ResponseEntity.ok(reportService.updateReport(reportDTO));
    }

    @Secured({"ROLE_USER"})
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> deleteReport (@PathVariable("id") Long id) {
        return ResponseEntity.ok(reportService.deleteReport(id));
    }

    @PatchMapping("/deactivate/{id}")
    public ResponseEntity<Boolean> deactivateReport (@PathVariable("id") Long id) {
        return ResponseEntity.ok(reportService.deactivateReport(id));
    }

    @GetMapping("/all")
    public ResponseEntity<List<ReportDTO>> getAll() {
        return ResponseEntity.ok(reportService.getAllReports());
    }

    @Secured({"ROLE_USER"})
    @GetMapping("/user")
    public ResponseEntity<List<ReportDTO>> getRequestByUser (Principal principal) {
        return ResponseEntity.ok(reportService.getAllReportsByUser(principal.getName()));
    }
}
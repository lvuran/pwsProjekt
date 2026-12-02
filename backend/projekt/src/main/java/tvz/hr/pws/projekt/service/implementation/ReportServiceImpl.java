package tvz.hr.pws.projekt.service.implementation;


import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Notification;
import tvz.hr.pws.projekt.model.Report;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.repository.ReportRepository;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.ReportService;
import tvz.hr.pws.projekt.service.UserService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ReportServiceImpl implements ReportService {
    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final LogsService logsService;
    private final UserService userService;

    public ReportServiceImpl(ReportRepository reportRepository, UserRepository userRepository, LogsService logsService, UserService userService) {
        this.reportRepository = reportRepository;
        this.userService = userService;
        ;
        this.userRepository = userRepository;
        this.logsService = logsService;
    }

    @Override
    public Boolean createReport(ReportDTO reportDTO, String username) {
        Report report = new Report();
        report.setType(reportDTO.getType());
        report.setDescription(reportDTO.getDescription());
        report.setPlace(reportDTO.getPlace());
        AppUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        report.setUser(user);
        report.setPosted(LocalDateTime.now());
        report.setActive(true);
        report.setAddress(reportDTO.getAddress());
        report.setX(reportDTO.getX());
        report.setY(reportDTO.getY());
        reportRepository.save(report);
        logsService.save(
                "INFO",
                "PostService",
                "Nova prijava ."
                        + ", Korisnik=" + report.getUser().getId()
                        + ", Opis=" + report.getDescription(),
                null
        );
        return Boolean.TRUE;
    }


    @Override
    public Boolean guestReport(ReportDTO reportDTO) {
        Report report = new Report();
        report.setType(reportDTO.getType());
        report.setDescription(reportDTO.getDescription());
        report.setPlace(reportDTO.getPlace());
        report.setUser(null);
        report.setPosted(LocalDateTime.now());
        report.setActive(true);
        report.setAddress(reportDTO.getAddress());
        report.setX(reportDTO.getX());
        report.setY(reportDTO.getY());
        reportRepository.save(report);
        logsService.save(
                "INFO",
                "PostService",
                "Nova prijava ."
                        + ", Opis=" + report.getDescription(),
                null
        );
        return Boolean.TRUE;
    }

    @Override
    public ReportDTO fetchReportById(Long reportId) {
        try {
            ReportDTO report = reportRepository.findById(reportId).map(this::mapDTO).orElseThrow(()-> new RuntimeException("Report not found"));
            return report;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }

    @Override
    public Boolean updateReport(ReportDTO reportDTO) {
        try {
            Report report1 = reportRepository.findById(reportDTO.getId()).orElseThrow(()-> new RuntimeException("report nije pronađena"));
            report1.setPosted(LocalDateTime.now());
            report1.setType(reportDTO.getType());
            report1.setDescription(reportDTO.getDescription());
            report1.setPlace(reportDTO.getPlace());
            report1.setPosted(LocalDateTime.now());
            report1.setActive(true);
            report1.setAddress(reportDTO.getAddress());
            report1.setX(reportDTO.getX());
            report1.setY(reportDTO.getY());
            reportRepository.save(report1);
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
    public Boolean deleteReport(Long id) {
        try {
            Report notification = reportRepository.findById(id).orElseThrow(()-> new RuntimeException("report nije pronadena" + id));
            reportRepository.delete(notification);
            return Boolean.TRUE;
        } catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return Boolean.FALSE;
        }

    }

    @Override
    public List<ReportDTO> getAllReports() {
        return mapDtos(reportRepository.findAll().stream().filter(r -> r.getActive()).toList());
    }

    @Override
    public Boolean deactivateReport(Long id) {
        try {
            Report notification = reportRepository.findById(id).orElseThrow(() -> new RuntimeException("Obavijest nije pronadena"));
            notification.setActive(false);
            reportRepository.save(notification);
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
    public List<ReportDTO> getAllReportsByUser(String name) {
        try {
            Optional<AppUser> user = userRepository.findByUsername(name);
            if (user.isPresent()) {
                List<Report> reports = reportRepository.findByUserId(user.get().getId());
                return mapDtos(reports);
            }
            else {
                return null;
            }
        } catch (Exception e) {
            logsService.save("ERROR",
                    "ReportService",
                    e.getMessage(),
                    ExceptionUtils.getStackTrace(e));
            return null;
        }
    }


    private List<ReportDTO> mapDtos(List<Report> reports){
        List<ReportDTO> dtos = reports.stream().map(this::mapDTO
        ).toList();
        return dtos;
    }

    private ReportDTO mapDTO(Report report) {
        if (report.getUser() != null ) {
            return new ReportDTO(
                    report.getId(),
                    report.getType(),
                    report.getPlace(),
                    report.getDescription(),
                    report.getPosted(),
                    report.getActive(),
                    report.getUser().getId(),
                    report.getAddress(),
                    report.getX(),
                    report.getY());
        } else {
            return new ReportDTO(
                    report.getId(),
                    report.getType(),
                    report.getPlace(),
                    report.getDescription(),
                    report.getPosted(),
                    report.getActive(),
                    null,
                    report.getAddress(),
                    report.getX(),
                    report.getY());
        }
    }
}

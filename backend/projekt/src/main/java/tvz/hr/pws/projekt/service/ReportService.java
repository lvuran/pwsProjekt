package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.NotificationDTO;
import tvz.hr.pws.projekt.dto.ReportDTO;

import java.util.List;

public interface ReportService {

    Boolean createReport(ReportDTO reportDTO, String username);
    Boolean guestReport(ReportDTO reportDTO);
    ReportDTO fetchReportById(Long reportId);
    Boolean updateReport(ReportDTO report);
    Boolean deleteReport(Long id);
    List<ReportDTO> getAllReports();
    Boolean deactivateReport(Long id);
    List<ReportDTO> getAllReportsByUser(String name);
}

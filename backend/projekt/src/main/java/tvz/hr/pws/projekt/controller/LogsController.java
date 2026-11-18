package tvz.hr.pws.projekt.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.PasswordDTO;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.UserService;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/logs")
public class LogsController {

    private final LogsService logsService;

    public LogsController(LogsService logsService) {
        this.logsService = logsService;
    }

    @GetMapping("/all")
    @Secured({"ROLE_ADMIN"})
    public ResponseEntity<List<AppLog>> getLogs(){
        return ResponseEntity.ok(logsService.getAll());
    }
}

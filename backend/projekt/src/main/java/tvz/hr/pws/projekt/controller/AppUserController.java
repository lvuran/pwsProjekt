package tvz.hr.pws.projekt.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;
import tvz.hr.pws.projekt.dto.*;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.service.UserService;

import javax.management.loading.PrivateClassLoader;
import java.security.Principal;
import java.util.List;


@RestController
@RequestMapping("/user")
public class AppUserController {
    private final UserService userService;

    public AppUserController(UserService userService) {
        this.userService = userService;
    }


    @PostMapping("/register")
    public ResponseEntity<Boolean> register(@RequestBody RegistrationDTO dto) {
        dto.getUser();
        return ResponseEntity.ok(userService.register(dto.getUser(), dto.getPassword()));
    }

    @Secured({"ROLE_ADMIN"})
    @PostMapping("/register/editor")
    public ResponseEntity<Boolean> registerEditor(@RequestBody RegistrationDTO dto) {
        return ResponseEntity.ok(userService.editorRegister(dto.getUser(), dto.getPassword()));
    }

    @PostMapping("/register/humanitarian")
    public ResponseEntity<Boolean> registerHumanitarian(@RequestBody RegistrationDTO dto) {
        return ResponseEntity.ok(userService.humanitarianRegister(dto.getUser(), dto.getPassword(), dto.getHelpTypes()));
    }


    @PostMapping("/register/admin")
    public ResponseEntity<Boolean> registerAdmin(@RequestBody RegistrationDTO dto) {
        return ResponseEntity.ok(Boolean.TRUE);//userService.humanitarianRegister(dto.getUser(), dto.getPassword()));
    }


    @PostMapping("/logout")
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null) {
            new SecurityContextLogoutHandler().logout(request, response, auth);
        }
    }

    @PatchMapping("/update")
    public ResponseEntity<Boolean> update(@RequestBody AppUserDTO user, Principal principal) {
        return ResponseEntity.ok(userService.update(user, principal.getName()));
    }

    @GetMapping("/me")
    public ResponseEntity<AppUserDTO> getCurrentUser(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(userService.findByUsername(principal.getName()));
    }

    @Secured({"ROLE_ADMIN"})
    @GetMapping("/all")
    public ResponseEntity<List<AppUserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.findAll());
    }

    @PostMapping("/username-available/{username}")
    public ResponseEntity<Boolean> usernameCheck(@PathVariable("username") String username) {
        return ResponseEntity.ok(userService.checkUsername(username));
    }

    @PostMapping("/email-available/{email}")
    public ResponseEntity<Boolean> mailCheck(@PathVariable("email") String email) {
        return ResponseEntity.ok(userService.checkMail(email));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Boolean> deleteUser(Principal principal) {
        return ResponseEntity.ok(userService.delete(principal.getName()));
    }

    @Secured({"ROLE_ADMIN"})
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Boolean> adminDeleteUser(@PathVariable("id") Long id){
        return ResponseEntity.ok(userService.adminDelete(id));
    }

    @Secured({"ROLE_ADMIN"})
    @PatchMapping("/{id}/role")
    public ResponseEntity<Boolean> changeRole(@PathVariable("id") Long id, @RequestBody RoleDTO role){
        return ResponseEntity.ok(userService.changeRole(id, role.getRole()));
    }

    @Secured({"ROLE_USER","ROLE_HUMANITARIAN","ROLE_EDITOR","ROLE_ADMIN"})
    @PostMapping("/changepassword")
    public ResponseEntity<Boolean> changePassword(@RequestBody ChangePasswordDTO dto, Principal principal) {
        String username = principal.getName();
        return ResponseEntity.ok(userService.changePassword(username, dto));
    }
}

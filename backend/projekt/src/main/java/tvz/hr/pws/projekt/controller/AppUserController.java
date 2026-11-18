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
import tvz.hr.pws.projekt.service.UserService;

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
    public ResponseEntity<Boolean> register(@RequestBody AppUserDTO user, @RequestBody PasswordDTO password) {
        return ResponseEntity.ok(userService.register(user, password));
    }

    @Secured({"ROLE_ADMIN"})
    @PostMapping("/register/editor")
    public ResponseEntity<Boolean> registerEditor(@RequestBody AppUserDTO user, @RequestBody PasswordDTO password) {
        return ResponseEntity.ok(userService.editorRegister(user, password));
    }

    @PostMapping("/register/humanitarian")
    public ResponseEntity<Boolean> registerHumanitarian(@RequestBody AppUserDTO user, @RequestBody PasswordDTO password) {
        return ResponseEntity.ok(userService.humanitarianRegister(user, password));
    }

    @PostMapping("/logout")
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null) {
            new SecurityContextLogoutHandler().logout(request, response, auth);
        }
    }

    @PatchMapping("/update")
    public ResponseEntity<Boolean> update(@RequestBody AppUserDTO user) {
        return ResponseEntity.ok(userService.update(user));
    }

    @GetMapping("/me")
    public ResponseEntity<AppUserDTO> getCurrentUser(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(userService.findByUsername(principal.getName()));
    /*    return userRepository.findByUsername(principal.getName())
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    */}

    /*
    //get user by name or surname separated by " "
    @GetMapping("/find")
    @Secured({"ROLE_ADMIN", "ROLE_LIBRARIAN"})
    public ResponseEntity<List<AppUserDTO>> find(@RequestBody SearchDTO find){
        return ResponseEntity.ok(userService.find(find.getSearch()));
    }*/

    @GetMapping("/all")
    public ResponseEntity<List<AppUserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.findAll());
    }


}

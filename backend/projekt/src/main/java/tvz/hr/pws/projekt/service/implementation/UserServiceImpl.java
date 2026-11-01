package tvz.hr.pws.projekt.service.implementation;

import org.springframework.security.crypto.password.PasswordEncoder;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.PasswordDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.enumereation.Role;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.UserService;

import java.util.List;

public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final LogsService logsService;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, LogsService logsService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.logsService = logsService;
    }

    @Override
    public Boolean register(AppUserDTO user, PasswordDTO password) {
        AppUser user1 = new AppUser();
        user1.setAddress(user.getAddress());
        user1.setBirthdate(user.getBirthdate());
        user1.setEmail(user.getEmail());
        user1.setName(user.getName());
        user1.setRole(user.getRole());
        user1.setSurname(user.getSurname());
        user1.setPhoneNum(user.getPhoneNum());
        user1.setUsername(user.getUsername());
        user1.setPassword(passwordEncoder.encode(password.getPassword()));
        userRepository.save(user1);
        logsService.save(
                "INFO",
                "UserService",
                "Novi korisnik " + user1.getUsername(),
                null
        );
        return true;
    }

    @Override
    public Boolean humanitarianRegister(AppUserDTO user, PasswordDTO password) {
        AppUser user1 = new AppUser();
        user1.setAddress(user.getAddress());
        user1.setBirthdate(user.getBirthdate());
        user1.setEmail(user.getEmail());
        user1.setName(user.getName());
        user1.setRole(Role.ROLE_HUMANITARIAN);
        user1.setSurname(user.getSurname());
        user1.setPhoneNum(user.getPhoneNum());
        user1.setUsername(user.getUsername());
        user1.setPassword(passwordEncoder.encode(password.getPassword()));
        userRepository.save(user1);
        logsService.save(
                "INFO",
                "UserService",
                "Novi korisnik " + user1.getUsername(),
                null
        );
        return true;
    }

    @Override
    public List<AppUserDTO> find(String find) {
        String[] parts = find.trim().split("\\s+");

        String name = parts.length > 0 ? parts[0] : "";
        String surname = parts.length > 1 ? parts[1] : "";

        List<AppUser> users;

        if (!name.isBlank() && !surname.isBlank()) {
            users = userRepository.findByNameContainingIgnoreCaseAndSurnameContainingIgnoreCase(name, surname);
        } else if (surname.isBlank()) {
            users = userRepository.findByNameContainingIgnoreCaseOrSurnameContainingIgnoreCase(name, name);

        } else {
            users = userRepository.findAll();
        }
        List<AppUserDTO> dtos = users.stream().map(r-> new AppUserDTO(r.getId(), r.getName(), r.getSurname(), r.getEmail(), r.getUsername(), r.getRole(), r.getAddress(), r.getBirthdate(), r.getPhoneNum()) ).toList();
        return dtos;
    }


    @Override
    public AppUserDTO findByUsername(String username) {
        try {
            return userRepository.findByUsername(username).map(r -> new AppUserDTO(r.getId(), r.getName(), r.getSurname(), r.getEmail(), r.getUsername(), r.getRole(), r.getAddress(), r.getBirthdate(), r.getPhoneNum())).orElseThrow(()-> new RuntimeException("KOrisnik nije pronaden"));
        }catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                 "") ;//  ExceptionUtils.getStackTrace(e));
            return null;
        }

    }

    @Override
    public List<AppUserDTO> findAll() {
        return userRepository.findAll().stream().map(r -> new AppUserDTO(r.getId(), r.getName(), r.getSurname(), r.getEmail(), r.getUsername(), r.getRole(), r.getAddress(), r.getBirthdate(), r.getPhoneNum())).toList();
    }

}

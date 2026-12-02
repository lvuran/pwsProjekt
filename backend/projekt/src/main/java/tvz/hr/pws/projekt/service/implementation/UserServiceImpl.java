package tvz.hr.pws.projekt.service.implementation;

import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.ChangePasswordDTO;
import tvz.hr.pws.projekt.dto.PasswordDTO;
import tvz.hr.pws.projekt.dto.RoleDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.enumereation.Accepted;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.model.enumereation.Role;
import tvz.hr.pws.projekt.repository.HumanitarianRepository;
import tvz.hr.pws.projekt.repository.UserRepository;
import tvz.hr.pws.projekt.service.LogsService;
import tvz.hr.pws.projekt.service.UserService;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final LogsService logsService;
    private final HumanitarianRepository humanitarianRepository;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, LogsService logsService, HumanitarianRepository humanitarianRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.logsService = logsService;
        this.humanitarianRepository = humanitarianRepository;
    }

    @Override
    public Boolean register(AppUserDTO user, PasswordDTO password) {
        AppUser user1 = new AppUser();
        user1.setAddress(user.getAddress());
        user1.setBirthdate(user.getBirthdate());
        user1.setEmail(user.getEmail());
        user1.setName(user.getName());
        user1.setRole(Role.ROLE_USER);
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
    public Boolean humanitarianRegister(AppUserDTO user, PasswordDTO password, List<String> helpTypes) {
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
        Optional<AppUser> user2 = userRepository.findByUsername(user.getUsername());
        if (user2.isPresent()) {
            Humanitarian humanitarian = new Humanitarian();
            humanitarian.setUser(user2.get());
            humanitarian.setHelpTypes(mapHelpTypes(helpTypes));
            humanitarian.setAccepted(Accepted.UNDECIDED);
            humanitarianRepository.save(humanitarian);
        }
        return true;
    }

    @Override
    public Boolean editorRegister(AppUserDTO user, PasswordDTO password) {
        AppUser user1 = new AppUser();
        user1.setAddress(user.getAddress());
        user1.setBirthdate(user.getBirthdate());
        user1.setEmail(user.getEmail());
        user1.setName(user.getName());
        user1.setRole(Role.ROLE_EDITOR);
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
    public AppUserDTO findByUsername(String username) {
        try {
            return userRepository.findByUsername(username).map(r -> new AppUserDTO(r.getId(), r.getName(), r.getSurname(), r.getEmail(), r.getUsername(), r.getRole(), r.getAddress(), r.getBirthdate(), r.getPhoneNum())).orElseThrow(() -> new RuntimeException("KOrisnik nije pronaden"));
        } catch (Exception e) {
            logsService.save("ERROR",
                    "PostService",
                    e.getMessage(),
                    "");//  ExceptionUtils.getStackTrace(e));
            return null;
        }

    }

    @Override
    public List<AppUserDTO> findAll() {
        return userRepository.findAll().stream().map(r -> new AppUserDTO(r.getId(), r.getName(), r.getSurname(), r.getEmail(), r.getUsername(), r.getRole(), r.getAddress(), r.getBirthdate(), r.getPhoneNum())).toList();
    }

    @Override
    public Boolean update(AppUserDTO user, String name) {
        Optional<AppUser> user1 = userRepository.findByUsername(name);
        if (user1.isPresent()) {
            if (user.getUsername() != null) {
                user1.get().setUsername(user.getUsername());
            }
            if (user.getPhoneNum() != null) {
                user1.get().setPhoneNum(user.getPhoneNum());
            }
            if (user.getName() != null) {
                user1.get().setName(user.getName());
            }
            if (user.getSurname() != null) {
                user1.get().setSurname(user.getSurname());
            }
            if (user.getEmail() != null) {
                user1.get().setEmail(user.getEmail());
            }
            if (user.getAddress() != null) {
                user1.get().setAddress(user.getAddress());
            }
            if (user.getBirthdate() != null) {
                user1.get().setBirthdate(user.getBirthdate());
            }
            userRepository.save(user1.get());
        }
        return true;
    }

    @Override
    public Boolean checkUsername(String name) {
        Optional<AppUser> user =  userRepository.findByUsername(name);
        if (user.isPresent()) {
            return Boolean.FALSE;
        }
        return Boolean.TRUE;
    }

    @Override
    public Boolean checkMail(String name) {
        Optional<AppUser> user =  userRepository.findByEmail(name);
        if (user.isPresent()) {
            return Boolean.FALSE;
        }
        return Boolean.TRUE;
    }

    @Override
    public Boolean changeRole(Long id, Role role) {
        Optional<AppUser> user = userRepository.findById(id);
        if (user.isPresent()) {
            user.get().setRole(role);
            userRepository.save(user.get());
        }
        return true;
    }

    @Override
    public Boolean changePassword(String username, ChangePasswordDTO dto) {
        AppUser user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                dto.getCurrentPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Current password is incorrect"
            );
        }

        if (dto.getNewPassword() == null ||
                dto.getNewPassword().length() < 8) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password must contain at least 8 characters"
            );
        }

        user.setPassword(
                passwordEncoder.encode(dto.getNewPassword())
        );

        userRepository.save(user);
        return Boolean.TRUE;
    }

    @Override
    public Boolean delete(String name) {
        Optional<AppUser> user = userRepository.findByUsername(name);
        user.ifPresent(userRepository::delete);
        return true;
    }

    @Override
    public Boolean adminDelete(Long id) {
        Optional<AppUser> user = userRepository.findById(id);
        user.ifPresent(userRepository::delete);
        return true;
    }

    private List<HelpType> mapHelpTypes(List<String> helpTypes) {
        List<HelpType> list = new ArrayList<HelpType>();
        for (String help : helpTypes) {
            if (StringUtils.equals(help, "ZDRAVSTVENA")) {
                list.add(HelpType.HELP_MEDICAL);
            } else if (StringUtils.equals(help, "SMJEŠTAJ")) {
                list.add(HelpType.HELP_SHELTER);
            } else if (StringUtils.equals(help, "NAMIRNICE")) {
                list.add(HelpType.HELP_FOOD);
            }
        }
        return list;
    }
}
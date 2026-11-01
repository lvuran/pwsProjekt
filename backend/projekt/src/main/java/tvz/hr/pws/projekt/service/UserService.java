package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.PasswordDTO;
import tvz.hr.pws.projekt.model.AppUser;

import java.util.List;

public interface UserService {
    Boolean register(AppUserDTO user, PasswordDTO password);
    Boolean humanitarianRegister(AppUserDTO user, PasswordDTO password);
    List<AppUserDTO> find(String find);
    AppUserDTO findByUsername(String username);
    List<AppUserDTO> findAll();
}

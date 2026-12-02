package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.dto.AppUserDTO;
import tvz.hr.pws.projekt.dto.ChangePasswordDTO;
import tvz.hr.pws.projekt.dto.PasswordDTO;
import tvz.hr.pws.projekt.dto.RoleDTO;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.enumereation.Role;

import java.util.List;

public interface UserService {
    Boolean register(AppUserDTO user, PasswordDTO password);
    Boolean humanitarianRegister(AppUserDTO user, PasswordDTO password, List<String> helpTypes);
    Boolean editorRegister(AppUserDTO appUserDTO,PasswordDTO passwordDTO);
    AppUserDTO findByUsername(String username);
    List<AppUserDTO> findAll();
    Boolean update(AppUserDTO user, String name);
    Boolean checkUsername(String name);
    Boolean delete(String name);
    Boolean adminDelete(Long id);
    Boolean checkMail(String name);
    Boolean changeRole(Long id, Role role);
    Boolean changePassword(String username, ChangePasswordDTO dto);
}

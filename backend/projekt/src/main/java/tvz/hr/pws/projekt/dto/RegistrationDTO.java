package tvz.hr.pws.projekt.dto;

import tvz.hr.pws.projekt.model.AppUser;

import java.util.List;

public class RegistrationDTO {
    AppUserDTO user;
    PasswordDTO password;
    List<String> helpTypes;

    public RegistrationDTO(PasswordDTO password, AppUserDTO user, List<String> helpTypes) {
        this.password = password;
        this.user = user;
        this.helpTypes = helpTypes;
    }

    public RegistrationDTO() {
    }

    public AppUserDTO getUser() {
        return user;
    }

    public void setUser(AppUserDTO user) {
        this.user = user;
    }

    public PasswordDTO getPassword() {
        return password;
    }

    public void setPassword(PasswordDTO password) {
        this.password = password;
    }

    public List<String> getHelpTypes() {
        return helpTypes;
    }

    public void setHelpTypes(List<String> helpTypes) {
        this.helpTypes = helpTypes;
    }
}

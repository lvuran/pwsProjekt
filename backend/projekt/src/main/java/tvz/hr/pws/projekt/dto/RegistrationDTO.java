package tvz.hr.pws.projekt.dto;

import tvz.hr.pws.projekt.model.AppUser;

public class RegistrationDTO {
    AppUserDTO user;
    PasswordDTO password;

    public RegistrationDTO(PasswordDTO password, AppUserDTO user) {
        this.password = password;
        this.user = user;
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
}

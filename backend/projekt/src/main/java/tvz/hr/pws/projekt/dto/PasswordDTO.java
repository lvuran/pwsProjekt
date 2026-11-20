package tvz.hr.pws.projekt.dto;

public class PasswordDTO {
    String password;

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public PasswordDTO(String password) {
        this.password = password;
    }
}

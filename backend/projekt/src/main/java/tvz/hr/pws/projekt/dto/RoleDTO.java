package tvz.hr.pws.projekt.dto;


import tvz.hr.pws.projekt.model.enumereation.Role;

public class RoleDTO {
    private Role role;

    public RoleDTO() {
    }

    public RoleDTO(Role role) {
        this.role = role;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }
}

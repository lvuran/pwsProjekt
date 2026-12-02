package tvz.hr.pws.projekt.model;


import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.enumereation.Role;
import tvz.hr.pws.projekt.model.enumereation.Type;

import java.time.LocalDateTime;

@Entity
@Table(name = "REPORT")
public class Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Enumerated(EnumType.STRING)
    private Type type;

    @Column
    private String place;

    @Column
    private String description;

    @Column
    private LocalDateTime posted;

    @Column
    private Boolean active;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "APPUSER_ID", foreignKey = @ForeignKey(
            foreignKeyDefinition =
                    "FOREIGN KEY (APPUSER_ID) REFERENCES APPUSER(id) ON DELETE SET NULL"
    ))
    private AppUser user;

    @Column
    private String address;

    @Column
    private Double x;

    @Column
    private Double y;

    public Report(Long id, Double y, Double x, String address, AppUser user, Boolean active, LocalDateTime posted, String description, String place, Type type) {
        this.id = id;
        this.y = y;
        this.x = x;
        this.address = address;
        this.user = user;
        this.active = active;
        this.posted = posted;
        this.description = description;
        this.place = place;
        this.type = type;
    }

    public Report() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Type getType() {
        return type;
    }

    public void setType(Type type) {
        this.type = type;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getPosted() {
        return posted;
    }

    public void setPosted(LocalDateTime posted) {
        this.posted = posted;
    }

    public AppUser getUser() {
        return user;
    }

    public void setUser(AppUser user) {
        this.user = user;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Double getX() {
        return x;
    }

    public void setX(Double x) {
        this.x = x;
    }

    public Double getY() {
        return y;
    }

    public void setY(Double y) {
        this.y = y;
    }
}

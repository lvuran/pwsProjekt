package tvz.hr.pws.projekt.model;
import jakarta.persistence.*;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import org.antlr.v4.runtime.misc.NotNull;
import org.springframework.data.repository.cdi.Eager;
import tvz.hr.pws.projekt.model.enumereation.HelpType;
import tvz.hr.pws.projekt.model.enumereation.Type;

import java.time.LocalDateTime;

@Entity
@Table(name = "REQUEST")
public class Request {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "APPUSER_ID", foreignKey = @ForeignKey(
            foreignKeyDefinition =
                    "FOREIGN KEY (APPUSER_ID) REFERENCES APPUSER(id) ON DELETE CASCADE"
    ))
    private AppUser user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "HUMANITARIAN_ID", nullable = true)
    private Humanitarian humanitarian;

    @NotNull
    @Enumerated(EnumType.STRING)
    private HelpType helpType;

    @Column
    private String title;

    @Column
    private String description;

    @Column
    private LocalDateTime posted;

    @Column
    private Boolean active;

    @Column
    private String place;

    @Column
    private String address;

    @Column
    private Double x;

    @Column
    private Double y;

    @Column
    private Boolean accepted;

    public Request(Long id, AppUser user, Humanitarian humanitarian, HelpType helpType, String title, String description, LocalDateTime posted, Boolean active, String place, String address, Double x, Double y, Boolean accepted) {
        this.id = id;
        this.user = user;
        this.humanitarian = humanitarian;
        this.helpType = helpType;
        this.title = title;
        this.description = description;
        this.posted = posted;
        this.active = active;
        this.place = place;
        this.address = address;
        this.x = x;
        this.y = y;
        this.accepted = accepted;
    }

    public Request() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }



    public AppUser getUser() {
        return user;
    }

    public void setUser(AppUser user) {
        this.user = user;
    }

    public HelpType getHelpType() {
        return helpType;
    }

    public void setHelpType(HelpType helpType) {
        this.helpType = helpType;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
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

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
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

    public Humanitarian getHumanitarian() {
        return humanitarian;
    }

    public void setHumanitarian(Humanitarian humanitarian) {
        this.humanitarian = humanitarian;
    }

    public Boolean getAccepted() {
        return accepted;
    }

    public void setAccepted(Boolean accepted) {
        this.accepted = accepted;
    }
}

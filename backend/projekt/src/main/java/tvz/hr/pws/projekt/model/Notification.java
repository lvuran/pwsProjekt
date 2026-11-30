package tvz.hr.pws.projekt.model;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.enumereation.NotificationState;
import tvz.hr.pws.projekt.model.enumereation.Role;
import tvz.hr.pws.projekt.model.enumereation.Type;

import java.time.LocalDateTime;

@Entity
@Table(name = "NOTIFICATION")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String title;

    @Column
    private String description;

    @Column
    private LocalDateTime posted;

    @Column
    private Boolean active;

    @NotNull
    @Enumerated(EnumType.STRING)
    private Type type;

    @Column
    private String imagePath;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "CATEGORY_ID", nullable = false)
    private NotificationCategory category;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "APPUSER_ID", nullable = false)
    private AppUser user;

    @NotNull
    @Enumerated(EnumType.STRING)
    private NotificationState state;

    public Notification(Long id, String title, String description, LocalDateTime posted, Boolean active, AppUser user, Type type, String imagePath, NotificationState state) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.posted = posted;
        this.active = active;
        this.user = user;
        this.type = type;
        this.imagePath = imagePath;
        this.state = state;
    }

    public Notification() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public AppUser getUser() {
        return user;
    }

    public void setUser(AppUser user) {
        this.user = user;
    }

    public Type getType() {
        return type;
    }

    public NotificationCategory getCategory() {
        return category;
    }

    public void setCategory(NotificationCategory category) {
        this.category = category;
    }

    public void setType(Type type) {
        this.type = type;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public NotificationState getState() {
        return state;
    }

    public void setState(NotificationState state) {
        this.state = state;
    }
}

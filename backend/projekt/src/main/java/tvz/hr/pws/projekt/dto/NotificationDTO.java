package tvz.hr.pws.projekt.dto;

import tvz.hr.pws.projekt.model.enumereation.NotificationState;
import tvz.hr.pws.projekt.model.enumereation.Type;

import java.time.LocalDateTime;

public class NotificationDTO {

    private Long id;//
    private String title;//
    private String description;//
    private Long userId;
    private String userName;
    private String imagePath;
    private Type type;//
    private String category;
    private NotificationState state;
    private LocalDateTime time;

    public NotificationDTO(Long id, String title, String description, Long userId, String userName, String imagePath, String category, NotificationState state, LocalDateTime time) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.userId = userId;
        this.userName = userName;
        this.imagePath = imagePath;
        this.category = category;
        this.state = state;
        this.time = time;
    }

    public NotificationDTO() {
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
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

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public Type getType() {
        return type;
    }

    public void setType(Type type) {
        this.type = type;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public NotificationState getState() {
        return state;
    }

    public void setState(NotificationState state) {
        this.state = state;
    }

    public LocalDateTime getTime() {
        return time;
    }

    public void setTime(LocalDateTime time) {
        this.time = time;
    }
}

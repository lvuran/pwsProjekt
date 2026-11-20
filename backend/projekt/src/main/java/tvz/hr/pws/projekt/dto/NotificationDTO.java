package tvz.hr.pws.projekt.dto;

import tvz.hr.pws.projekt.model.enumereation.Type;

public class NotificationDTO {

    private Long id;
    private String title;
    private String description;
    private Long userId;
    private String userName;
    private String imagePath;
    private Type type;

    public NotificationDTO(Long id, String title, String description, Long userId, String userName, String imagePath, Type type) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.userId = userId;
        this.userName = userName;
        this.imagePath = imagePath;
        this.type = type;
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
}

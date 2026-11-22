package tvz.hr.pws.projekt.dto;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.time.LocalDateTime;

public class RequestDTO {
    private Long id;
    private Long userId;
    private HelpType helpType;
    private String title;
    private String description;
    private LocalDateTime posted;
    private Boolean active;
    private String place;
    private String address;
    private Long x;
    private Long y;
    private Long humanitarianId;
    private Boolean accepted;

    public RequestDTO(Long id, Long userId, HelpType helpType, String title, String description, LocalDateTime posted, Boolean active, String place, String address, Long x, Long y, Long humanitarianId, Boolean accepted) {
        this.id = id;
        this.userId = userId;
        this.helpType = helpType;
        this.title = title;
        this.description = description;
        this.posted = posted;
        this.active = active;
        this.place = place;
        this.address = address;
        this.x = x;
        this.y = y;
        this.humanitarianId = humanitarianId;
        this.accepted = accepted;
    }

    public RequestDTO() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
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

    public Long getX() {
        return x;
    }

    public void setX(Long x) {
        this.x = x;
    }

    public Long getY() {
        return y;
    }

    public void setY(Long y) {
        this.y = y;
    }

    public Long getHumanitarianId() {
        return humanitarianId;
    }

    public void setHumanitarianId(Long humanitarianId) {
        this.humanitarianId = humanitarianId;
    }

    public Boolean getAccepted() {
        return accepted;
    }

    public void setAccepted(Boolean accepted) {
        this.accepted = accepted;
    }
}

package tvz.hr.pws.projekt.dto;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.enumereation.Type;

import java.time.LocalDateTime;

public class ReportDTO {

    private Long id;
    private Type type;
    private String place;
    private String description;
    private LocalDateTime posted;
    private Boolean active;
    private Long userId;
    private String address;
    private Double x;
    private Double y;

    public ReportDTO(Long id, Type type, String place, String description, LocalDateTime posted, Boolean active, Long userId, String address, Double x, Double y) {
        this.id = id;
        this.type = type;
        this.place = place;
        this.description = description;
        this.posted = posted;
        this.active = active;
        this.userId = userId;
        this.address = address;
        this.x = x;
        this.y = y;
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

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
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

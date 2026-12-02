package tvz.hr.pws.projekt.model;

import jakarta.persistence.*;

@Entity
@Table(name = "CATEGORY")
public class NotificationCategory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String name;

    public NotificationCategory(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public NotificationCategory(String name) {
        this.name = name;
    }

    public NotificationCategory() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}

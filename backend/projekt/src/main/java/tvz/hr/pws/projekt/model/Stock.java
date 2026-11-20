package tvz.hr.pws.projekt.model;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

@Entity
@Table(name = "STOCK")
public class Stock {

    @Id
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "HUMANITARIAN_ID", nullable = false)
    private Humanitarian humanitarian;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column
    private HelpType helpType;

    @Column
    private String name;

    @Column
    private Long stock;

    public Stock(Long id, Humanitarian humanitarian, HelpType helpType, String name, Long stock) {
        this.id = id;
        this.humanitarian = humanitarian;
        this.helpType = helpType;
        this.name = name;
        this.stock = stock;
    }

    public Stock() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Humanitarian getHumanitarian() {
        return humanitarian;
    }

    public void setHumanitarian(Humanitarian humanitarian) {
        this.humanitarian = humanitarian;
    }

    public HelpType getHelpType() {
        return helpType;
    }

    public void setHelpType(HelpType helpType) {
        this.helpType = helpType;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getStock() {
        return stock;
    }

    public void setStock(Long stock) {
        this.stock = stock;
    }
}

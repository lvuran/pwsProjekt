package tvz.hr.pws.projekt.dto;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.Humanitarian;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

public class StockDTO {
    private Long id;
    private Long humanitarianId;
    private HelpType helpType;
    private String name;
    private Long stock;

    public StockDTO(Long id, Long humanitarianId, HelpType helpType, String name, Long stock) {
        this.id = id;
        this.humanitarianId = humanitarianId;
        this.helpType = helpType;
        this.name = name;
        this.stock = stock;
    }

    public StockDTO() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getHumanitarianId() {
        return humanitarianId;
    }

    public void setHumanitarianId(Long humanitarianId) {
        this.humanitarianId = humanitarianId;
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

package tvz.hr.pws.projekt.dto;

import jakarta.persistence.*;
import tvz.hr.pws.projekt.model.AppUser;
import tvz.hr.pws.projekt.model.Request;
import tvz.hr.pws.projekt.model.Stock;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.util.ArrayList;
import java.util.List;

public class HumanitarianDTO {
    private Long id;
    private Long userId;
    private List<HelpType> helpTypes;
    private List<Stock> stocks;
    private List<RequestDTO> acceptedRequests;


    public HumanitarianDTO(Long id, Long userId, List<HelpType> helpTypes, List<Stock> stocks, List<RequestDTO> acceptedRequests) {
        this.id = id;
        this.userId = userId;
        this.helpTypes = helpTypes;
        this.stocks = stocks;
        this.acceptedRequests = acceptedRequests;
    }

    public HumanitarianDTO() {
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

    public List<HelpType> getHelpTypes() {
        return helpTypes;
    }

    public void setHelpTypes(List<HelpType> helpTypes) {
        this.helpTypes = helpTypes;
    }

    public List<Stock> getStocks() {
        return stocks;
    }

    public void setStocks(List<Stock> stocks) {
        this.stocks = stocks;
    }

    public List<RequestDTO> getAcceptedRequests() {
        return acceptedRequests;
    }

    public void setAcceptedRequests(List<RequestDTO> acceptedRequests) {
        this.acceptedRequests = acceptedRequests;
    }
}

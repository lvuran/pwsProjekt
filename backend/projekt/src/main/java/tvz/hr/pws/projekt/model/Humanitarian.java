package tvz.hr.pws.projekt.model;

import jakarta.persistence.*;
import org.antlr.v4.runtime.misc.NotNull;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "HUMANITARIAN")
public class Humanitarian {

    @Id
    private Long id;

    @OneToOne
    @MapsId
    private AppUser user;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "humanitarian_helpType",
            joinColumns = @JoinColumn(name = "humanitarian_id")
    )
    @Enumerated(EnumType.STRING)
    @Column(name = "HELP_TYPE")
    private List<HelpType> helpTypes = new ArrayList<>();

    @OneToMany(mappedBy = "humanitarian", fetch = FetchType.EAGER, cascade = CascadeType.REMOVE)
    private List<Stock> stocks = new ArrayList<>();

    @OneToMany(mappedBy = "humanitarian", fetch = FetchType.EAGER, cascade = CascadeType.REMOVE)
    private List<Request> requests = new ArrayList<>();

    @ManyToMany(fetch= FetchType.EAGER)
    @JoinTable(name = "HUMANITARIAN_ACCEPTED",
            joinColumns = @JoinColumn(name = "HUMANITARIAN_ID"),
            inverseJoinColumns = @JoinColumn(name = "REQUEST_ID"))
    private List<Request> acceptedRequests = new ArrayList<>();

    public Humanitarian(Long id, AppUser user, List<HelpType> helpTypes, List<Stock> stocks, List<Request> requests, List<Request> acceptedRequests) {
        this.id = id;
        this.user = user;
        this.helpTypes = helpTypes;
        this.stocks = stocks;
        this.requests = requests;
        this.acceptedRequests = acceptedRequests;
    }

    public Humanitarian() {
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

    public List<Request> getRequests() {
        return requests;
    }

    public void setRequests(List<Request> requests) {
        this.requests = requests;
    }

    public List<Request> getAcceptedRequests() {
        return acceptedRequests;
    }

    public void setAcceptedRequests(List<Request> acceptedRequests) {
        this.acceptedRequests = acceptedRequests;
    }
}



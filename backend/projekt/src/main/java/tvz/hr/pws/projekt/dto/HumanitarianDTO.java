package tvz.hr.pws.projekt.dto;

import tvz.hr.pws.projekt.model.enumereation.Accepted;
import tvz.hr.pws.projekt.model.enumereation.HelpType;

import java.util.List;

public class HumanitarianDTO {
    private Long id;
    private Long userId;
    private String name;
    private String address;
    private String email;
    private String phoneNum;
    private List<HelpType> helpTypes;
    private List<RequestDTO> acceptedRequests;
    private Accepted accepted;


    public HumanitarianDTO(Long id, Long userId, List<HelpType> helpTypes, List<RequestDTO> acceptedRequests, Accepted accepted) {
        this.id = id;
        this.userId = userId;
        this.helpTypes = helpTypes;
        this.acceptedRequests = acceptedRequests;
        this.accepted = accepted;
    }

    public HumanitarianDTO(Long id, Long userId, String address, String name, String email, String phoneNum, List<HelpType> helpTypes, List<RequestDTO> acceptedRequests, Accepted accepted) {
        this.id = id;
        this.userId = userId;
        this.address = address;
        this.name = name;
        this.email = email;
        this.phoneNum = phoneNum;
        this.helpTypes = helpTypes;
        this.acceptedRequests = acceptedRequests;
        this.accepted = accepted;
    }

    public HumanitarianDTO() {
    }


    public Accepted getAccepted() {
        return accepted;
    }

    public void setAccepted(Accepted accepted) {
        this.accepted = accepted;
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

    public List<RequestDTO> getAcceptedRequests() {
        return acceptedRequests;
    }

    public void setAcceptedRequests(List<RequestDTO> acceptedRequests) {
        this.acceptedRequests = acceptedRequests;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNum() {
        return phoneNum;
    }

    public void setPhoneNum(String phoneNum) {
        this.phoneNum = phoneNum;
    }
}

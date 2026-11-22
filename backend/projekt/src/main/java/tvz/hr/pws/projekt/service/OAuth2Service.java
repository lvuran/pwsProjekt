package tvz.hr.pws.projekt.service;


import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import tvz.hr.pws.projekt.model.AppUser;

public interface OAuth2Service {

    public AppUser processOAuthPostLogin(String email, String name);
    public OidcUser loadUser(OidcUserRequest userRequest);
}
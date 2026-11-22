package tvz.hr.pws.projekt.security;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class AuthSuccessHandler implements AuthenticationSuccessHandler {

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
            throws IOException, ServletException, IOException {

        if (authentication.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_ADMIN"))) {
            response.sendRedirect("http://localhost:5173/adminHome");
        } else if (authentication.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_HUMANITARIAN"))) {
            response.sendRedirect("http://localhost:5173/teacherHome");
        } else if (authentication.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_EDITOR"))) {
            response.sendRedirect("http://localhost:5173/editorHome");
        } else if (authentication.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_USER"))) {
            response.sendRedirect("http://localhost:5173/home");
        } else {
            response.sendRedirect("http://localhost:5173/role");
        }
    }
}

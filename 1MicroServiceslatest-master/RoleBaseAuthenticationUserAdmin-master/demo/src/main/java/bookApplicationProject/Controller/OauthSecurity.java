package bookApplicationProject.Controller;

import bookApplicationProject.Entity.User;
import bookApplicationProject.JWT.JwtUtil;
import bookApplicationProject.Repository.UserRepository;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;

import org.springframework.stereotype.Component;

import java.io.IOException;

@Component

public class OauthSecurity
        implements AuthenticationSuccessHandler {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void onAuthenticationSuccess(

            HttpServletRequest request,

            HttpServletResponse response,

            Authentication authentication

    ) throws IOException, ServletException {

        OAuth2User oauthUser =
                (OAuth2User) authentication.getPrincipal();

        System.out.println(
                oauthUser.getAttributes()
        );

        // Get Email

        String email =
                oauthUser.getAttribute("email");

        // If Email Null

        if(email == null){

            String username =
                    oauthUser.getAttribute("login");

            // LinkedIn Case

            if(username == null){

                username =
                        oauthUser.getAttribute("name");
            }

            email = username + "@oauth.com";
        }

        // Check Existing User

        User existingUser =
                userRepository.findByEmail(email);

        // Auto Register User

        if(existingUser == null){

            User user = new User();

            String username =
                    oauthUser.getAttribute("login");

            if(username == null){

                username =
                        oauthUser.getAttribute("name");
            }

            user.setUsername(username);

            user.setEmail(email);

            user.setPassword("");

            user.setRole("ROLE_USER");

            userRepository.save(user);

            existingUser = user;
        }

        // Generate JWT

        String token =
                JwtUtil.generateToken(
                        existingUser.getUsername()
                );

        // Redirect React Frontend

        response.sendRedirect(

                "http://localhost:5173/?token=" + token
        );
    }
}
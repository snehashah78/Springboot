package bookApplicationProject.Services;

import bookApplicationProject.Repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.List;

@Configuration

public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Bean
    public UserDetailsService userDetailsService() {

        return username -> {

            bookApplicationProject.Entity.User user =

                    userRepository.findByUsername(username);

            if(user == null){

                throw new UsernameNotFoundException(
                        "User Not Found"
                );
            }

            return new User(

                    user.getUsername(),

                    user.getPassword(),

                    List.of(
                            new SimpleGrantedAuthority(
                                    user.getRole()
                            )
                    )
            );
        };
    }
}
package bookApplicationProject.Controller;

import bookApplicationProject.Entity.User;
import bookApplicationProject.JWT.JwtUtil;
import bookApplicationProject.Repository.UserRepository;

import bookApplicationProject.Services.EmailService;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.authentication.AuthenticationManager;

import org.springframework.security.authentication
        .UsernamePasswordAuthenticationToken;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.HashMap;
import java.util.Random;

@RestController

@CrossOrigin(origins = "http://localhost:5173")

public class UserController {
    @Autowired
    private EmailService emailService;
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;
    private HashMap<String, String> otpStorage =
            new HashMap<>();

    @PostMapping("/register")

    public String register(@RequestBody User user){

        User existingEmail =
                userRepository.findByEmail(
                        user.getEmail()
                );

        if(existingEmail != null){

            return "Email Already Registered";
        }

        user.setPassword(

                passwordEncoder.encode(
                        user.getPassword()
                )
        );

        userRepository.save(user);

        emailService.sendEmail(

                user.getEmail(),

                "Registration Successful",

                "Welcome " + user.getUsername() +
                        " New User to our System"
        );

        return "Registered Successfully";
    }
    @PostMapping("/login")

    public String login(@RequestBody User user){

        User existingUser =

                userRepository
                        .findByUsernameAndEmail(

                                user.getUsername(),

                                user.getEmail()
                        );

        if(existingUser == null){

            throw new RuntimeException(
                    "Invalid Username or Email"
            );
        }

        authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                        user.getUsername(),

                        user.getPassword()
                )
        );

        // Generate Dynamic OTP

        Random random = new Random();

        String otp = String.valueOf(

                100000 + random.nextInt(900000)
        );

        // Store OTP

        otpStorage.put(
                user.getEmail().trim().toLowerCase(),
                otp
        );

        System.out.println("Generated OTP: " + otp);

        // Send OTP Email

        emailService.sendEmail(

                user.getEmail(),

                "Your Login OTP",

                "Your OTP is: " + otp
        );

        return "OTP Sent Successfully";
    }
  /*  @PostMapping("/verify-otp")

    public String verifyOtp(
            @RequestBody Map<String, String> data
    ){

        String email = data.get("email");

        String otp = data.get("otp");

        // verify otp logic

        return JwtUtil.generateToken(email);
    }*/


    @PostMapping("/verify-otp")

    public String verifyOtp(
            @RequestBody Map<String, String> data
    ){

        String email =
                data.get("email").trim().toLowerCase();

        String otp =
                data.get("otp").trim();
        // Stored OTP

        String storedOtp =
                otpStorage.get(email);

        System.out.println("EMAIL: " + email);

        System.out.println("ENTERED OTP: " + otp);

        System.out.println("STORED OTP: " + storedOtp);

        if(storedOtp != null &&
                storedOtp.equals(otp)){

            // Remove OTP After Success

            otpStorage.remove(email);

            return JwtUtil.generateToken(email);
        }

        throw new RuntimeException("Invalid OTP");
    }

    @GetMapping("/user")

    public String user(){

        return "User API Accessed";
    }

    @GetMapping("/admin")

    public String admin(){

        return "Admin API Accessed";
    }
}
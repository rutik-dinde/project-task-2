
package com.rutik.onlinecourse.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.rutik.onlinecourse.entity.User;
import com.rutik.onlinecourse.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // User Registration
    public User registerUser(User user) {

        // Check duplicate email
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        // Encrypt password
        user.setPassword(
            passwordEncoder.encode(user.getPassword())
        );

        // Every new registered user will be STUDENT
        user.setRole("STUDENT");

        // Save user in MySQL database
        return userRepository.save(user);
    }

    // Get All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get User By Email
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    // User Login with JWT
    public String loginUser(String email, String password) {

        // Find user by email
        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new RuntimeException("User not found!");
        }

        // Verify password
        if (!passwordEncoder.matches(
                password, user.getPassword())) {

            throw new RuntimeException("Invalid password!");
        }

        // Generate JWT token
        return jwtService.generateToken(user);
    }
}

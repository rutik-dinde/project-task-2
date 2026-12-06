
package com.rutik.onlinecourse.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.rutik.onlinecourse.entity.User;
import com.rutik.onlinecourse.service.UserService;
import com.rutik.onlinecourse.dto.RegisterRequest;
import com.rutik.onlinecourse.dto.LoginRequest;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // User Registration
    @PostMapping("/register")
    public Map<String, Object> registerUser(
            @RequestBody RegisterRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole("STUDENT");

        User savedUser = userService.registerUser(user);

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Registration successful!");
        response.put("id", savedUser.getId());
        response.put("name", savedUser.getName());
        response.put("email", savedUser.getEmail());
        response.put("role", savedUser.getRole());

        return response;
    }

    // User Login with JWT
    @PostMapping("/login")
    public Map<String, Object> loginUser(
            @RequestBody LoginRequest request) {

        String token = userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );

        User user = userService.getUserByEmail(request.getEmail());

        Map<String, Object> response = new HashMap<>();

        response.put("message", "Login successful!");
        response.put("token", token);
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());

        return response;
    }

    // Get All Users
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
}

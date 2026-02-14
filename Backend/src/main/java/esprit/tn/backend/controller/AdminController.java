package esprit.tn.backend.controller;

import esprit.tn.backend.model.User;
import esprit.tn.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Créer un utilisateur admin directement dans la base de données
     * Endpoint pour créer rapidement un admin pour les tests
     */
    @PostMapping("/create-admin")
    public ResponseEntity<?> createAdmin(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String password = request.get("password");
            String firstName = request.get("firstName");
            String lastName = request.get("lastName");
            
            // Validation
            if (email == null || email.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "L'email est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            if (password == null || password.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le mot de passe est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            // Vérifier si l'email existe déjà
            if (userRepository.existsByEmail(email)) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Un utilisateur avec cet email existe déjà");
                return ResponseEntity.badRequest().body(error);
            }
            
            // Créer l'utilisateur admin
            User admin = new User();
            admin.setEmail(email);
            admin.setPassword(password); // En production, hasher avec BCrypt
            admin.setFirstName(firstName != null ? firstName : "admin");
            admin.setLastName(lastName != null ? lastName : "Admin");
            admin.setCreatedAt(LocalDateTime.now());
            admin.setUpdatedAt(LocalDateTime.now());
            
            User savedAdmin = userRepository.save(admin);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur admin créé avec succès");
            response.put("userId", savedAdmin.getId());
            response.put("email", savedAdmin.getEmail());
            response.put("firstName", savedAdmin.getFirstName());
            response.put("lastName", savedAdmin.getLastName());
            response.put("isAdmin", savedAdmin.getFirstName() != null && 
                        savedAdmin.getFirstName().toLowerCase().trim().equals("admin"));
            response.put("success", true);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la création de l'admin: " + e.getMessage());
            error.put("details", e.getClass().getSimpleName());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    /**
     * Lister tous les utilisateurs (pour debug)
     */
    @GetMapping("/users")
    public ResponseEntity<?> listUsers() {
        try {
            java.util.List<User> users = userRepository.findAll();
            
            Map<String, Object> response = new HashMap<>();
            response.put("users", users);
            response.put("count", users.size());
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la récupération des utilisateurs: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    /**
     * Vérifier si un utilisateur existe
     */
    @GetMapping("/check-user/{email}")
    public ResponseEntity<?> checkUser(@PathVariable String email) {
        try {
            Optional<User> userOptional = userRepository.findByEmail(email);
            
            Map<String, Object> response = new HashMap<>();
            response.put("exists", userOptional.isPresent());
            
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                response.put("userId", user.getId());
                response.put("email", user.getEmail());
                response.put("firstName", user.getFirstName());
                response.put("lastName", user.getLastName());
                response.put("isAdmin", user.getFirstName() != null && 
                            user.getFirstName().toLowerCase().trim().equals("admin"));
            }
            
            response.put("success", true);
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la vérification: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}


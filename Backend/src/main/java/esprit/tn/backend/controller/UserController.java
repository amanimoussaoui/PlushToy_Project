package esprit.tn.backend.controller;

import esprit.tn.backend.model.User;
import esprit.tn.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Récupère les informations de l'utilisateur par ID
     * Utilisé pour vérifier l'admin après connexion
     */
    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable Long userId) {
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            
            if (userOptional.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Utilisateur non trouvé");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            User user = userOptional.get();
            
            // Vérifier si l'utilisateur est admin (basé sur le prénom)
            boolean isAdmin = user.getFirstName() != null && 
                            user.getFirstName().toLowerCase().trim().equals("admin");
            
            Map<String, Object> response = new HashMap<>();
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            response.put("firstName", user.getFirstName());
            response.put("lastName", user.getLastName());
            response.put("isAdmin", isAdmin);
            response.put("createdAt", user.getCreatedAt() != null ? user.getCreatedAt().toString() : null);
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la récupération de l'utilisateur: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    /**
     * Vérifie si l'utilisateur est admin par email
     */
    @GetMapping("/check-admin/{email}")
    public ResponseEntity<?> checkAdminByEmail(@PathVariable String email) {
        try {
            Optional<User> userOptional = userRepository.findByEmail(email);
            
            if (userOptional.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Utilisateur non trouvé");
                error.put("isAdmin", "false");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            User user = userOptional.get();
            
            // Vérifier si l'utilisateur est admin (basé sur le prénom)
            boolean isAdmin = user.getFirstName() != null && 
                            user.getFirstName().toLowerCase().trim().equals("admin");
            
            Map<String, Object> response = new HashMap<>();
            response.put("isAdmin", isAdmin);
            response.put("firstName", user.getFirstName());
            response.put("email", user.getEmail());
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la vérification: " + e.getMessage());
            error.put("isAdmin", "false");
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    /**
     * Vérifie le statut de l'utilisateur actuel (via userId ou email depuis localStorage)
     */
    @PostMapping("/check-status")
    public ResponseEntity<?> checkUserStatus(@RequestBody Map<String, String> request) {
        try {
            String userIdStr = request.get("userId");
            String email = request.get("email");
            
            User user = null;
            
            if (userIdStr != null && !userIdStr.isEmpty()) {
                try {
                    Long userId = Long.parseLong(userIdStr);
                    Optional<User> userOptional = userRepository.findById(userId);
                    if (userOptional.isPresent()) {
                        user = userOptional.get();
                    }
                } catch (NumberFormatException e) {
                    // Ignorer l'erreur de parsing
                }
            }
            
            if (user == null && email != null && !email.isEmpty()) {
                Optional<User> userOptional = userRepository.findByEmail(email);
                if (userOptional.isPresent()) {
                    user = userOptional.get();
                }
            }
            
            if (user == null) {
                Map<String, Object> response = new HashMap<>();
                response.put("isAuthenticated", false);
                response.put("isAdmin", false);
                response.put("success", true);
                return ResponseEntity.ok(response);
            }
            
            // Vérifier si l'utilisateur est admin (basé sur le prénom)
            boolean isAdmin = user.getFirstName() != null && 
                            user.getFirstName().toLowerCase().trim().equals("admin");
            
            Map<String, Object> response = new HashMap<>();
            response.put("isAuthenticated", true);
            response.put("isAdmin", isAdmin);
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            response.put("firstName", user.getFirstName());
            response.put("lastName", user.getLastName());
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la vérification: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}



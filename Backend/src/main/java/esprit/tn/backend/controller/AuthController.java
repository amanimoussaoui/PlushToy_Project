package esprit.tn.backend.controller;

import esprit.tn.backend.dto.LoginRequest;
import esprit.tn.backend.dto.SignupRequest;
import esprit.tn.backend.model.User;
import esprit.tn.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest signupRequest) {
        try {
            // Validation basique
            if (signupRequest.getEmail() == null || signupRequest.getEmail().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "L'email est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            if (signupRequest.getPassword() == null || signupRequest.getPassword().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le mot de passe est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            User user = userService.createUser(signupRequest);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur créé avec succès");
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Une erreur est survenue lors de la création de l'utilisateur");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            // Validation basique
            if (loginRequest.getEmail() == null || loginRequest.getEmail().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "L'email est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            if (loginRequest.getPassword() == null || loginRequest.getPassword().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le mot de passe est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            User user = userService.authenticateUser(loginRequest);
            
            // Vérifier si l'utilisateur est admin (basé sur le prénom)
            boolean isAdmin = user.getFirstName() != null && 
                            user.getFirstName().toLowerCase().trim().equals("admin");
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Connexion réussie");
            response.put("userId", user.getId());
            response.put("email", user.getEmail());
            response.put("firstName", user.getFirstName());
            response.put("lastName", user.getLastName());
            response.put("isAdmin", isAdmin);
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Une erreur est survenue lors de la connexion");
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        try {
            String email = body.get("email");
            if (email == null || email.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "L'email est requis");
                return ResponseEntity.badRequest().body(error);
            }

            String token = userService.generatePasswordResetToken(email);
            String resetLink = "http://localhost:5000/#/auth/reset-password?token=" + token;

            // En production : envoyer resetLink par email à l'utilisateur.
            System.out.println("Lien de réinitialisation de mot de passe : " + resetLink);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Un email de réinitialisation a été envoyé (lien affiché dans les logs du serveur en développement).");
            response.put("resetLink", resetLink);
            response.put("success", true);

            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Une erreur est survenue lors de la demande de réinitialisation");
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        try {
            String token = body.get("token");
            String newPassword = body.get("newPassword");

            if (token == null || token.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le token est requis");
                return ResponseEntity.badRequest().body(error);
            }

            if (newPassword == null || newPassword.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le nouveau mot de passe est requis");
                return ResponseEntity.badRequest().body(error);
            }

            userService.resetPassword(token, newPassword);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Mot de passe réinitialisé avec succès");
            response.put("success", true);

            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Une erreur est survenue lors de la réinitialisation du mot de passe");
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}


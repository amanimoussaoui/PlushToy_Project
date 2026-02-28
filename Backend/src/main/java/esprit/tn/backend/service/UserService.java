package esprit.tn.backend.service;

import esprit.tn.backend.dto.LoginRequest;
import esprit.tn.backend.dto.SignupRequest;
import esprit.tn.backend.model.User;
import esprit.tn.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public User createUser(SignupRequest signupRequest) {
        // Vérifier si l'email existe déjà
        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            throw new RuntimeException("Un utilisateur avec cet email existe déjà");
        }
        
        try {
            // Créer un nouvel utilisateur
            User user = new User();
            user.setEmail(signupRequest.getEmail());
            user.setPassword(signupRequest.getPassword()); // En production, il faudrait hasher le mot de passe
            user.setFirstName(signupRequest.getFirstName());
            user.setLastName(signupRequest.getLastName());
            // Les dates created_at et updated_at seront automatiquement définies par @PrePersist
            
            System.out.println("Tentative de sauvegarde de l'utilisateur: " + user.getEmail());
            
            User savedUser = userRepository.save(user);
            
            // Forcer le flush pour s'assurer que la sauvegarde est effectuée
            userRepository.flush();
            
            System.out.println("Utilisateur sauvegardé avec ID: " + savedUser.getId());
            
            // Vérifier que l'utilisateur a bien été sauvegardé
            if (savedUser.getId() == null) {
                throw new RuntimeException("Erreur lors de la sauvegarde de l'utilisateur: ID est null");
            }
            
            // Vérifier que l'utilisateur existe bien dans la base
            Optional<User> verifyUser = userRepository.findById(savedUser.getId());
            if (verifyUser.isEmpty()) {
                throw new RuntimeException("Erreur: L'utilisateur n'a pas été trouvé après la sauvegarde");
            }
            
            System.out.println("Vérification réussie: Utilisateur trouvé dans la base avec ID: " + verifyUser.get().getId());
            
            return savedUser;
            
        } catch (Exception e) {
            System.err.println("Erreur lors de la création de l'utilisateur: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Erreur lors de la création de l'utilisateur: " + e.getMessage(), e);
        }
    }
    
    public User authenticateUser(LoginRequest loginRequest) {
        // Trouver l'utilisateur par email
        Optional<User> userOptional = userRepository.findByEmail(loginRequest.getEmail());
        
        if (userOptional.isEmpty()) {
            throw new RuntimeException("Email ou mot de passe incorrect");
        }
        
        User user = userOptional.get();
        
        // Vérifier le mot de passe
        // En production, il faudrait comparer les hashs avec BCrypt
        if (!user.getPassword().equals(loginRequest.getPassword())) {
            throw new RuntimeException("Email ou mot de passe incorrect");
        }
        
        return user;
    }

    @Transactional
    public String generatePasswordResetToken(String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        
        if (userOptional.isEmpty()) {
            throw new RuntimeException("Aucun utilisateur trouvé avec cet email");
        }
        
        User user = userOptional.get();
        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        user.setResetTokenExpiry(LocalDateTime.now().plusHours(1));
        userRepository.save(user);
        
        return token;
    }

    @Transactional
    public void resetPassword(String token, String newPassword) {
        Optional<User> userOptional = userRepository.findByResetToken(token);
        
        if (userOptional.isEmpty()) {
            throw new RuntimeException("Lien de réinitialisation invalide");
        }
        
        User user = userOptional.get();
        
        if (user.getResetTokenExpiry() == null || user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Lien de réinitialisation expiré");
        }
        
        user.setPassword(newPassword);
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        userRepository.save(user);
    }
}


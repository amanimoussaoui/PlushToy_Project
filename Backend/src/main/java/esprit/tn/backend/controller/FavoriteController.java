package esprit.tn.backend.controller;

import esprit.tn.backend.model.Favorite;
import esprit.tn.backend.service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "*")
public class FavoriteController {
    
    @Autowired
    private FavoriteService favoriteService;
    
    @PostMapping("/add")
    public ResponseEntity<?> addFavorite(@RequestBody Map<String, Long> request) {
        try {
            Long userId = request.get("userId");
            Long productId = request.get("productId");
            
            if (userId == null || productId == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "userId et productId sont requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            Favorite favorite = favoriteService.addFavorite(userId, productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Produit ajouté aux favoris");
            response.put("favorite", favorite);
            response.put("success", true);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de l'ajout aux favoris: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @DeleteMapping("/remove")
    public ResponseEntity<?> removeFavorite(@RequestBody Map<String, Long> request) {
        try {
            Long userId = request.get("userId");
            Long productId = request.get("productId");
            
            if (userId == null || productId == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "userId et productId sont requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            favoriteService.removeFavorite(userId, productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Produit retiré des favoris");
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la suppression des favoris: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserFavorites(@PathVariable Long userId) {
        try {
            List<Map<String, Object>> favorites = favoriteService.getUserFavorites(userId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("favorites", favorites);
            response.put("count", favorites.size());
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la récupération des favoris: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @GetMapping("/check")
    public ResponseEntity<?> checkFavorite(@RequestParam Long userId, @RequestParam Long productId) {
        try {
            boolean isFavorite = favoriteService.isFavorite(userId, productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("isFavorite", isFavorite);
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


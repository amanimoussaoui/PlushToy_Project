package esprit.tn.backend.service;

import esprit.tn.backend.model.Favorite;
import esprit.tn.backend.model.Product;
import esprit.tn.backend.repository.FavoriteRepository;
import esprit.tn.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class FavoriteService {
    
    @Autowired
    private FavoriteRepository favoriteRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Transactional
    public Favorite addFavorite(Long userId, Long productId) {
        // Vérifier si le produit existe
        if (!productRepository.existsById(productId)) {
            throw new RuntimeException("Produit non trouvé");
        }
        
        // Vérifier si le favori existe déjà
        if (favoriteRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new RuntimeException("Ce produit est déjà dans vos favoris");
        }
        
        Favorite favorite = new Favorite(userId, productId);
        return favoriteRepository.save(favorite);
    }
    
    @Transactional
    public void removeFavorite(Long userId, Long productId) {
        favoriteRepository.deleteByUserIdAndProductId(userId, productId);
    }
    
    public List<Map<String, Object>> getUserFavorites(Long userId) {
        List<Favorite> favorites = favoriteRepository.findByUserId(userId);
        
        return favorites.stream().map(favorite -> {
            Map<String, Object> favoriteMap = new HashMap<>();
            favoriteMap.put("id", favorite.getId());
            favoriteMap.put("productId", favorite.getProductId());
            favoriteMap.put("createdAt", favorite.getCreatedAt());
            
            // Récupérer les détails du produit
            Product product = productRepository.findById(favorite.getProductId()).orElse(null);
            if (product != null) {
                Map<String, Object> productMap = new HashMap<>();
                productMap.put("id", product.getId());
                productMap.put("name", product.getName());
                productMap.put("regularPrice", product.getRegularPrice());
                productMap.put("description", product.getDescription());
                productMap.put("imagePath", product.getImagePath());
                productMap.put("imageUrl", product.getImagePath() != null ? 
                    "http://localhost:8081" + product.getImagePath() : null);
                productMap.put("weight", product.getWeight());
                productMap.put("color", product.getColor());
                productMap.put("material", product.getMaterial());
                
                favoriteMap.put("product", productMap);
            }
            
            return favoriteMap;
        }).collect(Collectors.toList());
    }
    
    public boolean isFavorite(Long userId, Long productId) {
        return favoriteRepository.existsByUserIdAndProductId(userId, productId);
    }
}


package esprit.tn.backend.controller;

import esprit.tn.backend.dto.ProductRequest;
import esprit.tn.backend.model.Product;
import esprit.tn.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:4200", "http://localhost:5000", "https://toytime-theme.myshopify.com"})
public class ProductController {
    
    @Autowired
    private ProductService productService;
    
    @PostMapping("/create")
    public ResponseEntity<?> createProduct(@RequestBody ProductRequest productRequest) {
        try {
            // Validation
            if (productRequest.getTitle() == null || productRequest.getTitle().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le nom du produit est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            if (productRequest.getPrice() == null || productRequest.getPrice().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Le prix régulier est requis");
                return ResponseEntity.badRequest().body(error);
            }
            
            // Créer le produit dans la base de données locale
            Product product = productService.createProduct(productRequest);
            
            // Convertir Product en Map pour la réponse
            Map<String, Object> productMap = new HashMap<>();
            productMap.put("id", product.getId());
            productMap.put("name", product.getName());
            productMap.put("regularPrice", product.getRegularPrice());
            productMap.put("weight", product.getWeight());
            productMap.put("color", product.getColor());
            productMap.put("material", product.getMaterial());
            productMap.put("description", product.getDescription());
            productMap.put("imagePath", product.getImagePath());
            productMap.put("imageUrl", product.getImagePath() != null ? 
                "http://localhost:8081" + product.getImagePath() : null);
            productMap.put("imagePathSide", product.getImagePathSide());
            productMap.put("imageUrlSide", product.getImagePathSide() != null ? 
                "http://localhost:8081" + product.getImagePathSide() : null);
            productMap.put("imagePathBack", product.getImagePathBack());
            productMap.put("imageUrlBack", product.getImagePathBack() != null ? 
                "http://localhost:8081" + product.getImagePathBack() : null);
            productMap.put("videoPath", product.getVideoPath());
            productMap.put("videoUrl", product.getVideoPath() != null ? 
                "http://localhost:8081" + product.getVideoPath() : null);
            productMap.put("createdAt", product.getCreatedAt());
            productMap.put("updatedAt", product.getUpdatedAt());
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Produit créé avec succès dans la base de données");
            response.put("product", productMap);
            response.put("success", true);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la création du produit: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @GetMapping("/list")
    public ResponseEntity<?> listProducts() {
        try {
            List<Product> products = productService.getAllProducts();
            
            // Convertir les produits en format pour le frontend
            List<Map<String, Object>> productsList = products.stream().map(product -> {
                Map<String, Object> productMap = new HashMap<>();
                productMap.put("id", product.getId());
                productMap.put("title", product.getName());
                productMap.put("name", product.getName());
                productMap.put("regularPrice", product.getRegularPrice());
                productMap.put("price", product.getRegularPrice());
                productMap.put("weight", product.getWeight());
                productMap.put("color", product.getColor());
                productMap.put("material", product.getMaterial());
                productMap.put("description", product.getDescription());
                productMap.put("body_html", product.getDescription());
                productMap.put("imagePath", product.getImagePath());
                productMap.put("imageUrl", product.getImagePath() != null ? 
                    "http://localhost:8081" + product.getImagePath() : null);
                productMap.put("imagePathSide", product.getImagePathSide());
                productMap.put("imageUrlSide", product.getImagePathSide() != null ? 
                    "http://localhost:8081" + product.getImagePathSide() : null);
                productMap.put("imagePathBack", product.getImagePathBack());
                productMap.put("imageUrlBack", product.getImagePathBack() != null ? 
                    "http://localhost:8081" + product.getImagePathBack() : null);
                productMap.put("videoPath", product.getVideoPath());
                productMap.put("videoUrl", product.getVideoPath() != null ? 
                    "http://localhost:8081" + product.getVideoPath() : null);
                productMap.put("createdAt", product.getCreatedAt());
                productMap.put("updatedAt", product.getUpdatedAt());
                
                // Format pour compatibilité avec le frontend
                Map<String, Object> variant = new HashMap<>();
                variant.put("price", product.getRegularPrice());
                productMap.put("variants", new Object[]{variant});
                
                return productMap;
            }).collect(Collectors.toList());
            
            Map<String, Object> response = new HashMap<>();
            Map<String, Object> productsWrapper = new HashMap<>();
            productsWrapper.put("products", productsList);
            response.put("products", productsWrapper);
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la récupération des produits: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getProduct(@PathVariable Long id) {
        try {
            return productService.getProductById(id)
                .map(product -> {
                    Map<String, Object> productMap = new HashMap<>();
                    productMap.put("id", product.getId());
                    productMap.put("name", product.getName());
                    productMap.put("regularPrice", product.getRegularPrice());
                    productMap.put("weight", product.getWeight());
                    productMap.put("color", product.getColor());
                    productMap.put("material", product.getMaterial());
                    productMap.put("description", product.getDescription());
                    productMap.put("imagePath", product.getImagePath());
                    productMap.put("imageUrl", product.getImagePath() != null ? 
                        "http://localhost:8081" + product.getImagePath() : null);
                    productMap.put("imagePathSide", product.getImagePathSide());
                    productMap.put("imageUrlSide", product.getImagePathSide() != null ? 
                        "http://localhost:8081" + product.getImagePathSide() : null);
                    productMap.put("imagePathBack", product.getImagePathBack());
                    productMap.put("imageUrlBack", product.getImagePathBack() != null ? 
                        "http://localhost:8081" + product.getImagePathBack() : null);
                    productMap.put("videoPath", product.getVideoPath());
                    productMap.put("videoUrl", product.getVideoPath() != null ? 
                        "http://localhost:8081" + product.getVideoPath() : null);
                    
                    Map<String, Object> response = new HashMap<>();
                    response.put("product", productMap);
                    response.put("success", true);
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Produit non trouvé", "success", "false")));
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la récupération du produit: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable Long id, @RequestBody ProductRequest productRequest) {
        try {
            Product product = productService.updateProduct(id, productRequest);
            
            Map<String, Object> productMap = new HashMap<>();
            productMap.put("id", product.getId());
            productMap.put("name", product.getName());
            productMap.put("regularPrice", product.getRegularPrice());
            productMap.put("weight", product.getWeight());
            productMap.put("color", product.getColor());
            productMap.put("material", product.getMaterial());
            productMap.put("description", product.getDescription());
            productMap.put("imagePath", product.getImagePath());
            productMap.put("imageUrl", product.getImagePath() != null ? 
                "http://localhost:8081" + product.getImagePath() : null);
            productMap.put("imagePathSide", product.getImagePathSide());
            productMap.put("imageUrlSide", product.getImagePathSide() != null ? 
                "http://localhost:8081" + product.getImagePathSide() : null);
            productMap.put("imagePathBack", product.getImagePathBack());
            productMap.put("imageUrlBack", product.getImagePathBack() != null ? 
                "http://localhost:8081" + product.getImagePathBack() : null);
            productMap.put("videoPath", product.getVideoPath());
            productMap.put("videoUrl", product.getVideoPath() != null ? 
                "http://localhost:8081" + product.getVideoPath() : null);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Produit mis à jour avec succès");
            response.put("product", productMap);
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la mise à jour du produit: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
    
    @PatchMapping("/{id}/images")
    public ResponseEntity<?> updateProductImages(@PathVariable Long id,
            @RequestParam(required = false) String imagePathSide,
            @RequestParam(required = false) String imagePathBack) {
        try {
            Product product = productService.updateProductImages(id, imagePathSide, imagePathBack);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Images mises à jour");
            response.put("imagePathSide", product.getImagePathSide());
            response.put("imagePathBack", product.getImagePathBack());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        try {
            productService.deleteProduct(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Produit supprimé avec succès");
            response.put("success", true);
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("success", "false");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erreur lors de la suppression du produit: " + e.getMessage());
            error.put("success", "false");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}


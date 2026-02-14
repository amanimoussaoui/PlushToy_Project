package esprit.tn.backend.service;

import esprit.tn.backend.dto.ProductRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class ShopifyService {
    
    @Value("${shopify.store.url:}")
    private String shopifyStoreUrl;
    
    @Value("${shopify.api.key:}")
    private String shopifyApiKey;
    
    @Value("${shopify.api.secret:}")
    private String shopifyApiSecret;
    
    @Value("${shopify.access.token:}")
    private String shopifyAccessToken;
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    public Map<String, Object> createProduct(ProductRequest productRequest) {
        // Construire l'URL de l'API Shopify
        String apiUrl = (shopifyStoreUrl.endsWith("/") ? shopifyStoreUrl : shopifyStoreUrl + "/") 
                       + "admin/api/2024-01/products.json";
        
        // Construire le payload pour Shopify
        Map<String, Object> productData = new HashMap<>();
        productData.put("title", productRequest.getTitle());
        productData.put("body_html", productRequest.getDescription() != null ? productRequest.getDescription() : "");
        productData.put("vendor", productRequest.getVendor() != null ? productRequest.getVendor() : "");
        productData.put("product_type", productRequest.getType() != null ? productRequest.getType() : "");
        
        // Construire les tags avec weight, color, material
        List<String> allTags = new ArrayList<>();
        if (productRequest.getTags() != null) {
            allTags.addAll(productRequest.getTags());
        }
        if (productRequest.getWeight() != null && !productRequest.getWeight().isEmpty()) {
            allTags.add("Weight: " + productRequest.getWeight());
        }
        if (productRequest.getColor() != null && !productRequest.getColor().isEmpty()) {
            allTags.add("Color: " + productRequest.getColor());
        }
        if (productRequest.getMaterial() != null && !productRequest.getMaterial().isEmpty()) {
            allTags.add("Material: " + productRequest.getMaterial());
        }
        productData.put("tags", String.join(", ", allTags));
        
        // Variante du produit
        Map<String, Object> variant = new HashMap<>();
        variant.put("price", productRequest.getPrice());
        if (productRequest.getComparePrice() != null && !productRequest.getComparePrice().isEmpty()) {
            variant.put("compare_at_price", productRequest.getComparePrice());
        }
        if (productRequest.getSku() != null && !productRequest.getSku().isEmpty()) {
            variant.put("sku", productRequest.getSku());
        }
        if (productRequest.getBarcode() != null && !productRequest.getBarcode().isEmpty()) {
            variant.put("barcode", productRequest.getBarcode());
        }
        if (productRequest.getInventory() != null) {
            variant.put("inventory_quantity", productRequest.getInventory());
        }
        // Ajouter le poids si disponible
        if (productRequest.getWeight() != null && !productRequest.getWeight().isEmpty()) {
            try {
                // Convertir le poids en grammes (Shopify utilise des grammes)
                String weightStr = productRequest.getWeight().replaceAll("[^0-9.]", "");
                if (!weightStr.isEmpty()) {
                    double weightKg = Double.parseDouble(weightStr);
                    int weightGrams = (int)(weightKg * 1000);
                    variant.put("weight", weightGrams);
                    variant.put("weight_unit", "g");
                }
            } catch (NumberFormatException e) {
                // Ignorer si le poids n'est pas un nombre valide
            }
        }
        
        List<Map<String, Object>> variants = new ArrayList<>();
        variants.add(variant);
        productData.put("variants", variants);
        
        // Images
        if (productRequest.getImages() != null && !productRequest.getImages().isEmpty()) {
            List<Map<String, Object>> images = new ArrayList<>();
            for (String imageUrl : productRequest.getImages()) {
                Map<String, Object> image = new HashMap<>();
                image.put("src", imageUrl);
                images.add(image);
            }
            productData.put("images", images);
        }
        
        Map<String, Object> payload = new HashMap<>();
        payload.put("product", productData);
        
        // Headers pour l'API Shopify
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        if (shopifyAccessToken != null && !shopifyAccessToken.isEmpty()) {
            headers.set("X-Shopify-Access-Token", shopifyAccessToken);
        }
        
        HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);
        
        try {
            @SuppressWarnings("unchecked")
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                apiUrl,
                HttpMethod.POST,
                request,
                (Class<Map<String, Object>>) (Class<?>) Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return response.getBody();
            } else {
                throw new RuntimeException("Erreur lors de la création du produit dans Shopify");
            }
        } catch (Exception e) {
            // Si l'API Shopify n'est pas configurée, retourner une réponse simulée
            if (shopifyStoreUrl == null || shopifyStoreUrl.isEmpty() || 
                shopifyAccessToken == null || shopifyAccessToken.isEmpty()) {
                Map<String, Object> mockResponse = new HashMap<>();
                Map<String, Object> mockProduct = new HashMap<>();
                mockProduct.put("id", System.currentTimeMillis());
                mockProduct.put("title", productRequest.getTitle());
                mockProduct.put("body_html", productRequest.getDescription());
                mockProduct.put("vendor", productRequest.getVendor());
                mockProduct.put("product_type", productRequest.getType());
                mockResponse.put("product", mockProduct);
                return mockResponse;
            }
            throw new RuntimeException("Erreur lors de la création du produit: " + e.getMessage(), e);
        }
    }
    
    public Map<String, Object> getProducts() {
        String apiUrl = (shopifyStoreUrl.endsWith("/") ? shopifyStoreUrl : shopifyStoreUrl + "/") 
                       + "admin/api/2024-01/products.json";
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        if (shopifyAccessToken != null && !shopifyAccessToken.isEmpty()) {
            headers.set("X-Shopify-Access-Token", shopifyAccessToken);
        }
        
        HttpEntity<String> request = new HttpEntity<>(headers);
        
        try {
            @SuppressWarnings("unchecked")
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                apiUrl,
                HttpMethod.GET,
                request,
                (Class<Map<String, Object>>) (Class<?>) Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return response.getBody();
            } else {
                throw new RuntimeException("Erreur lors de la récupération des produits");
            }
        } catch (Exception e) {
            // Si l'API Shopify n'est pas configurée, retourner une réponse simulée
            if (shopifyStoreUrl == null || shopifyStoreUrl.isEmpty() || 
                shopifyAccessToken == null || shopifyAccessToken.isEmpty()) {
                Map<String, Object> mockResponse = new HashMap<>();
                mockResponse.put("products", new ArrayList<>());
                return mockResponse;
            }
            throw new RuntimeException("Erreur lors de la récupération des produits: " + e.getMessage(), e);
        }
    }
}


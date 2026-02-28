package esprit.tn.backend.service;

import esprit.tn.backend.dto.ProductRequest;
import esprit.tn.backend.model.Product;
import esprit.tn.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Transactional
    public Product createProduct(ProductRequest productRequest) {
        // Validation
        if (productRequest.getTitle() == null || productRequest.getTitle().isEmpty()) {
            throw new RuntimeException("Le nom du produit est requis");
        }
        
        if (productRequest.getPrice() == null || productRequest.getPrice().isEmpty()) {
            throw new RuntimeException("Le prix régulier est requis");
        }
        
        try {
            // Créer un nouveau produit
            Product product = new Product();
            product.setName(productRequest.getTitle());
            product.setRegularPrice(productRequest.getPrice());
            product.setWeight(productRequest.getWeight());
            product.setColor(productRequest.getColor());
            product.setMaterial(productRequest.getMaterial());
            product.setDescription(productRequest.getDescription());
            product.setImagePath(productRequest.getImagePath());
            product.setImagePathSide(productRequest.getImagePathSide());
            product.setImagePathBack(productRequest.getImagePathBack());
            product.setVideoPath(productRequest.getVideoPath());
            
            System.out.println("Création du produit dans la base de données:");
            System.out.println("  - Nom: " + product.getName());
            System.out.println("  - Prix: " + product.getRegularPrice());
            System.out.println("  - Poids: " + product.getWeight());
            System.out.println("  - Couleur: " + product.getColor());
            System.out.println("  - Matériau: " + product.getMaterial());
            
            Product savedProduct = productRepository.save(product);
            productRepository.flush();
            
            System.out.println("Produit sauvegardé avec ID: " + savedProduct.getId());
            
            // Vérifier que le produit a bien été sauvegardé
            if (savedProduct.getId() == null) {
                throw new RuntimeException("Erreur lors de la sauvegarde du produit: ID est null");
            }
            
            // Vérifier que l'utilisateur existe bien dans la base
            Optional<Product> verifyProduct = productRepository.findById(savedProduct.getId());
            if (verifyProduct.isEmpty()) {
                throw new RuntimeException("Erreur: Le produit n'a pas été trouvé après la sauvegarde");
            }
            
            System.out.println("Vérification réussie: Produit trouvé dans la base avec ID: " + verifyProduct.get().getId());
            
            return savedProduct;
            
        } catch (Exception e) {
            System.err.println("Erreur lors de la création du produit: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Erreur lors de la création du produit: " + e.getMessage(), e);
        }
    }
    
    @Transactional(readOnly = true)
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
    
    @Transactional
    public Product updateProduct(Long id, ProductRequest productRequest) {
        Optional<Product> productOptional = productRepository.findById(id);
        
        if (productOptional.isEmpty()) {
            throw new RuntimeException("Produit non trouvé avec l'ID: " + id);
        }
        
        Product product = productOptional.get();
        product.setName(productRequest.getTitle());
        product.setRegularPrice(productRequest.getPrice());
        product.setWeight(productRequest.getWeight());
        product.setColor(productRequest.getColor());
        product.setMaterial(productRequest.getMaterial());
        product.setDescription(productRequest.getDescription());
        if (productRequest.getImagePath() != null) {
            product.setImagePath(productRequest.getImagePath());
        }
        if (productRequest.getVideoPath() != null) {
            product.setVideoPath(productRequest.getVideoPath());
        }
        
        Product saved = productRepository.save(product);
        productRepository.flush();
        
        // Mise à jour forcée via SQL natif pour image_path_side et image_path_back
        String side = productRequest.getImagePathSide();
        String back = productRequest.getImagePathBack();
        if (side != null || back != null) {
            productRepository.updateImages(id, side != null ? side : "", back != null ? back : "");
        }
        
        return productRepository.findById(id).orElse(saved);
    }
    
    @Transactional
    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Produit non trouvé avec l'ID: " + id);
        }
        
        productRepository.deleteById(id);
    }
    
    @Transactional(readOnly = true)
    public List<Product> searchProducts(String searchTerm) {
        return productRepository.findByNameContainingIgnoreCase(searchTerm);
    }

    @Transactional
    public Product updateProductImages(Long id, String imagePathSide, String imagePathBack) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'ID: " + id));
        String side = imagePathSide != null && !imagePathSide.isEmpty() ? imagePathSide : (product.getImagePathSide() != null ? product.getImagePathSide() : "");
        String back = imagePathBack != null && !imagePathBack.isEmpty() ? imagePathBack : (product.getImagePathBack() != null ? product.getImagePathBack() : "");
        productRepository.updateImages(id, side, back);
        return productRepository.findById(id).orElse(product);
    }
}


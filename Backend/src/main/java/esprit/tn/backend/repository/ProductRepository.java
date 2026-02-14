package esprit.tn.backend.repository;

import esprit.tn.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByNameContainingIgnoreCase(String name);
    
    List<Product> findByColor(String color);
    
    List<Product> findByMaterial(String material);
    
    Optional<Product> findByName(String name);
}



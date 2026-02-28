package esprit.tn.backend.repository;

import esprit.tn.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByNameContainingIgnoreCase(String name);
    
    List<Product> findByColor(String color);
    
    List<Product> findByMaterial(String material);
    
    Optional<Product> findByName(String name);

    @Modifying(clearAutomatically = true)
    @Query(value = "UPDATE products SET image_path_side = :side, image_path_back = :back, updated_at = CURRENT_TIMESTAMP WHERE id = :id", nativeQuery = true)
    void updateImages(@Param("id") Long id, @Param("side") String imagePathSide, @Param("back") String imagePathBack);
}





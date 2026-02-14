// API Base URL
const API_BASE_URL = 'http://localhost:8081/api';

// Fonction pour ajouter un produit aux favoris
async function addToFavorites(productId) {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        alert('Veuillez vous connecter pour ajouter des produits aux favoris');
        window.location.href = 'register.html';
        return false;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: parseInt(userId),
                productId: parseInt(productId)
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            return true;
        } else {
            console.error('Erreur:', data.error);
            return false;
        }
    } catch (error) {
        console.error('Erreur lors de l\'ajout aux favoris:', error);
        return false;
    }
}

// Fonction pour retirer un produit des favoris
async function removeFromFavorites(productId) {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        return false;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites/remove`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: parseInt(userId),
                productId: parseInt(productId)
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            return true;
        } else {
            console.error('Erreur:', data.error);
            return false;
        }
    } catch (error) {
        console.error('Erreur lors de la suppression des favoris:', error);
        return false;
    }
}

// Fonction pour vérifier si un produit est dans les favoris
async function isFavorite(productId) {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        return false;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites/check?userId=${userId}&productId=${productId}`);
        const data = await response.json();
        
        if (response.ok && data.success) {
            return data.isFavorite;
        }
        return false;
    } catch (error) {
        console.error('Erreur lors de la vérification:', error);
        return false;
    }
}

// Fonction pour obtenir tous les favoris d'un utilisateur
async function getUserFavorites() {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        return [];
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites/user/${userId}`);
        const data = await response.json();
        
        if (response.ok && data.success) {
            return data.favorites;
        }
        return [];
    } catch (error) {
        console.error('Erreur lors de la récupération des favoris:', error);
        return [];
    }
}

// Fonction pour obtenir l'ID d'un produit par son nom depuis l'API
async function getProductIdByName(productName) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/list`);
        const data = await response.json();
        
        if (response.ok && data.success && data.products && data.products.products) {
            const products = data.products.products;
            const product = products.find(p => p.name === productName || p.title === productName);
            return product ? product.id : null;
        }
        return null;
    } catch (error) {
        console.error('Erreur lors de la récupération des produits:', error);
        return null;
    }
}

// Fonction pour initialiser les boutons like sur une page produit
async function initializeLikeButtons() {
    // Trouver tous les boutons wishlist existants
    const wishlistButtons = document.querySelectorAll('.add-wishlist');
    
    wishlistButtons.forEach(async (button) => {
        const productHandle = button.getAttribute('data-product_handle');
        // Essayer de trouver l'ID du produit depuis les données
        const productCard = button.closest('.card-wrapper');
        let productId = null;
        
        if (productCard) {
            // Chercher un input hidden avec product-id
            const productIdInput = productCard.querySelector('input[name="product-id"]');
            if (productIdInput) {
                productId = productIdInput.value;
            } else {
                // Essayer de trouver le nom du produit depuis le titre
                const productTitle = productCard.querySelector('.card__heading a, h3 a');
                if (productTitle) {
                    const productName = productTitle.textContent.trim();
                    productId = await getProductIdByName(productName);
                }
            }
        }
        
        if (productId) {
            // Vérifier si le produit est déjà dans les favoris
            const userId = localStorage.getItem('userId');
            if (userId) {
                const isFav = await isFavorite(parseInt(productId));
                if (isFav) {
                    button.classList.add('active');
                    button.style.color = '#ff0000';
                }
            }
            
            // Ajouter l'événement click
            button.addEventListener('click', async (e) => {
                e.preventDefault();
                
                const userId = localStorage.getItem('userId');
                if (!userId) {
                    alert('Veuillez vous connecter pour ajouter des produits aux favoris');
                    window.location.href = 'register.html';
                    return;
                }
                
                const isCurrentlyFavorite = button.classList.contains('active');
                
                if (isCurrentlyFavorite) {
                    // Retirer des favoris
                    const success = await removeFromFavorites(parseInt(productId));
                    if (success) {
                        button.classList.remove('active');
                        button.style.color = '';
                        alert('Produit retiré des favoris');
                    }
                } else {
                    // Ajouter aux favoris
                    const success = await addToFavorites(parseInt(productId));
                    if (success) {
                        button.classList.add('active');
                        button.style.color = '#ff0000';
                        alert('Produit ajouté aux favoris !');
                    }
                }
            });
        }
    });
}


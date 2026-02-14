// API Base URL
const API_BASE_URL = 'http://localhost:8081/api';

// Fonction pour gérer le login
async function handleLogin(email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            // Stocker les informations utilisateur dans localStorage
            localStorage.setItem('userId', data.userId);
            localStorage.setItem('userEmail', data.email);
            localStorage.setItem('userFirstName', data.firstName || '');
            localStorage.setItem('userLastName', data.lastName || '');
            localStorage.setItem('isAdmin', data.isAdmin ? 'true' : 'false');
            localStorage.setItem('isAuthenticated', 'true');
            
            return {
                success: true,
                data: data
            };
        } else {
            return {
                success: false,
                error: data.error || 'Erreur lors de la connexion'
            };
        }
    } catch (error) {
        console.error('Erreur lors de la connexion:', error);
        return {
            success: false,
            error: 'Erreur de connexion au serveur. Vérifiez que le backend est démarré.'
        };
    }
}

// Fonction pour initialiser les formulaires de login
function initializeLoginForms() {
    // Trouver tous les formulaires de login
    const loginForms = document.querySelectorAll('#customer_login');
    
    loginForms.forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('#CustomerEmail');
            const passwordInput = form.querySelector('#CustomerPassword');
            const submitButton = form.querySelector('button[type="submit"], button.button--primary');
            const messageDiv = form.querySelector('.login-message') || createMessageDiv(form);
            
            if (!emailInput || !passwordInput) {
                return;
            }
            
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            
            // Validation
            if (!email || !password) {
                showMessage(messageDiv, 'Veuillez remplir tous les champs', 'error');
                return;
            }
            
            // Désactiver le bouton pendant la requête
            if (submitButton) {
                submitButton.disabled = true;
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Connexion...';
                
                try {
                    const result = await handleLogin(email, password);
                    
                    if (result.success) {
                        showMessage(messageDiv, 'Connexion réussie ! Redirection...', 'success');
                        
                        // Fermer le modal si présent
                        const modal = form.closest('.details-modal');
                        if (modal) {
                            modal.style.display = 'none';
                            modal.classList.remove('login-modal-active');
                        }
                        
                        // Rediriger vers account.html après 1 seconde
                        setTimeout(() => {
                            window.location.href = 'account.html';
                        }, 1000);
                    } else {
                        showMessage(messageDiv, result.error, 'error');
                        submitButton.disabled = false;
                        submitButton.textContent = originalText;
                    }
                } catch (error) {
                    showMessage(messageDiv, 'Une erreur est survenue', 'error');
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                }
            }
        });
    });
}

// Fonction pour créer un div de message
function createMessageDiv(form) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'login-message';
    messageDiv.style.cssText = 'margin-top: 15px; padding: 10px; border-radius: 5px; display: none;';
    form.appendChild(messageDiv);
    return messageDiv;
}

// Fonction pour afficher un message
function showMessage(messageDiv, text, type) {
    messageDiv.textContent = text;
    messageDiv.style.display = 'block';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#e8f5e9';
        messageDiv.style.color = '#2e7d32';
    } else {
        messageDiv.style.backgroundColor = '#ffebee';
        messageDiv.style.color = '#c62828';
    }
}

// Initialiser au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginForms();
});


// Auth Pages JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle for login
    const togglePassword = document.getElementById('togglePassword');
    const loginPassword = document.getElementById('loginPassword');
    const toggleIcon = document.getElementById('toggleIcon');

    if (togglePassword && loginPassword && toggleIcon) {
        togglePassword.addEventListener('click', function() {
            const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            loginPassword.setAttribute('type', type);
            
            if (type === 'text') {
                toggleIcon.classList.remove('bi-eye');
                toggleIcon.classList.add('bi-eye-slash');
            } else {
                toggleIcon.classList.remove('bi-eye-slash');
                toggleIcon.classList.add('bi-eye');
            }
        });
    }

    // Password visibility toggle for signup
    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    const signupPassword = document.getElementById('signupPassword');
    const toggleSignupIcon = document.getElementById('toggleSignupIcon');

    if (toggleSignupPassword && signupPassword && toggleSignupIcon) {
        toggleSignupPassword.addEventListener('click', function() {
            const type = signupPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            signupPassword.setAttribute('type', type);
            
            if (type === 'text') {
                toggleSignupIcon.classList.remove('bi-eye');
                toggleSignupIcon.classList.add('bi-eye-slash');
            } else {
                toggleSignupIcon.classList.remove('bi-eye-slash');
                toggleSignupIcon.classList.add('bi-eye');
            }
        });
    }

    // Password strength indicator
    const passwordInput = document.getElementById('signupPassword');
    const strengthText = document.getElementById('strengthText');
    const progressBar = document.querySelector('.password-strength .progress-bar');
    const strengthContainer = document.querySelector('.password-strength');

    if (passwordInput && strengthText && progressBar && strengthContainer) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            
            // Remove all strength classes
            strengthContainer.classList.remove('password-weak', 'password-medium', 'password-strong', 'password-very-strong');
            
            // Add appropriate class and update text
            switch (strength.level) {
                case 1:
                    strengthContainer.classList.add('password-weak');
                    strengthText.textContent = 'Weak';
                    strengthText.className = 'text-danger';
                    break;
                case 2:
                    strengthContainer.classList.add('password-medium');
                    strengthText.textContent = 'Fair';
                    strengthText.className = 'text-warning';
                    break;
                case 3:
                    strengthContainer.classList.add('password-strong');
                    strengthText.textContent = 'Good';
                    strengthText.className = 'text-info';
                    break;
                case 4:
                    strengthContainer.classList.add('password-very-strong');
                    strengthText.textContent = 'Strong';
                    strengthText.className = 'text-success';
                    break;
                default:
                    strengthText.textContent = 'Weak';
                    strengthText.className = 'text-muted';
            }
        });
    }

    // Password confirmation matching
    const confirmPassword = document.getElementById('signupConfirmPassword');
    const passwordMatch = document.getElementById('passwordMatch');

    if (confirmPassword && passwordMatch && passwordInput) {
        function checkPasswordMatch() {
            const password = passwordInput.value;
            const confirm = confirmPassword.value;
            const xIcon = passwordMatch.querySelector('.bi-x-circle');
            const checkIcon = passwordMatch.querySelector('.bi-check-circle');

            if (confirm === '') {
                xIcon.style.display = 'none';
                checkIcon.style.display = 'none';
            } else if (password === confirm) {
                xIcon.style.display = 'none';
                checkIcon.style.display = 'inline';
            } else {
                xIcon.style.display = 'inline';
                checkIcon.style.display = 'none';
            }
        }

        confirmPassword.addEventListener('input', checkPasswordMatch);
        passwordInput.addEventListener('input', checkPasswordMatch);
    }

    // Form validation and submission
    const loginForm = document.querySelector('.auth-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add loading state to button
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Signing in...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                // Reset button
                submitBtn.disabled = false;
                
                // Show success message (in a real app, handle actual authentication)
                showNotification('Login successful! Redirecting...', 'success');
                
                // Redirect based on user role
                const email = document.getElementById('loginEmail').value;
                setTimeout(() => {
                    if (email === 'admin@example.com') {
                        window.location.href = 'admin-dashboard.html';
                    } else {
                        window.location.href = 'user-dashboard.html';
                    }
                }, 1500);
            }, 2000);
        });
    }

    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please enter a valid email address');
            } else {
                this.classList.remove('is-invalid');
                hideFieldError(this);
            }
        });
    });

    // Add smooth focus animations
    const formInputs = document.querySelectorAll('.auth-form .form-control');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});

// Helper functions
function calculatePasswordStrength(password) {
    let score = 0;
    let level = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) level = 1;
    else if (score <= 3) level = 2;
    else if (score <= 4) level = 3;
    else level = 4;

    return { score, level };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(field, message) {
    let errorDiv = field.parentElement.parentElement.querySelector('.invalid-feedback');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        field.parentElement.parentElement.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function hideFieldError(field) {
    const errorDiv = field.parentElement.parentElement.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

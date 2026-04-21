const init = () => {
    console.log('Chai Sutta Bar Script Initialized');

    // Helper function to show messages
    const showMessage = (elementId, message, type) => {
        const msgDiv = document.getElementById(elementId);
        if (!msgDiv) {
            console.error(`Message element ${elementId} not found`);
            return;
        }
        
        console.log(`Showing message: ${message} (${type})`);
        msgDiv.textContent = message;
        msgDiv.className = `${type}-message`; // info, error, success
        msgDiv.style.display = 'block';
    };

    // Signup logic
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        console.log('Signup form found, attaching listener');
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Signup form submitted');
            
            const name = signupForm.querySelector('#name').value;
            const email = signupForm.querySelector('#email').value;
            const password = signupForm.querySelector('#password').value;

            showMessage('signup-msg', 'Creating account...', 'info');

            setTimeout(() => {
                let users = JSON.parse(localStorage.getItem('csb_users') || '[]');
                const userExists = users.find(u => u.email === email);

                if (userExists) {
                    showMessage('signup-msg', 'User already exists!', 'error');
                } else {
                    users.push({ name, email, password });
                    localStorage.setItem('csb_users', JSON.stringify(users));
                    showMessage('signup-msg', 'Account created successfully! Redirecting...', 'success');
                    setTimeout(() => window.location.href = 'login.html', 2000);
                }
            }, 1000);
        });
    }

    // Login logic
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        console.log('Login form found, attaching listener');
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Login form submitted');

            const email = loginForm.querySelector('#email').value;
            const password = loginForm.querySelector('#password').value;

            showMessage('login-msg', 'Logging in...', 'info');

            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('csb_users') || '[]');
                const user = users.find(u => u.email === email);

                if (!user) {
                    showMessage('login-msg', 'User not found!', 'error');
                } else if (user.password !== password) {
                    showMessage('login-msg', 'Invalid credentials!', 'error');
                } else {
                    showMessage('login-msg', `Welcome back, ${user.name}! Redirecting...`, 'success');
                    setTimeout(() => window.location.href = 'index.html', 2000);
                }
            }, 1000);
        });
    }

    // Smooth Scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Simple scroll animation trigger
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .about-flex').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

document.addEventListener('DOMContentLoaded', () => {
    // ---- ELEMENTOS PRINCIPAIS ----
    const loginContent = document.getElementById('login-content');
    const registerContent = document.getElementById('register-content');
    const resetContent = document.getElementById('reset-content');

    // ---- FORMULÁRIOS ----
    const loginForm = document.querySelector('#login-content .login-form');
    const registerForm = document.querySelector('#register-content .login-form');

    // ---- BOTÕES DE NAVEGAÇÃO ENTRE TELAS ----
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    const showResetBtn = document.getElementById('show-reset');
    const backToLoginBtns = document.querySelectorAll('.back-to-login');

    // ---- ELEMENTOS DA REDEFINIÇÃO DE SENHA ----
    const resetStep1 = document.getElementById('reset-step-1');
    const resetStep2 = document.getElementById('reset-step-2');
    const resetStep3 = document.getElementById('reset-step-3');
    const btnSendCode = document.getElementById('btn-send-code');
    const btnVerifyCode = document.getElementById('btn-verify-code');
    const btnChangePass = document.getElementById('btn-change-pass');

    function toggleAuth(currentForm, nextForm) {
        currentForm.classList.add('fade-out');
        setTimeout(() => {
            currentForm.classList.add('hidden');
            currentForm.classList.remove('fade-out');
            nextForm.classList.remove('hidden');
            nextForm.classList.add('fade-in');
            setTimeout(() => {
                nextForm.classList.remove('fade-in');
            }, 300);
        }, 300);
    }

    function displayMessage(form, message, isError = true) {
        let messageDiv = form.querySelector('.message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.className = 'message';
            form.insertAdjacentElement('beforeend', messageDiv);
        }
        messageDiv.textContent = message;
        messageDiv.style.color = isError ? 'red' : 'green';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.marginTop = '10px';
    }

    // ---- LÓGICA DE LOGIN COM JWT ----
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            displayMessage(loginForm, '', false); // Clear previous messages
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                if (response.ok) {
                    const data = await response.json();
                    localStorage.setItem('jwt_token', data.token);

                    window.location.href = '/index';
                } else {
                    displayMessage(loginForm, 'E-mail ou senha inválidos.');
                }
            } catch (error) {
                console.error('Erro ao tentar fazer login:', error);
                displayMessage(loginForm, 'Ocorreu um erro. Tente novamente.');
            }
        });
    }

    // ---- LÓGICA DE REGISTRO COM JWT ----
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            displayMessage(registerForm, '', false); // Clear previous messages
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;

            if (password !== confirmPassword) {
                displayMessage(registerForm, 'As senhas não coincidem.');
                return;
            }

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: name, email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    displayMessage(registerForm, 'Registro bem-sucedido! Faça o login.', false);
                    setTimeout(() => {
                        toggleAuth(registerContent, loginContent);
                        displayMessage(registerForm, '', false);
                    }, 2000);
                } else {
                    displayMessage(registerForm, data.message || 'Erro no registro.');
                }
            } catch (error) {
                console.error('Erro ao tentar registrar:', error);
                displayMessage(registerForm, 'Ocorreu um erro. Tente novamente.');
            }
        });
    }

    // ---- EVENTOS DE NAVEGAÇÃO PRINCIPAL ----
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleAuth(loginContent, registerContent);
        });
    }
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleAuth(registerContent, loginContent);
        });
    }
    if (showResetBtn) {
        showResetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            resetStep1.classList.remove('hidden');
            resetStep2.classList.add('hidden');
            resetStep3.classList.add('hidden');
            toggleAuth(loginContent, resetContent);
        });
    }
    backToLoginBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!resetContent.classList.contains('hidden')) {
                toggleAuth(resetContent, loginContent);
            }
        });
    });


});

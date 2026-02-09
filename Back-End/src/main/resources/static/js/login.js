// ==================================================================
// 1. FUNÇÃO GLOBAL (Fora do DOMContentLoaded)
// Necessária para o onclick="togglePassword(...)" no HTML funcionar
// ==================================================================
function togglePassword(inputId, iconElement) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        iconElement.classList.remove('fa-eye');
        iconElement.classList.add('fa-eye-slash');
    } else {
        input.type = "password";
        iconElement.classList.remove('fa-eye-slash');
        iconElement.classList.add('fa-eye');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // ==================================================================
    // 2. SELEÇÃO DE ELEMENTOS
    // ==================================================================

    // Containers
    const loginContent = document.getElementById('login-content');
    const registerContent = document.getElementById('register-content');
    const resetContent = document.getElementById('reset-content');

    // Forms
    const loginForm = document.querySelector('#login-content .login-form');
    const registerForm = document.querySelector('#register-content .login-form');

    // Inputs Registro
    const regNameInput = document.getElementById('reg-name');
    const regEmailInput = document.getElementById('reg-email');
    const regPasswordInput = document.getElementById('reg-password');
    const regConfirmPasswordInput = document.getElementById('reg-confirm-password');

    // Botões Navegação
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    const showResetBtn = document.getElementById('show-reset');
    const backToLoginBtns = document.querySelectorAll('.back-to-login');

    // Elementos do Reset (Passos)
    const resetStep1 = document.getElementById('reset-step-1');
    const resetStep2 = document.getElementById('reset-step-2');
    const resetStep3 = document.getElementById('reset-step-3');

    // Inputs do Reset
    const resetEmailInput = document.getElementById('reset-email');
    const resetCodeInput = document.getElementById('reset-code');
    const resetNewPassInput = document.getElementById('reset-new-pass');
    const resetConfirmPassInput = document.getElementById('reset-confirm-pass');

    // Botões de Ação do Reset
    const btnSendCode = document.getElementById('btn-send-code');
    const btnVerifyCode = document.getElementById('btn-verify-code');
    const btnChangePass = document.getElementById('btn-change-pass');

    // ==================================================================
    // 3. FUNÇÕES UTILITÁRIAS
    // ==================================================================

    function toggleAuth(currentForm, nextForm) {
        if (!currentForm || !nextForm) return;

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

    function displayMessage(formElement, message, isError = true) {
        if (!formElement) return;

        // Limpa mensagens anteriores
        const oldMsg = formElement.querySelector('.message-box');
        if (oldMsg) oldMsg.remove();

        if (message === '') return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-box';
        messageDiv.textContent = message;
        messageDiv.style.color = isError ? '#ff3333' : '#28a745'; // Vermelho ou Verde
        messageDiv.style.textAlign = 'center';
        messageDiv.style.marginTop = '10px';
        messageDiv.style.fontWeight = '600';

        // Tenta inserir antes do botão de submit
        const btn = formElement.querySelector('button');
        if (btn) {
            btn.insertAdjacentElement('beforebegin', messageDiv);
        } else {
            formElement.appendChild(messageDiv);
        }
    }

    // ==================================================================
    // 4. LÓGICA DE NAVEGAÇÃO (PRIORIDADE ALTA)
    // ==================================================================

    // Botão "Não possui uma conta?"
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            displayMessage(loginForm, '', false);
            toggleAuth(loginContent, registerContent);
        });
    }

    // Botão "Já possui uma conta?"
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            displayMessage(registerForm, '', false);
            toggleAuth(registerContent, loginContent);
        });
    }

    // Botão "Redefinir Senha"
    if (showResetBtn) {
        showResetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            displayMessage(loginForm, '', false);

            // Reseta visualização para o Passo 1
            resetStep1.classList.remove('hidden');
            resetStep2.classList.add('hidden');
            resetStep3.classList.add('hidden');

            // Limpa campos
            if(resetEmailInput) resetEmailInput.value = '';
            if(resetCodeInput) resetCodeInput.value = '';

            // Limpa mensagens
            const formS1 = resetStep1.querySelector('form');
            if(formS1) displayMessage(formS1, '', false);

            toggleAuth(loginContent, resetContent);
        });
    }

    // Botões "Voltar para o Login"
    backToLoginBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!resetContent.classList.contains('hidden')) {
                toggleAuth(resetContent, loginContent);
            }
        });
    });

    // ==================================================================
    // 5. LÓGICA DE LOGIN
    // ==================================================================
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            displayMessage(loginForm, '', false);

            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                if (response.ok) {
                    window.location.href = '/index';
                } else {
                    const data = await response.json();
                    displayMessage(loginForm, data.message || 'Credenciais inválidas.');
                }
            } catch (error) {
                console.error(error);
                displayMessage(loginForm, 'Erro de conexão.');
            }
        });
    }

    // ==================================================================
    // 6. LÓGICA DE REGISTRO
    // ==================================================================
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            displayMessage(registerForm, '', false);

            const name = regNameInput.value;
            const email = regEmailInput.value;
            const password = regPasswordInput.value;
            const confirmPass = regConfirmPasswordInput.value;

            // Validações
            if (password.length < 6) {
                displayMessage(registerForm, 'Senha mínima de 6 dígitos.');
                return;
            }
            if (password !== confirmPass) {
                displayMessage(registerForm, 'Senhas não conferem.');
                return;
            }

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: name, email, password })
                });

                if (response.ok) {
                    displayMessage(registerForm, 'Cadastrado com sucesso!', false);
                    setTimeout(() => {
                        toggleAuth(registerContent, loginContent);
                        registerForm.reset();
                        displayMessage(registerForm, '', false);
                    }, 2000);
                } else {
                    const data = await response.json();
                    displayMessage(registerForm, data.message || 'Erro no registro.');
                }
            } catch (error) {
                console.error(error);
                displayMessage(registerForm, 'Erro de conexão.');
            }
        });
    }

    // ==================================================================
    // 7. LÓGICA DE RECUPERAÇÃO DE SENHA (3 ETAPAS)
    // ==================================================================

    // --- PASSO 1: Enviar E-mail (Mapeia para RecoveryEmailDTO) ---
    if (btnSendCode) {
        btnSendCode.addEventListener('click', async () => {
            const form = resetStep1.querySelector('form');
            displayMessage(form, '', false);

            const email = resetEmailInput.value.trim();
            if (!email) {
                displayMessage(form, 'Digite seu e-mail.', true);
                return;
            }


            const params = new URLSearchParams();
            params.append('email', email);

            try {
                btnSendCode.textContent = "Enviando...";
                btnSendCode.disabled = true;

                const response = await fetch('/password-recovery/request', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: params
                });

                btnSendCode.textContent = "Enviar Código";
                btnSendCode.disabled = false;

                if (response.ok) {
                    const data = await response.json();
                    displayMessage(form, data.message, false);
                    setTimeout(() => {
                        toggleAuth(resetStep1, resetStep2); // Vai para Passo 2
                        displayMessage(form, '', false);
                    }, 1500);
                } else {
                    // Erro do Backend
                    try {
                        const data = await response.json();
                        displayMessage(form, data.message || 'Erro ao enviar.', true);
                    } catch(e) {
                        displayMessage(form, 'Erro no servidor.', true);
                    }
                }
            } catch (error) {
                btnSendCode.disabled = false;
                console.error(error);
                displayMessage(form, 'Erro de conexão.', true);
            }
        });
    }

    // --- PASSO 2: Verificar Código (Local) ---
    if (btnVerifyCode) {
        btnVerifyCode.addEventListener('click', () => {
            const form = resetStep2.querySelector('form');
            displayMessage(form, '', false);

            const code = resetCodeInput.value.trim();

            if (code.length < 6) {
                displayMessage(form, 'Código deve ter 6 dígitos no mínimo.', true);
                return;
            }

            toggleAuth(resetStep2, resetStep3);
        });
    }

    // Redefinir Senha ---
    if (btnChangePass) {
        btnChangePass.addEventListener('click', async () => {
            const form = resetStep3.querySelector('form');
            displayMessage(form, '', false);

            const code = resetCodeInput.value.trim(); // Recupera o code digitado
            const newPassword = resetNewPassInput.value;
            const confirmPass = resetConfirmPassInput.value;

            if (newPassword.length < 6) {
                displayMessage(form, 'Senha muito curta (mín 6).', true);
                return;
            }
            if (newPassword !== confirmPass) {
                displayMessage(form, 'As senhas não coincidem.', true);
                return;
            }

            const params = new URLSearchParams();
            params.append('code', code);
            params.append('newPassword', newPassword); // Campo 'newPassword' do DTO

            try {
                const response = await fetch('/password-recovery/reset', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: params
                });


                if (response.ok) {
                    const data = await response.json();
                    displayMessage(form, data.message, false);
                    setTimeout(() => {
                        toggleAuth(resetContent, loginContent);
                    }, 2000);
                } else {
                    const data = await response.json();
                    displayMessage(form, data.message || 'Erro ao redefinir.', true);
                }

            } catch (error) {
                console.error(error);
                displayMessage(form, 'Erro de conexão.', true);
            }
        });
    }

});
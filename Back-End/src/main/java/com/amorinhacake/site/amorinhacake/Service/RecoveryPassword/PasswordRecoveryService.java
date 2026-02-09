package com.amorinhacake.site.amorinhacake.Service.RecoveryPassword;

import com.amorinhacake.site.amorinhacake.Entity.TokenPassword;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Exception.InvalidRecoveryCodeException;
import com.amorinhacake.site.amorinhacake.Repository.TokenPasswordRepository;
import com.amorinhacake.site.amorinhacake.Repository.User.UserRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class PasswordRecoveryService {
    private final UserRepository userRepository;
    private final TokenPasswordRepository tokenRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void generateTokenRecovery(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("E-mail não encontrado"));

        tokenRepository.deleteByUser(user);
        tokenRepository.flush();

        // Gera o código curto de 6 dígitos
        String shortCode = generateSixDigitCode();

        String longToken = UUID.randomUUID().toString();

        TokenPassword tokenPassword = new TokenPassword();

        tokenPassword.setCode(shortCode);


        tokenPassword.setUser(user);
        tokenPassword.setExpiration(LocalDateTime.now().plusMinutes(15));

        tokenRepository.save(tokenPassword);

        String link = shortCode;
        emailService.toSendEmail(email, link);
    }

    @Transactional
    public void resetPassword(String code, String novaSenha) {
        TokenPassword tokenSenha = tokenRepository.findByCode(code)
                .orElseThrow(() -> new InvalidRecoveryCodeException("Código inválido ou não encontrado. Verifique o e-mail."));

        if (tokenSenha.getExpiration().isBefore(LocalDateTime.now())) {
            throw new InvalidRecoveryCodeException("O código expirou. Solicite um novo.");
        }


        User user = tokenSenha.getUser();
        user.setPassword(passwordEncoder.encode(novaSenha));
        userRepository.save(user);

        tokenRepository.delete(tokenSenha);
    }

    private String generateSixDigitCode() {
       
        int code = 100000 + new java.util.Random().nextInt(900000);
        return String.valueOf(code);


    }
}

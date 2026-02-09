package com.amorinhacake.site.amorinhacake.Service.RecoveryPassword;

import lombok.AllArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class EmailService {

    private final JavaMailSender javaMailSender;

    public void toSendEmail(String recipient, String link){

        String subject = "Recuperação de Senha - Amourinha Cake";
        String body = "Token: " + link;

        SimpleMailMessage mensagem = new SimpleMailMessage();

        mensagem.setTo(recipient);
        mensagem.setSubject(subject);
        mensagem.setText(body);

        mensagem.setFrom("igorlolsos31@gmail.com");

        javaMailSender.send(mensagem);
    }
}

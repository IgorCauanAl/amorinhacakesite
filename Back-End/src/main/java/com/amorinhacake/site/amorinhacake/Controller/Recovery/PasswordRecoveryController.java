package com.amorinhacake.site.amorinhacake.Controller.Recovery;

import com.amorinhacake.site.amorinhacake.DTO.RecoveryRegister.NewPasswordDTO;
import com.amorinhacake.site.amorinhacake.DTO.RecoveryEmailDTO;
import com.amorinhacake.site.amorinhacake.Service.RecoveryPassword.PasswordRecoveryService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@Controller
@RequestMapping("/password-recovery")
@AllArgsConstructor
public class PasswordRecoveryController {

    private final PasswordRecoveryService passwordRecoveryService;

    @PostMapping("/request")
    @ResponseBody
    public ResponseEntity<Map<String, String>> requestRecover(
            @ModelAttribute RecoveryEmailDTO dto
    ) {
        try {
            passwordRecoveryService.generateTokenRecovery(dto.getEmail());
            return ResponseEntity.ok(Map.of("message", "E-mail de recuperação enviado!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/reset")
    @ResponseBody
    public ResponseEntity<Map<String, String>> resetPassword(
            @RequestParam String code,
            @ModelAttribute NewPasswordDTO dto
    ) {
        try {
            passwordRecoveryService.resetPassword(code, dto.getNewPassword());
            return ResponseEntity.ok(Map.of("message", "Senha redefinida com sucesso!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}

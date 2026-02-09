package com.amorinhacake.site.amorinhacake.DTO.Register;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterDTO {

    @NotEmpty(message = "O nome de usuário não pode estar vazio.")
    private String username;

    @NotEmpty(message = "O e-mail não pode estar vazio.")
    @Email(message = "Formato de e-mail inválido.")
    private String email;

    @NotEmpty(message = "A senha não pode estar vazia.")
    @Size(min = 6, message = "A senha deve ter no mínimo 6 caracteres.")
    private String password;


}

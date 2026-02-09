package com.amorinhacake.site.amorinhacake.Service.Register;

import com.amorinhacake.site.amorinhacake.DTO.Register.RegisterDTO;
import com.amorinhacake.site.amorinhacake.DTO.RecoveryRegister.ReturnRegisterDTO;
import com.amorinhacake.site.amorinhacake.Entity.Role;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Exception.EmailAlreadyExistException;
import com.amorinhacake.site.amorinhacake.Repository.RoleRepository;
import com.amorinhacake.site.amorinhacake.Repository.User.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.Set;

@Service
@AllArgsConstructor
public class RegisterService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final RoleRepository roleRepository;

    public ReturnRegisterDTO register(RegisterDTO dto) {

        Optional<User> isUser = userRepository.findByEmail(dto.getEmail());

        if (isUser.isPresent()) {
            throw new EmailAlreadyExistException("Email informado já está cadastrado");
        }

        User user = new User();
        user.setName(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        Role roleUser = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() -> new  RuntimeException("Role user não encontrada"));

        user.setRole(Set.of(roleUser));

        userRepository.save(user);

        ReturnRegisterDTO responseDto = new ReturnRegisterDTO();
        responseDto.setName(user.getName());
        responseDto.setEmail(user.getEmail());

        return responseDto;
    }
}

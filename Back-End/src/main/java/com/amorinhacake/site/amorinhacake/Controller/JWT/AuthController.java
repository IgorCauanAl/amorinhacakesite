package com.amorinhacake.site.amorinhacake.Controller.JWT;

import com.amorinhacake.site.amorinhacake.DTO.JWT.LoginRequestDTO;
import com.amorinhacake.site.amorinhacake.DTO.RecoveryRegister.ReturnRegisterDTO;
import com.amorinhacake.site.amorinhacake.DTO.Register.RegisterDTO;
import com.amorinhacake.site.amorinhacake.Service.JWT.JwtService;
import com.amorinhacake.site.amorinhacake.Service.Register.RegisterService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RegisterService registerService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO request, HttpServletResponse response) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        if (authentication.isAuthenticated()) {
            String token = jwtService.generateToken(request.getEmail());

            //Cookie usando Http Only para o JWT
            Cookie cookie = new Cookie("jwt_token", token);
            cookie.setHttpOnly(true);
            cookie.setSecure(true);
            cookie.setPath("/");
            cookie.setMaxAge(60 * 60 * 24); // 1 dia

            response.addCookie(cookie);

            return ResponseEntity.ok(Map.of("message", "Login bem-sucedido!"));
        } else {
            return ResponseEntity.status(401).build();
        }
    }

    @PostMapping("/register")
    public ResponseEntity<ReturnRegisterDTO> register(@Valid @RequestBody RegisterDTO request) {

        ReturnRegisterDTO registeredUser = registerService.register(request);
        return ResponseEntity.status(201).body(registeredUser);
    }

}

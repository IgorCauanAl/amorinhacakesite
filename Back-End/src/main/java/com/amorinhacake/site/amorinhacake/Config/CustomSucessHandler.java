package com.amorinhacake.site.amorinhacake.Config;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Set;

@Component
//Configuração para se a autenticação for um sucesso, redireciona para a página principal
public class CustomSucessHandler implements AuthenticationSuccessHandler {


    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
            throws IOException, ServletException {
        Set<String> roles = AuthorityUtils.authorityListToSet(authentication.getAuthorities());

        if(roles.contains("ROLE_ADMIN")){
            response.sendRedirect("/index");
        }else if (roles.contains("ROLE_USER")){
            response.sendRedirect("/index"); //CORRIGIR AS ROTAS
        }else{
            response.sendRedirect("/login?erro=sem_permissao");
        }
    }
}
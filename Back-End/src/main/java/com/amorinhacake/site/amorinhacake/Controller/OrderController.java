
package com.amorinhacake.site.amorinhacake.Controller;

import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Service.Order.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/create")
    public ResponseEntity<?> createOrder(@AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).body("Usuário não autenticado");
        }
        try {
            orderService.createOrderFromCart(user.getId());
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erro ao criar pedido: " + e.getMessage());
        }
    }
}

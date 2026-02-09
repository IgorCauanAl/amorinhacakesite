package com.amorinhacake.site.amorinhacake.Controller.Cart;

import com.amorinhacake.site.amorinhacake.DTO.CartItemDTO;
import com.amorinhacake.site.amorinhacake.Entity.Cart;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Service.CartService.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Controller
public class CartController {

    @Autowired
    private CartService cartService;

    // --- ADICIONAR AO CARRINHO ---
    @PostMapping("/api/cart/add/{cakeId}")
    @ResponseBody
    public ResponseEntity<Map<String, String>> addToCart(
            @PathVariable Long cakeId,
            @RequestParam(value = "quantidade", defaultValue = "1") Integer quantity,
            @AuthenticationPrincipal User user
    ) {
        if (user == null) {
            // Retorna 401 para o JS saber que precisa pedir login
            return ResponseEntity.status(401).body(Map.of("message", "Faça login para adicionar ao carrinho!"));
        }

        try {
            cartService.addProductToCart(user.getId(), cakeId, quantity);
            return ResponseEntity.ok(Map.of("message", "Delícia adicionada ao carrinho! 🍰"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Erro: " + e.getMessage()));
        }
    }

    // --- LISTAR ITENS DO CARRINHO (Para o Dropdown) ---
    @GetMapping("/api/cart/items")
    @ResponseBody
    public ResponseEntity<List<CartItemDTO>> getCartItems(@AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).build();
        }

        Cart cart = cartService.getCartByUserId(user.getId());

        if (cart == null || cart.getItems().isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        List<CartItemDTO> itensDto = cart.getItems().stream().map(item -> new CartItemDTO(
                item.getId(),
                item.getCake().getName(),
                item.getCake().getPrice(),
                item.getQuantity(),
                item.getCake().getPhotoPath()
        )).collect(Collectors.toList());

        return ResponseEntity.ok(itensDto);
    }

    // --- REMOVER ITEM ESPECÍFICO ---
    @PostMapping("/api/cart/remove/{itemId}")
    @ResponseBody
    public ResponseEntity<Map<String, String>> removeFromCart(
            @PathVariable Long itemId,
            @AuthenticationPrincipal User user
    ) {
        if (user == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Usuário não autenticado"));
        }

        try {

            cartService.removeItemFromCart(user.getId(), itemId);

            return ResponseEntity.ok(Map.of("message", "Item removido com sucesso."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Erro ao remover: " + e.getMessage()));
        }
    }
    
    // --- LIMPAR CARRINHO ---
    @PostMapping("/api/cart/clear")
    @ResponseBody
    public ResponseEntity<Map<String, String>> clearCart(@AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Usuário não autenticado"));
        }
        try {
            cartService.clearCart(user.getId());
            return ResponseEntity.ok(Map.of("message", "Carrinho esvaziado com sucesso."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Erro ao esvaziar o carrinho: " + e.getMessage()));
        }
    }

    // --- PÁGINA DE CHECKOUT ---
    @GetMapping("/checkout")
    public String checkoutPage(Model model, @AuthenticationPrincipal User user) {
        if (user == null) {
            return "redirect:/html/login.html"; // Redireciona para login se não estiver logado
        }

        Cart cart = cartService.getCartByUserId(user.getId());

        if (cart != null) {
            model.addAttribute("cartItems", cart.getItems());
            model.addAttribute("total", cart.getTotal());
        } else {
            // Trata caso o carrinho esteja vazio/nulo
            model.addAttribute("total", 0.0);
        }

        return "checkout";
    }
}
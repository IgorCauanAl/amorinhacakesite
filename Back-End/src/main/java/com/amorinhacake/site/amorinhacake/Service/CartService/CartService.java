package com.amorinhacake.site.amorinhacake.Service.CartService;

import com.amorinhacake.site.amorinhacake.Entity.Cart;
import com.amorinhacake.site.amorinhacake.Entity.CartItem;
import com.amorinhacake.site.amorinhacake.Entity.Cake;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Repository.Cart.CartRepository;
import com.amorinhacake.site.amorinhacake.Repository.Cake.CakeRepository;
import com.amorinhacake.site.amorinhacake.Repository.User.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CakeRepository cakeRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public void addProductToCart(Long userId, Long cakeId, Integer quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        Cake cake = cakeRepository.findById(cakeId)
                .orElseThrow(() -> new RuntimeException("Bolo não encontrado"));

        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    return newCart;
                });

        CartItem existingItem = cart.getItems().stream()
                .filter(item -> item.getCake().getId().equals(cakeId))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCake(cake);
            newItem.setQuantity(quantity);
            newItem.setCart(cart);
            cart.getItems().add(newItem);
        }

        updateCartTotal(cart);
        cartRepository.save(cart);
    }

    @Transactional
    public Cart getCartByUserId(Long userId) {
        return cartRepository.findByUserId(userId).orElse(null);
    }

    private void updateCartTotal(Cart cart) {
        BigDecimal total = cart.getItems().stream()
                .map(item -> item.getCake().getPrice().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        cart.setTotal(total);
    }

    @Transactional
    public void removeItemFromCart(Long userId, Long cartItemId) {
        cartRepository.findByUserId(userId).ifPresent(cart -> {

            boolean removed = cart.getItems().removeIf(item -> item.getId().equals(cartItemId));

            if (removed) {
                updateCartTotal(cart);
                cartRepository.save(cart);
            }
        });
    }
    
    @Transactional
    public void clearCart(Long userId) {
        cartRepository.findByUserId(userId).ifPresent(cart -> {
            cart.getItems().clear();
            updateCartTotal(cart);
            cartRepository.save(cart);
        });
    }
}

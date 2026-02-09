
package com.amorinhacake.site.amorinhacake.Service.Order;

import com.amorinhacake.site.amorinhacake.Entity.*;
import com.amorinhacake.site.amorinhacake.Repository.Cart.CartRepository;
import com.amorinhacake.site.amorinhacake.Repository.Order.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Transactional
    public Order createOrderFromCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Carrinho não encontrado"));

        Order order = new Order();
        order.setUser(cart.getUser());
        order.setTotal(cart.getTotal());

        List<OrderItem> orderItems = cart.getItems().stream()
                .map(cartItem -> {
                    OrderItem orderItem = new OrderItem();
                    orderItem.setOrder(order);
                    orderItem.setCake(cartItem.getCake());
                    orderItem.setQuantity(cartItem.getQuantity());
                    return orderItem;
                }).collect(Collectors.toList());

        order.setItems(orderItems);
        
        cartRepository.delete(cart);

        return orderRepository.save(order);
    }

    @Transactional(readOnly = true)
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }
}

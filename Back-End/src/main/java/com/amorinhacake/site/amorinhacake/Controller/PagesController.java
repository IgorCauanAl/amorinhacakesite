package com.amorinhacake.site.amorinhacake.Controller;

import com.amorinhacake.site.amorinhacake.DTO.Adm.CakeDTO;
import com.amorinhacake.site.amorinhacake.Entity.Cake;
import com.amorinhacake.site.amorinhacake.Entity.Order;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Repository.Cake.CakeRepository;
import com.amorinhacake.site.amorinhacake.Service.CartService.CartService;
import com.amorinhacake.site.amorinhacake.Service.Catalog.PageableService;
import com.amorinhacake.site.amorinhacake.Service.Order.OrderService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@Controller
public class PagesController {

    private final CakeRepository cakeRepository;
    private final PageableService pageableService;
    private final CartService cartService;
    private final OrderService orderService;

    public PagesController(CakeRepository cakeRepository, PageableService pageableService, CartService cartService, OrderService orderService) {
        this.cakeRepository = cakeRepository;
        this.pageableService = pageableService;
        this.cartService = cartService;
        this.orderService = orderService;
    }

    @GetMapping("/index")
    public String returnPagePrincipal(Model model){
        List<Cake> cakes = cakeRepository.findAllByShowOnMainPageIsTrue();
        model.addAttribute("cakes", cakes);
        List<Cake> anniversaryCakes = cakeRepository.findAllByShowOnAnniversaryIsTrue();
        model.addAttribute("anniversaryCakes", anniversaryCakes);
        List<Cake> miniCakes = cakeRepository.findAllByShowOnMiniCakesIsTrue();
        model.addAttribute("miniCakes", miniCakes);
        return "index";
    }

    @GetMapping("/admin/add-product-form")
    public String showAddProductForm(Model model) {
        model.addAttribute("cakeDTO", new CakeDTO());
        return "AreaADM";
    }

    @GetMapping("/saleCake")
    public String showSaleCake() {
        return "SaleCake";
    }

    @GetMapping("/category")
    public String showCategoryPage(@RequestParam(name = "type", required = false) String type,
                                   @RequestParam(name = "page", defaultValue = "0") int page,
                                   @RequestParam(name = "sort", defaultValue = "relevance") String sort,
                                   Model model) {

        Sort sorting = Sort.unsorted();

        switch (sort) {
            case "price-asc":
                sorting = Sort.by("price").ascending();
                break;
            case "price-desc":
                sorting = Sort.by("price").descending();
                break;
            case "name-asc":
                sorting = Sort.by("name").ascending();
                break;
            case "name-desc":
                sorting = Sort.by("name").descending();
                break;
            default:
                sorting = Sort.unsorted();
                break;
        }

        Pageable pageable = PageRequest.of(page, 6, sorting);

        Page<Cake> cakesPage;
        String categoryDisplayName;

        if (type != null && !type.isEmpty()) {
            cakesPage = cakeRepository.findByCategoryTypeIgnoreCase(type, pageable);
            categoryDisplayName = toTitleCase(type.replace("-", " "));
        } else {
            cakesPage = cakeRepository.findAll(pageable);
            categoryDisplayName = "Todos os Bolos";
        }

        model.addAttribute("cakes", cakesPage);
        model.addAttribute("categoryName", categoryDisplayName);
        model.addAttribute("categoryType", type);
        model.addAttribute("sort", sort);

        return "category";
    }

    @GetMapping("/end")
    public String showEndPage(@AuthenticationPrincipal User user, Model model) {
        if (user != null) {
            List<Order> orders = orderService.getOrdersByUserId(user.getId());
            if (orders != null && !orders.isEmpty()) {
                Order latestOrder = orders.get(orders.size() - 1);
                model.addAttribute("cartItems", latestOrder.getItems());
                model.addAttribute("total", latestOrder.getTotal());
            }
        }
        return "end";
    }

    private String toTitleCase(String text) {
        if (text == null || text.isEmpty()) {
            return text;
        }

        StringBuilder titleCase = new StringBuilder();
        boolean nextTitleCase = true;

        for (char c : text.toCharArray()) {
            if (Character.isSpaceChar(c)) {
                nextTitleCase = true;
            } else if (nextTitleCase) {
                c = Character.toTitleCase(c);
                nextTitleCase = false;
            } else {
                c = Character.toLowerCase(c);
            }
            titleCase.append(c);
        }

        return titleCase.toString();
    }

}
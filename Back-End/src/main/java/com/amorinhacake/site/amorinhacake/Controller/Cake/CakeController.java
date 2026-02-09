package com.amorinhacake.site.amorinhacake.Controller.Cake;

import com.amorinhacake.site.amorinhacake.DTO.Adm.CakeDTO;
import com.amorinhacake.site.amorinhacake.Repository.Cake.CakeRepository;
import com.amorinhacake.site.amorinhacake.Service.CreateCake.CakeService;
import com.amorinhacake.site.amorinhacake.Entity.Cake;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.io.IOException;
import java.util.List;

@Controller
@AllArgsConstructor
public class CakeController {

    private final CakeService cakeService;
    private final CakeRepository cakeRepository;

    @GetMapping("/admin/newCake")
    public String showAddProductForm(Model model) {
        model.addAttribute("cakeDTO", new CakeDTO());

        return "AreaADM";
    }

    @PostMapping("/admin/add-product")
    public String addProduct(@ModelAttribute CakeDTO cakeDTO, RedirectAttributes redirectAttributes) {
        try {
            cakeService.createProduct(cakeDTO);
            redirectAttributes.addFlashAttribute("successMessage", "Bolo adicionado com sucesso!");
        } catch (IOException e) {
            e.printStackTrace();
            redirectAttributes.addFlashAttribute("errorMessage", "Erro ao salvar a imagem: " + e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            redirectAttributes.addFlashAttribute("errorMessage", "Erro ao adicionar o produto: " + e.getMessage());
        }
        return "redirect:/admin/add-product-form";
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        cakeService.deleteProductById(id);
        return ResponseEntity.ok().build();
    }

    //Passa os detalhes do produto para o salecake.html
    @GetMapping("/product/{id}")
    public String viewProductDetails(@PathVariable("id") Long id, Model model) {

        Cake cake = cakeService.findCakeById(id);


        model.addAttribute("product", cake);

        return "SaleCake";
    }

    @GetMapping("/api/search")
    @ResponseBody
    public ResponseEntity<List<Cake>> searchCakes(@RequestParam(value = "query", required = false) String query) {
        List<Cake> cakes = cakeService.searchCakes(query);
        return ResponseEntity.ok(cakes);
    }

    @PostMapping("/admin/main-page/add/{id}")
    public ResponseEntity<?> addCakeToMainPage(@PathVariable Long id) {
        try {
            cakeService.addCakeToMainPage(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/admin/main-page/remove/{id}")
    public ResponseEntity<Void> removeCakeFromMainPage(@PathVariable Long id) {
        cakeService.removeCakeFromMainPage(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/admin/main-page/cakes")
    public ResponseEntity<List<Cake>> getCakesOnMainPage() {
        return ResponseEntity.ok(cakeRepository.findAllByShowOnMainPageIsTrue());
    }

    @PostMapping("/admin/anniversary-section/add/{id}")
    public ResponseEntity<?> addCakeToAnniversarySection(@PathVariable Long id) {
        try {
            cakeService.addCakeToAnniversarySection(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/admin/anniversary-section/remove/{id}")
    public ResponseEntity<Void> removeCakeFromAnniversarySection(@PathVariable Long id) {
        cakeService.removeCakeFromAnniversarySection(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/admin/anniversary-section/cakes")
    public ResponseEntity<List<Cake>> getCakesOnAnniversarySection() {
        return ResponseEntity.ok(cakeRepository.findAllByShowOnAnniversaryIsTrue());
    }

    @PostMapping("/admin/mini-cakes-section/add/{id}")
    public ResponseEntity<?> addCakeToMiniCakesSection(@PathVariable Long id) {
        try {
            cakeService.addCakeToMiniCakesSection(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/admin/mini-cakes-section/remove/{id}")
    public ResponseEntity<Void> removeCakeFromMiniCakesSection(@PathVariable Long id) {
        cakeService.removeCakeFromMiniCakesSection(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/admin/mini-cakes-section/cakes")
    public ResponseEntity<List<Cake>> getCakesOnMiniCakesSection() {
        return ResponseEntity.ok(cakeRepository.findAllByShowOnMiniCakesIsTrue());
    }
}

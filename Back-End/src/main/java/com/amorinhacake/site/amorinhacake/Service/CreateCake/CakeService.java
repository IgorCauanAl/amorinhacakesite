package com.amorinhacake.site.amorinhacake.Service.CreateCake;

import com.amorinhacake.site.amorinhacake.DTO.Adm.CakeDTO;
import com.amorinhacake.site.amorinhacake.Entity.Cake;
import com.amorinhacake.site.amorinhacake.Entity.Category;
import com.amorinhacake.site.amorinhacake.Repository.Cake.CakeRepository;
import com.amorinhacake.site.amorinhacake.Repository.Category.CategoryRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CakeService {

    private final CakeRepository cakeRepository;
    private final CategoryRepository categoryRepository;

    // Define o diretório de upload das imagens
    private static final String UPLOAD_DIR = "uploads/";

    @Autowired
    public CakeService(CakeRepository cakeRepository, CategoryRepository categoryRepository) {
        this.cakeRepository = cakeRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public void createProduct(CakeDTO cakeDTO) throws IOException {
        Cake cake = new Cake();

        String photoPath = saveImage(cakeDTO.getPhoto());
        cake.setPhotoPath(photoPath);

        // Encontrar ou criar a categoria
        Category category = categoryRepository.findByType(cakeDTO.getCategory())
                .orElseGet(() -> {
                    Category newCategory = new Category();
                    newCategory.setType(cakeDTO.getCategory());
                    return categoryRepository.save(newCategory);
                });
        cake.setCategory(category);

        cake.setName(cakeDTO.getName());
        cake.setPrice(cakeDTO.getPrice());
        cake.setDescription(cakeDTO.getDescription());
        cake.setIngredients(cakeDTO.getIngredients());
        cake.setValidity(cakeDTO.getValidity());
        cake.setAllergens(cakeDTO.getAllergens());
        cake.setWeight(cakeDTO.getWeight());

        cakeRepository.save(cake);
    }

    private String saveImage(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            return null;
        }

        // Garante que o diretório de upload exista
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Gera um nome de arquivo único para evitar conflitos
        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);

        return fileName; // Retorna apenas o nome do arquivo para ser salvo no banco
    }

    public void deleteProductById(Long id) {

        cakeRepository.deleteById(id);
    }

    public List<Cake> searchCakes(String query) {
        if (!StringUtils.hasText(query)) {
            return Collections.emptyList();
        }
        return cakeRepository.findByNameContainingIgnoreCase(query);
    }

    public Cake findCakeById(Long id) {
        return cakeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bolo não encontrado com o ID: " + id));
    }

    @Transactional
    public void addCakeToMainPage(Long cakeId) {
        List<Cake> cakesOnMainPage = cakeRepository.findAllByShowOnMainPageIsTrue();
        if (cakesOnMainPage.size() >= 8) {
            throw new RuntimeException("Já existem 8 bolos na página principal.");
        }
        Cake cake = findCakeById(cakeId);
        cake.setShowOnMainPage(true);
        cakeRepository.save(cake);
    }

    @Transactional
    public void removeCakeFromMainPage(Long cakeId) {
        Cake cake = findCakeById(cakeId);
        cake.setShowOnMainPage(false);
        cakeRepository.save(cake);
    }

    @Transactional
    public void addCakeToAnniversarySection(Long cakeId) {
        List<Cake> cakesOnAnniversarySection = cakeRepository.findAllByShowOnAnniversaryIsTrue();
        if (cakesOnAnniversarySection.size() >= 8) {
            throw new RuntimeException("Já existem 8 bolos na seção de aniversário.");
        }
        Cake cake = findCakeById(cakeId);
        cake.setShowOnAnniversary(true);
        cakeRepository.save(cake);
    }

    @Transactional
    public void removeCakeFromAnniversarySection(Long cakeId) {
        Cake cake = findCakeById(cakeId);
        cake.setShowOnAnniversary(false);
        cakeRepository.save(cake);
    }

    @Transactional
    public void addCakeToMiniCakesSection(Long cakeId) {
        List<Cake> cakesOnMiniCakesSection = cakeRepository.findAllByShowOnMiniCakesIsTrue();
        if (cakesOnMiniCakesSection.size() >= 8) {
            throw new RuntimeException("Já existem 8 bolos na seção de mini bolos.");
        }
        Cake cake = findCakeById(cakeId);
        cake.setShowOnMiniCakes(true);
        cakeRepository.save(cake);
    }

    @Transactional
    public void removeCakeFromMiniCakesSection(Long cakeId) {
        Cake cake = findCakeById(cakeId);
        cake.setShowOnMiniCakes(false);
        cakeRepository.save(cake);
    }
}

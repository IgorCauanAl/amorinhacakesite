package com.amorinhacake.site.amorinhacake.Service.Catalog;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class PageableService {

    private static final int PAGE_SIZE = 6;

    public Pageable createPageable(int pageNumber, String sort) {
        int validPageNumber = Math.max(pageNumber - 1, 0);
        
        Sort sorting = Sort.unsorted();
        if (sort != null && !sort.isEmpty()) {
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
                case "relevance":
                default:
                    // "Recentes" pode ser o padrão, ordenando por ID ou data de criação
                    sorting = Sort.by("id").descending();
                    break;
            }
        } else {
            // Padrão se nenhum critério de ordenação for fornecido
            sorting = Sort.by("id").descending();
        }

        return PageRequest.of(validPageNumber, PAGE_SIZE, sorting);
    }
}

package com.minamo.labordd;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items")
public class InvestigationItemController {

    private final InvestigationItemRepository repository;

    public InvestigationItemController(
            InvestigationItemRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<InvestigationItem> findAll() {
        return repository.findAll();
    }
        @PostMapping
    public InvestigationItem create(
            @RequestBody InvestigationItem item) {
        return repository.save(item);
    }
        @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
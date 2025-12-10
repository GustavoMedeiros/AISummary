package summaryAI.backend.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import summaryAI.backend.dto.SummaryRequest;
import summaryAI.backend.model.Summary;
import summaryAI.backend.service.SummaryService;

import java.util.List;

@RestController
@RequestMapping("/api/summaries")
@RequiredArgsConstructor
public class SummaryController {

    private final SummaryService service;

    @PostMapping
    public Summary createSummary(@RequestBody SummaryRequest request) {
        return service.generateSummary(request);
    }

    @GetMapping
    public List<Summary> getAll() {
        return service.getAll();
    }

    @DeleteMapping("/{id}")
    public void deleteSummary(@PathVariable Long id) {
        service.delete(id);
    }

    @PutMapping("/{id}")
    public Summary updateSummary(
            @PathVariable Long id,
            @RequestBody SummaryRequest request
    ) {
        return service.update(id, request);
    }
}
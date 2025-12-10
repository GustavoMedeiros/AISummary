package summaryAI.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import summaryAI.backend.dto.SummaryRequest;
import summaryAI.backend.exception.OpenAIQuotaException;
import summaryAI.backend.model.Summary;
import summaryAI.backend.repository.SummaryRepository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SummaryService {

    @Value("${openai.api.key}")
    private String apiKey;

    private final SummaryRepository repository;
    private final RestTemplate restTemplate;

    public SummaryService(SummaryRepository repository, RestTemplate restTemplate) {
        this.repository = repository;
        this.restTemplate = restTemplate;
    }

    public Summary generateSummary(SummaryRequest request) {
        try {
            String summary = requestOpenAI(request.getText());

            Summary s = new Summary();
            s.setArticleUrl(request.getUrl());
            s.setOriginalText(request.getText());
            s.setSummarizedText(summary);
            return repository.save(s);

        } catch (HttpClientErrorException.TooManyRequests e) {
            throw new OpenAIQuotaException("Você excedeu o limite da OpenAI. Tente novamente mais tarde.");
        } catch (Exception e) {
            throw new RuntimeException("Erro ao gerar resumo: " + e.getMessage());
        }
    }

    private String requestOpenAI(String text) {

        String url = "https://api.openai.com/v1/responses";

        Map<String, Object> body = new HashMap<>();
        body.put("model", "gpt-4.1-mini");
        body.put("input", "Resuma o texto abaixo de forma clara e objetiva:\n\n" + text);

        HttpHeaders headers = new HttpHeaders();
        headers.add("Authorization", "Bearer " + apiKey);
        headers.add("Content-Type", "application/json");

        try {
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

            Map response = restTemplate.postForObject(url, entity, Map.class);

            List<Map<String, Object>> outputList = (List<Map<String, Object>>) response.get("output");
            Map<String, Object> firstOutput = outputList.get(0);

            return firstOutput.get("content").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "Erro ao comunicar com OpenAI: " + e.getMessage();
        }
    }

    public List<Summary> getAll() {
        return repository.findAll();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public Summary update(Long id, SummaryRequest request) {

    Summary summary = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Resumo não encontrado"));

        summary.setArticleUrl(request.getUrl());
        summary.setOriginalText(request.getText());

        String newSummary = requestOpenAI(request.getText());
        summary.setSummarizedText(newSummary);

        return repository.save(summary);
    }
}
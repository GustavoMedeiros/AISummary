package summaryAI.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import summaryAI.backend.model.Summary;

public interface SummaryRepository extends JpaRepository<Summary, Long> {
    
}
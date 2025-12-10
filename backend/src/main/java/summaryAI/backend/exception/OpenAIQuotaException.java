package summaryAI.backend.exception;

public class OpenAIQuotaException extends RuntimeException {
    public OpenAIQuotaException(String message) {
        super(message);
    }
}
package summaryAI.backend.dto;

public class SummaryRequest {

    private String text;
    private String url;

    public SummaryRequest() {}

    public SummaryRequest(String text, String url) {
        this.text = text;
        this.url = url;
    }

    public String getText() {
        return text;
    }

    public String getUrl() {
        return url;
    }

    public void setText(String text) {
        this.text = text;
    }

    public void setUrl(String url) {
        this.url = url;
    }
}
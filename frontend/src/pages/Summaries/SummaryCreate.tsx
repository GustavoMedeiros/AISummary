import { useState } from "react";
import { createSummary } from "../../api/summariesApi";
import {
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SummaryCreate() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError("");

    try {
      await createSummary(text);
      navigate("/summaries");
    } catch (err: any) {
      console.error("Erro ao criar resumo:", err);
      setError("Erro ao salvar o resumo. Verifique o backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Card sx={{ width: "100%", maxWidth: 900, p: 2 }}>
        <CardContent>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Criar Resumo
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Cole abaixo o texto que deseja resumir.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            label="Texto"
            fullWidth
            multiline
            minRows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 3 },
            }}
          />

          <Button
            variant="contained"
            size="large"
            sx={{ mt: 3, borderRadius: 2, paddingX: 4 }}
            disabled={!text.trim() || loading}
            onClick={handleSubmit}
          >
            {loading ? <CircularProgress size={24} /> : "Criar Summary"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
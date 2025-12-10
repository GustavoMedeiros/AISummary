import React, { useState } from "react";
import "./createSummary.css";
import { TextField, Button, Card, CircularProgress, Typography } from "@mui/material";

export default function CreateSummary() {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!text.trim()) return;

    setLoading(true);

    await fetch("http://localhost:8080/api/summaries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, text }),
    });

    setLoading(false);
    setUrl("");
    setText("");
  }

  return (
    <div className="create-container">
      <Card className="create-card">
        <Typography variant="h4" className="create-title">
          Criar Resumo
        </Typography>

        <TextField
          label="URL do artigo (opcional)"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="input-field"
        />

        <TextField
          label="Texto para resumir"
          fullWidth
          multiline
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="input-field"
        />

        <Button
          className="submit-btn"
          variant="contained"
          size="large"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Gerar Resumo"}
        </Button>
      </Card>
    </div>
  );
}
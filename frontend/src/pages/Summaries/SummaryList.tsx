import { Card, Button, Typography, Box } from "@mui/material";
import { useState } from "react";

interface SummaryItemProps {
  summary: {
    id: number;
    articleUrl?: string | null;
    originalText?: string;
    summarizedText?: string;
  };
  onDelete?: (id: number) => void;
}

export default function SummaryItem({ summary, onDelete }: SummaryItemProps) {
  const [open, setOpen] = useState(false);

  if (!summary) return null;
  if (!summary.summarizedText) return null;

  return (
    <Card
      onClick={() => setOpen(!open)}
      sx={{
        p: 3,
        mb: 2,
        borderRadius: "18px",
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        cursor: "pointer",
        transition: "all 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
        },
      }}
    >
      {/* Título */}
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        {summary.articleUrl
          ? summary.articleUrl
          : `Resumo #${summary.id}`}
      </Typography>

      {/* Preview */}
      <Typography sx={{ opacity: 0.8 }}>
        {summary.summarizedText.substring(0, 160)}...
      </Typography>

      {/* Conteúdo expandido */}
      <Box
        sx={{
          maxHeight: open ? "500px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
          mt: open ? 2 : 0,
        }}
      >
        <Typography sx={{ whiteSpace: "pre-line", mb: 2 }}>
          {summary.summarizedText}
        </Typography>

        {summary.originalText && (
          <Typography
            sx={{
              opacity: 0.6,
              fontSize: "0.85rem",
              whiteSpace: "pre-line",
            }}
          >
            <strong>Texto original:</strong>
            <br />
            {summary.originalText}
          </Typography>
        )}
      </Box>

      {/* Botão deletar */}
      <Button
        color="error"
        variant="outlined"
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(summary.id);
        }}
        sx={{ mt: 2 }}
      >
        Deletar
      </Button>
    </Card>
  );
}
import "../../style/home.css";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Resumo de textos com IA</h1>
      <p className="home-subtitle">
        Gere resumos rápidos, claros e inteligentes a partir de qualquer texto.
        Simples, moderno e poderoso.
      </p>

      <Link to="/summaries/new">
        <Button className="home-btn" variant="contained" size="large">
          Criar Resumo
        </Button>
      </Link>
    </div>
  );
}
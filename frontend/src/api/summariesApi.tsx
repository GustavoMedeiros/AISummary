import axios from "axios";
import type { Summary } from "../types/Summary";

const api = axios.create({
  baseURL: "http://localhost:8080/api/summaries",
});

export const getSummaries = async (): Promise<Summary[]> => {
  const res = await api.get("");
  return res.data;
};

export const createSummary = async (originalText: string, articleUrl?: string): Promise<Summary> => {
  const res = await api.post("", {
    originalText,
    articleUrl: articleUrl || null
  });

  return res.data;
};

export const deleteSummary = async (id: number): Promise<void> => {
  await api.delete(`/${id}`);
};
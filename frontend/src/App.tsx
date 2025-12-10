import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import SummaryList from "./pages/Summaries/SummaryList";
import SummaryCreate from "./pages/Summaries/SummaryCreate";

import { ThemeModeProvider } from "./context/ThemeContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "summaries", element: <SummaryList summary={{
        id: 0,
        articleUrl: undefined,
        originalText: undefined,
        summarizedText: undefined
      }} /> },
      { path: "summaries/new", element: <SummaryCreate /> },
    ],
  },
]);

export default function App() {
  return (
    <ThemeModeProvider>
      <RouterProvider router={router} />
    </ThemeModeProvider>
  );
}
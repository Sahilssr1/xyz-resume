import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ResumeBuilder from "./pages/ResumeBuilder";

const queryClient = new QueryClient();

const rootEl = document.getElementById("root");

createRoot(rootEl).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ResumeBuilder />
    </QueryClientProvider>
  </React.StrictMode>
);

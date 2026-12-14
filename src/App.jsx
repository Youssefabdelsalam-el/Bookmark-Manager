import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import AppRouter from "./Routes/AppRouter";

export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ style: { background: "var(--color-bg-card, #111827)", border: "1px solid var(--color-border-card, #1f2937)", color: "#4ade80" }, classNames: { toast: "bg-bg-card! border-border-card! text-green-400!", title: "text-green-400! font-medium", icon: "text-green-400!" } }} />
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </>
  );
}
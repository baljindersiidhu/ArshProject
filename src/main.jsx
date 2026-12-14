import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import emailjs from "@emailjs/browser";
import App from "./App.jsx";
import { EMAILJS } from "./data.js";
import "./styles.css";

// Initialise EmailJS once, with the same public key the live site used.
emailjs.init({ publicKey: EMAILJS.publicKey });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

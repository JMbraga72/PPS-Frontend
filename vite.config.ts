import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      "wap-fte-dev-frc01.azurewebsites.net",
      "wap-fte-qua-frc01.azurewebsites.net",
      "wap-fte-prd-frc01.azurewebsites.net",
      "wap-bke-dev-frc01.azurewebsites.net",
      "wap-bke-qua-frc01.azurewebsites.net",
      "wap-bke-prd-frc01.azurewebsites.net",
      "devapp.conversational2gthr.com",
      "quaappka.conversational2gthr.com",
      "app.conversational2gthr.com"
    ],
  },
  hmr: {
    overlay: false,
  },
});

// 5173 → Default Vite dev server (local development only).
// 3000 → Common port for local development but not required for Azure.
// 80 or 8080 → Best choice for Azure Web App (production).

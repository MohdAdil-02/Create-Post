import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#14120F",
            color: "#F6F2E9",
            fontSize: "0.875rem",
            borderRadius: "10px",
          },
          success: { iconTheme: { primary: "#D6A419", secondary: "#14120F" } },
          error: { iconTheme: { primary: "#A13D2F", secondary: "#F6F2E9" } },
        }}
      />
    </>
  );
}

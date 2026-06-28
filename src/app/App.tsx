import { RouterProvider } from "react-router";
import { router } from "@/app/routes";
import { ThemeProvider } from "next-themes";
import { CartProvider } from "@/app/context/CartContext";

export default function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
    >
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ThemeProvider>
  );
}
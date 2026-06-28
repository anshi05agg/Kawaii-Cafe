import { createBrowserRouter } from "react-router";
import { Root } from "@/app/components/Root";
import { Home } from "@/app/pages/Home";
import { Menu } from "@/app/pages/Menu";
import { Cart } from "@/app/pages/Cart";
import { Checkout } from "@/app/pages/Checkout";
import { About } from "@/app/pages/About";
import { Gallery } from "@/app/pages/Gallery";
import { Contact } from "@/app/pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "menu", Component: Menu },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "about", Component: About },
      { path: "gallery", Component: Gallery },
      { path: "contact", Component: Contact },
    ],
  },
]);

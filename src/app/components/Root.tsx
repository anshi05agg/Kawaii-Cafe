import { Outlet } from "react-router";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { GlobalBackground3D } from "@/app/components/GlobalBackground3D";
import { ScrollToTop } from "@/app/components/ScrollToTop";

export function Root() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <ScrollToTop />
      <GlobalBackground3D />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

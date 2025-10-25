import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Layout01() {
  return (
    <>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 container mx-auto">
            <Outlet />
          </main>
          <Footer />
        </div>
    </>
  );
}


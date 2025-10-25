import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Header2 from "../components/Header2";

export default function Layout02() {
  return (
    <>
        <div className="min-h-screen flex flex-col">
          <Header2 />
          <main className="flex-1 container mx-auto">
            <Outlet />
          </main>
          <Footer />
        </div>
    </>
  );
}


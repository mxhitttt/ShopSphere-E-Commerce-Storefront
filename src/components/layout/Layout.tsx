
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col">
      <Navbar />

      <main className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;

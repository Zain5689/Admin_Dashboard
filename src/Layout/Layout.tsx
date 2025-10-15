import Navbar from "../component/navbar/Navbar";
import Menu from "../component/menu/Menu";
import { Outlet } from "react-router-dom";
import Footer from "../component/footer/Footer";
import "../styles/global.scss";
export default function Layout() {
  return (
    <div className="main">
      <Navbar />
      <div className="container">
        <div className="menuContainer">
          <Menu />
        </div>
        <div className="contentContainer">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
}

import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = () => {
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/myplans": "My Journeys",
    "/planjourneys": "Plan Journey",
    "/travelstates": "Travel Stats",
  };
 
  const title = pageTitles[location.pathname] ||"Dashboard"

  return (
    <div className="flex min-h-screen bg-slate-50">
  <Sidebar />

  <div className="flex flex-1 flex-col">
    <Navbar title={title} />

    <main className="flex-1">
      <Outlet />
    </main>

    <Footer />
  </div>
</div>
  );
};

export default Layout;

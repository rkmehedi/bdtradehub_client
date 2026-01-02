import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const Main = () => {
    return (
        <div>
            <Navbar />
            {/* Navbar fixed thakar karone content jeno dhaka na pore tai padding dilam */}
            <div className="pt-20 min-h-screen">
                <Outlet />
            </div>
            {/* Footer pore add korbo */}
        </div>
    );
};

export default Main;
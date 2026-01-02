import { Link, Outlet } from "react-router";
import { FaHome, FaUsers, FaClipboardList, FaBookOpen } from "react-icons/fa";

const Dashboard = () => {
    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            
            <div className="drawer-content flex flex-col items-center justify-center bg-base-200 min-h-screen">
                {/* Page Content here */}
                <div className="w-full h-full p-10">
                    <Outlet />
                </div>
                <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden">Open Drawer</label>
            </div> 
            
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label> 
                <ul className="menu p-4 w-80 min-h-full bg-primary text-white">
    <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold">BD Trade Hub</h2>
            <p className="text-sm opacity-70">Dashboard Panel</p>
    </div>

    {/* --- Admin Links (ভবিষ্যতে কন্ডিশনাল হবে) --- */}
    <li className="menu-title text-gray-300 uppercase text-xs mt-4">Admin Area</li>
    <li><Link to="/dashboard/manage-orders"><FaClipboardList/> Manage Orders</Link></li>
    <li><Link to="/dashboard/manage-users"><FaUsers/> All Users</Link></li>
    <li><Link to="/dashboard/add-blog"><FaBookOpen/> Add Blog</Link></li>

    {/* --- User Links --- */}
    <li className="menu-title text-gray-300 uppercase text-xs mt-4">Student Area</li>
    <li><Link to="/dashboard/my-courses"><FaGraduationCap/> My Courses</Link></li>

    <div className="divider bg-white h-[1px] opacity-20 my-4"></div>

    <li><Link to="/"><FaHome/> Home</Link></li>
</ul>
            
            </div>
        </div>
    );
};

export default Dashboard;
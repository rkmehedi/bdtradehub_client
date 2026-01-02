import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../providers/AuthProvider";
import useAdmin from "../hooks/useAdmin"; // ১. হুক ইম্পোর্ট

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [isAdmin] = useAdmin(); // ২. অ্যাডমিন কিনা চেক করছি

    const handleLogOut = () => {
        logOut()
            .then(() => { })
            .catch(error => console.log(error));
    }

    const navOptions = <>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/training">Training</Link></li>
        {/* <li><Link to="/blog">Blog</Link></li> */}

        {/* ৩. কন্ডিশনাল রেন্ডারিং */}
        {
            user && isAdmin && (
                <li><Link to="/dashboard/manage-orders" className="text-orange-600 font-bold">Admin Panel</Link></li>
            )
        }
        {
            user && !isAdmin && (
                <li><Link to="/dashboard/my-courses" className="text-green-600 font-bold">My Classes</Link></li>
            )
        }
    </>

    return (
        <div className="navbar bg-base-100 shadow-lg fixed z-10 max-w-screen-xl mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {navOptions}
                    </ul>
                </div>
                <Link to="/" className="btn btn-ghost text-xl text-primary font-bold">ExportMaster</Link>
            </div>
            
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navOptions}
                </ul>
            </div>
            
            <div className="navbar-end">
                {
                    user ? (
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-primary">
                                <div className="w-10 rounded-full">
                                    <img alt="User" src={user?.photoURL || "https://i.ibb.co/T0h280L/default-user.png"} />
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                                <li className="font-bold text-center border-b pb-2 mb-2">{user?.displayName}</li>
                                
                                {/* এখানেও কন্ডিশন দিতে পারো */}
                                {isAdmin ? 
                                    <li><Link to="/dashboard/manage-orders">Dashboard</Link></li> : 
                                    <li><Link to="/dashboard/my-courses">My Dashboard</Link></li>
                                }
                                
                                <li><button onClick={handleLogOut} className="text-error">Logout</button></li>
                            </ul>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary btn-sm text-white">Login</Link>
                    )
                }
            </div>
        </div>
    );
};

export default Navbar;
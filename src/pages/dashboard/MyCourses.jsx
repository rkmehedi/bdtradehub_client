import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { FaVideo, FaClock, FaExclamationCircle } from "react-icons/fa";

const MyCourses = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if(user?.email){
            fetch(`http://localhost:5000/api/orders/my-orders/${user.email}`)
                .then(res => res.json())
                .then(data => setOrders(data));
        }
    }, [user]);

    return (
        <div className="w-full p-6">
            <h2 className="text-3xl font-bold mb-8 text-primary border-b pb-4">My Enrolled Courses</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((item) => (
                    <div key={item._id} className="card bg-base-100 shadow-xl border border-base-200">
                        <figure className="h-48 overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop" alt="Course" className="w-full h-full object-cover" />
                        </figure>
                        
                        <div className="card-body">
                            <div className="flex justify-between items-start">
                                <h2 className="card-title text-xl">{item.courseName}</h2>
                                {/* Status Badge */}
                                {item.status === 'approved' ? (
                                    <div className="badge badge-success text-white">Active</div>
                                ) : item.status === 'pending' ? (
                                    <div className="badge badge-warning text-white">Pending</div>
                                ) : (
                                    <div className="badge badge-error text-white">Rejected</div>
                                )}
                            </div>

                            <p className="text-sm text-gray-500 mt-2">
                                Transaction ID: <span className="font-mono text-xs bg-gray-100 p-1 rounded">{item.transactionId}</span>
                            </p>

                            {/* --- Conditional Rendering Logic --- */}
                            
                            <div className="card-actions mt-6">
                                {item.status === 'approved' ? (
                                    // ১. যদি অ্যাপ্রুভড হয় -> জুম লিংক দেখাবে
                                    <a 
                                        href="https://zoom.us/j/your-link-here" 
                                        target="_blank" 
                                        className="btn btn-primary w-full text-white flex items-center gap-2"
                                    >
                                        <FaVideo /> Join Live Class
                                    </a>
                                ) : item.status === 'pending' ? (
                                    // ২. যদি পেন্ডিং থাকে -> মেসেজ দেখাবে
                                    <button className="btn btn-disabled w-full flex items-center gap-2 bg-gray-100 text-gray-400">
                                        <FaClock /> Waiting for Approval
                                    </button>
                                ) : (
                                    // ৩. যদি রিজেক্ট হয় -> কারণ দেখাবে
                                    <div className="alert alert-error text-sm text-white">
                                        <FaExclamationCircle /> 
                                        <span>Reason: {item.adminMessage || "Payment Issue"}</span>
                                    </div>
                                )}
                            </div>

                        </div>
                    </div>
                ))}
            </div>
            
            {orders.length === 0 && (
                <div className="text-center mt-20 text-gray-400">
                    <h3 className="text-xl">You haven't purchased any course yet.</h3>
                </div>
            )}
        </div>
    );
};

export default MyCourses;
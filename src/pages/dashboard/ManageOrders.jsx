import { useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);

    // 1. ডাটা লোড করা
    const fetchOrders = () => {
        fetch('http://localhost:5000/api/orders/all')
            .then(res => res.json())
            .then(data => setOrders(data));
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // 2. স্ট্যাটাস আপডেট হ্যান্ডলার
    const handleStatus = (id, newStatus) => {
        const message = newStatus === 'rejected' ? prompt("Enter rejection reason:") : "Welcome to the course!";
        
        if(newStatus === 'rejected' && !message) return; // মেসেজ না দিলে ক্যান্সেল

        fetch(`http://localhost:5000/api/orders/${id}`, {
            method: 'PATCH',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ status: newStatus, message: message })
        })
        .then(res => res.json())
        .then(data => {
            if(data.modifiedCount > 0){
                alert(`Order ${newStatus} Successfully!`);
                fetchOrders(); // ডাটা রিফ্রেশ
            }
        })
    };

    return (
        <div className="w-full bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-gray-700">Manage All Orders: {orders.length}</h2>
            
            <div className="overflow-x-auto">
                <table className="table w-full">
                    {/* head */}
                    <thead>
                        <tr className="bg-gray-100 text-gray-600">
                            <th>#</th>
                            <th>Name & Email</th>
                            <th>TrxID & Phone</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => (
                            <tr key={order._id}>
                                <th>{index + 1}</th>
                                <td>
                                    <div className="font-bold">{order.userName}</div>
                                    <div className="text-sm opacity-50">{order.userEmail}</div>
                                </td>
                                <td>
                                    <div className="badge badge-ghost">{order.transactionId}</div>
                                    <br/>
                                    <span className="text-xs">{order.phone}</span>
                                </td>
                                <td>৳ {order.price}</td>
                                <td>
                                    {order.status === 'pending' ? (
                                        <span className="badge badge-warning text-white">Pending</span>
                                    ) : order.status === 'approved' ? (
                                        <span className="badge badge-success text-white">Approved</span>
                                    ) : (
                                        <span className="badge badge-error text-white">Rejected</span>
                                    )}
                                </td>
                                <td>
                                    {order.status === 'pending' && (
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => handleStatus(order._id, 'approved')}
                                                className="btn btn-sm btn-success text-white" 
                                                title="Approve">
                                                <FaCheck/>
                                            </button>
                                            <button 
                                                onClick={() => handleStatus(order._id, 'rejected')}
                                                className="btn btn-sm btn-error text-white" 
                                                title="Reject">
                                                <FaTimes/>
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageOrders;
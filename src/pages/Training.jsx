import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { useNavigate } from "react-router";

const Training = () => {
    const { user, createUser, updateUserProfile } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // ১. হ্যান্ডেল পারচেস (Main Logic)
    const handlePurchase = async (event) => {
        event.preventDefault();
        setLoading(true);

        const form = event.target;
        const phone = form.phone.value;
        const trxID = form.trxID.value;

        // ডেটাগুলো ভেরিয়েবলে রাখলাম (কারণ ইউজার নতুন হলে ফর্ম থেকে আসবে, পুরান হলে Context থেকে)
        let customerName = user?.displayName;
        let customerEmail = user?.email;

        try {
            // === SCENARIO 1: নতুন ইউজার (Register + Order) ===
            if (!user) {
                const name = form.name.value;
                const email = form.email.value;
                const password = form.password.value;
                
                // A. Firebase এ ইউজার তৈরি করা
                const result = await createUser(email, password);
                const newUser = result.user;

                // B. প্রোফাইল আপডেট (নাম ও ডিফল্ট ছবি)
                await updateUserProfile(name, "https://i.ibb.co/T0h280L/default-user.png");

                // C. MongoDB তে ইউজার সেভ করা
                const userInfo = {
                    name: name,
                    email: email,
                    image: "https://i.ibb.co/T0h280L/default-user.png",
                    role: "user"
                };
                await fetch('http://localhost:5000/api/users', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(userInfo)
                });

                // নতুন ভ্যালু আপডেট করে দিলাম অর্ডারের জন্য
                customerName = name;
                customerEmail = email;
            }

            // === SCENARIO 2: অর্ডার সাবমিট (সবার জন্য কমন) ===
            const orderInfo = {
                userName: customerName,
                userEmail: customerEmail,
                courseName: "Export Import Masterclass",
                price: 5000,
                phone: phone,
                transactionId: trxID,
                date: new Date() // সার্ভারেও ডেট হ্যান্ডেল করা আছে, এখানেও দিলাম
            }

            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(orderInfo)
            });

            const data = await response.json();

            if (data.insertedId) {
                document.getElementById('enroll_modal').close();
                form.reset();
                alert(`Success! Order placed for ${customerEmail}. Wait for Admin Approval.`);
                // নতুন ইউজার হলে হোমে বা ড্যাশবোর্ডে পাঠাতে পারো
                if(!user) navigate('/'); 
            }

        } catch (error) {
            console.error(error);
            alert("Error: " + error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-primary">Premium Training</h1>
                <p className="text-gray-500 mt-2">Master the art of Export & Import Business</p>
            </div>

            {/* Course Card */}
            <div className="card lg:card-side bg-base-100 shadow-xl border border-base-200">
                <figure className="lg:w-1/2">
                    <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop" alt="Training" className="w-full h-full object-cover"/>
                </figure>
                <div className="card-body lg:w-1/2">
                    <h2 className="card-title text-3xl font-bold">Export Import Masterclass</h2>
                    <div className="badge badge-secondary">Zoom Live</div>
                    
                    <ul className="list-disc list-inside space-y-2 my-4 text-gray-700">
                        <li>✅ 12 Live Zoom Classes</li>
                        <li>✅ LC & Banking Documentation</li>
                        <li>✅ Finding Real Buyers</li>
                        <li>✅ Life-time Support</li>
                    </ul>

                    <div className="card-actions justify-between items-center mt-4">
                        <div className="text-2xl font-bold text-primary">BDT 5,000</div>
                        {/* Reusable Button Logic: Just open the modal */}
                        <button 
                            onClick={() => document.getElementById('enroll_modal').showModal()} 
                            className="btn btn-primary text-white px-8"
                        >
                            Enroll Now
                        </button>
                    </div>
                </div>
            </div>

            {/* --- SMART MODAL (Conditional Form) --- */}
            <dialog id="enroll_modal" className="modal">
                <div className="modal-box w-11/12 max-w-lg">
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    
                    <h3 className="font-bold text-2xl text-center text-primary mb-4">
                        {user ? "Confirm Payment" : "Register & Enroll"}
                    </h3>

                    {/* Payment Instruction */}
                    <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm border border-blue-100">
                        <p>Send <strong>5,000 BDT</strong> to: <span className="font-bold text-pink-600">017XXXXXXXX</span> (Personal)</p>
                    </div>

                    <form onSubmit={handlePurchase} className="space-y-3">
                        
                        {/* 1. যদি ইউজার লগইন না থাকে, তবে এই ফিল্ডগুলো দেখাবে */}
                        { !user && (
                            <>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-semibold">Full Name</span></label>
                                    <input type="text" name="name" placeholder="Your Name" className="input input-bordered w-full" required />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-semibold">Email</span></label>
                                    <input type="email" name="email" placeholder="email@example.com" className="input input-bordered w-full" required />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-semibold">Create Password</span></label>
                                    <input type="password" name="password" placeholder="********" className="input input-bordered w-full" required />
                                </div>
                                <div className="divider">Payment Info</div>
                            </>
                        )}

                        {/* 2. এই ফিল্ডগুলো সবসময় দেখাবে */}
                        <div className="form-control">
                            <label className="label"><span className="label-text font-semibold">Sender bKash Number</span></label>
                            <input type="text" name="phone" placeholder="017..." className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text font-semibold">Transaction ID</span></label>
                            <input type="text" name="trxID" placeholder="TrxID here" className="input input-bordered w-full" required />
                        </div>

                        {/* Submit Button */}
                        <div className="form-control mt-6">
                            <button disabled={loading} className="btn btn-primary text-white w-full">
                                {loading ? <span className="loading loading-spinner"></span> : "Submit Payment & Enroll"}
                            </button>
                        </div>
                    </form>
                </div>
            </dialog>

        </div>
    );
};

export default Training;
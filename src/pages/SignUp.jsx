import { useContext, useEffect, Suspense } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../providers/AuthProvider";
import { FaGoogle } from "react-icons/fa";
import Lottie from "lottie-react";
import AOS from "aos";
import "aos/dist/aos.css";

const SignUp = () => {
    const { createUser, updateUserProfile, googleLogin } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const handleSignUp = (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        createUser(email, password)
            .then(result => {
                updateUserProfile(name, photo).then(() => {
                    const userInfo = {
                        name,
                        email,
                        image: photo,
                        role: "user",
                    };

                    fetch("http://localhost:5000/api/users", {
                        method: "POST",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify(userInfo),
                    })
                        .then(res => res.json())
                        .then(() => {
                            navigate("/");
                        });
                });
            })
            .catch(console.log);
    };

    const handleGoogleSignIn = () => {
        googleLogin().then(result => {
            const userInfo = {
                name: result.user.displayName,
                email: result.user.email,
                image: result.user.photoURL,
                role: "user",
            };

            fetch("http://localhost:5000/api/users", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(userInfo),
            }).then(() => navigate("/"));
        });
    };

    return (
        <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
            <div className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-6 py-6 md:py-10 lg:py-14 bg-base-100">

                {/* LEFT SIDE – REGISTER FORM */}
                <div
                    data-aos="fade-left"
                    className="p-4 w-full max-w-sm md:max-w-md lg:max-w-lg"
                >
                    <div className="bg-base-100 rounded-2xl shadow-xl border border-base-200">

                        {/* Header */}
                        <div className="px-6 pt-8 pb-6 text-center">
                            <h1 className="text-3xl font-bold text-primary">
                                Create Account
                            </h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Join us and start your journey today
                            </p>
                        </div>

                        <form onSubmit={handleSignUp} className="px-6 pb-8 space-y-4">

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your full name"
                                    className="input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary"
                                    
                                />
                            </div>

                            {/* <div>
                                <label className="block text-sm font-medium mb-1">
                                    Photo URL
                                </label>
                                <input
                                    type="text"
                                    name="photo"
                                    placeholder="Profile image URL (optional)"
                                    className="input input-bordered w-full rounded-xl"
                                />
                            </div> */}

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    className="input input-bordered w-full rounded-xl"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder=""
                                    className="input input-bordered w-full rounded-xl"
                                    required
                                />
                            </div>

                            <button className="btn btn-primary w-full rounded-xl text-white mt-2">
                                Create Account
                            </button>

                            <div className="flex items-center gap-3">
                                <div className="flex-grow h-px bg-base-300"></div>
                                <span className="text-xs text-gray-400">OR</span>
                                <div className="flex-grow h-px bg-base-300"></div>
                            </div>

                            <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                className="btn btn-outline w-full rounded-xl flex items-center gap-2"
                            >
                                <FaGoogle />
                                Continue with Google
                            </button>

                            <p className="text-center text-sm text-gray-500">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="text-primary font-semibold hover:underline"
                                >
                                    Login Now
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>

                {/* RIGHT SIDE – LOTTIE */}
                <div
                    data-aos="fade-right"
                    className="max-w-sm md:max-w-md lg:max-w-lg p-4"
                >
                    <Lottie
                        path="/lottie-file/loginLottie.json"
                        loop={true}
                    />
                </div>
            </div>
        </Suspense>
    );
};

export default SignUp;

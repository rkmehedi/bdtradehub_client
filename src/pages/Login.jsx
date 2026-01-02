import { useContext, useEffect, Suspense } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../providers/AuthProvider";
import { FaGoogle } from "react-icons/fa";
import Lottie from "lottie-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Login = () => {
    const { signIn, googleLogin } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/";

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const handleLogin = (event) => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;

        signIn(email, password)
            .then(() => navigate(from, { replace: true }))
            .catch(console.log);
    };

    const handleGoogleSignIn = () => {
        googleLogin().then(result => {
            const loggedUser = result.user;
            const userInfo = {
                name: loggedUser.displayName,
                email: loggedUser.email,
                image: loggedUser.photoURL,
                role: "user",
            };

            fetch("http://localhost:5000/api/users", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(userInfo),
            }).then(() => navigate(from, { replace: true }));
        });
    };

    return (
        <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
            <div className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-6 py-6 md:py-10 lg:py-14 bg-base-100">

                {/* LEFT SIDE – BEAUTIFUL LOGIN FORM */}
<div
  data-aos="fade-left"
  className="p-4 w-full max-w-sm md:max-w-md lg:max-w-lg"
>
  <div className="bg-base-100 rounded-2xl shadow-xl border border-base-200">
    
    {/* Header */}
    <div className="px-6 pt-8 pb-6 text-center">
      <h1 className="text-3xl font-bold text-primary">
        Welcome Back
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Login to continue to your account
      </p>
    </div>

    <form onSubmit={handleLogin} className="px-6 pb-8 space-y-5">
      
      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          className="input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          type="password"
          name="password"
          placeholder="••••••••"
          className="input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary"
          required
        />
        <div className="text-right mt-1">
          <a className="text-xs text-primary hover:underline cursor-pointer">
            Forgot password?
          </a>
        </div>
      </div>

      {/* Login Button */}
      <button className="btn btn-primary w-full rounded-xl text-white text-base">
        Sign In
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-grow h-px bg-base-300"></div>
        <span className="text-xs text-gray-400">OR</span>
        <div className="flex-grow h-px bg-base-300"></div>
      </div>

      {/* Google Login */}
      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="btn btn-outline w-full rounded-xl flex items-center gap-2"
      >
        <FaGoogle className="text-lg" />
        Continue with Google
      </button>

      {/* Signup */}
      <p className="text-center text-sm text-gray-500">
        Don’t have an account?{" "}
        <Link
          to="/signup"
          className="text-primary font-semibold hover:underline"
        >
          Register Now
        </Link>
      </p>
    </form>
  </div>
</div>


                {/* RIGHT SIDE – LOTTIE FROM PUBLIC */}
                <div data-aos="fade-right" className="max-w-sm md:max-w-md lg:max-w-lg p-4">
                    <Lottie
                        animationData={null}
                        path="/lottie-file/loginLottie.json"
                        loop={true}
                    />
                </div>
            </div>
        </Suspense>
    );
};

export default Login;

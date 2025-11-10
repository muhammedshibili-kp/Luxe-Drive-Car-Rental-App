import React from "react";
import { UseAppContext } from "../context/AppContext";
import toast from "react-hot-toast";


const Login = () => {

  const {setShowLogin,axios,setToken,navigate} = UseAppContext()
  
  const [state, setState] = React.useState("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

const handleSubmit = async (event) => {
  event.preventDefault();
  try {
    const { data } = await axios.post(`/api/user/${state}`, {
      name,
      email,
      password,
    });

    if (data.success) {
      setToken(data.token);
      localStorage.setItem("token", data.token);
      navigate("/");
      setShowLogin(false);
      toast.success(`${state === "login" ? "Logged in" : "Account created"} successfully`);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};


  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm text-gray-700"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-5 m-auto items-start p-8 sm:p-10 py-12 w-80 sm:w-[360px] text-gray-600 rounded-2xl shadow-2xl border border-gray-100 bg-white/95 backdrop-blur-md transition-all duration-300"
      >
        <p className="text-3xl font-bold m-auto text-gray-800">
          <span className="text-indigo-600">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p className="text-sm font-semibold text-gray-700 mb-1">Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter your name"
              className="border border-gray-300 rounded-lg w-full p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder-gray-400"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="text-sm font-semibold text-gray-700 mb-1">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg w-full p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder-gray-400"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p className="text-sm font-semibold text-gray-700 mb-1">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg w-full p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder-gray-400"
            type="password"
            required
          />
        </div>

        {state === "register" ? (
          <p className="text-sm text-gray-600 mt-2">
            Already have an account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-indigo-600 font-medium cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        ) : (
          <p className="text-sm text-gray-600 mt-2">
            Don’t have an account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-indigo-600 font-medium cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>
        )}

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white w-full py-2.5 rounded-lg shadow-md font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;

import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        (u.email === data.identifier ||
          `${u.countryCode}${u.phone}` === data.identifier) &&
        u.password === data.password
    );

    if (user) {
      alert(`Welcome back, ${user.firstName}!`);
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      navigate("/");
    } else {
      alert("Invalid email/mobile number or password");
    }
  };

  return (
    <div className="py-30 flex flex-col justify-center bg-black/5 p-4">
      <h2 className="w-full max-w-md mx-auto text-xl font-semibold bg-white text-center shadow-inner rounded-xl mb-4 p-3">
        Login to TechRoot
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md mx-auto p-6 bg-white shadow-inner rounded-xl space-y-4"
      >
        {/* Email or Mobile */}
        <div>
          <label>Email or Mobile Number</label>
          <input
            placeholder="Email or +91XXXXXXXXXX"
            className="w-full border p-2 rounded"
            {...register("identifier", {
              required: "Email or mobile number is required",
            })}
          />
          {errors.identifier && (
            <p className="text-red-500 text-sm">{errors.identifier.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label>Password</label>
          <input
            type="password"
            className="w-full border p-2 rounded"
            {...register("password", {
              required: "Password is required",
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <Link to="/registration" className="text-sm">
            <span className="text-black">Don't have an account? </span>
            <span className="text-blue-700 hover:underline">Sign up</span>
          </Link>

          <Link to="#" className="text-sm text-gray-500">
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-sky-600 text-white py-2 rounded hover:bg-sky-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;

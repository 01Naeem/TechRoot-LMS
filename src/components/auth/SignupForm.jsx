import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

const SignupForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const navigate = useNavigate();

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));
    alert(`${data.firstName} ${data.lastName} you are registerd successfully!`);
    console.log("Saved users:", users);
    navigate("/login")
    setTimeout(() => {
      reset();
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center bg-black/5 p-4">
      <h2 className="w-full max-w-2xl mx-auto text-xl font-semibold bg-white text-center shadow-inner rounded-xl mb-4 p-3">
        Create Account
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className=" w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white shadow-inner rounded-xl"
      >
        {/* First Name */}
        <div>
          <label>First Name</label>
          <input
            className="w-full border p-2 rounded"
            {...register("firstName", {
              required: "First name is required",
              minLength: { value: 3, message: "Minimum 3 characters" },
            })}
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label>Last Name</label>
          <input
            className="w-full border p-2 rounded"
            {...register("lastName")}
          />
        </div>

        {/* Email */}
        <div className="md:col-span-2">
          <label>Email</label>
          <input
            type="email"
            className="w-full border p-2 rounded"
            {...register("email", {
              required: "Email is required",
            })}
          />
        </div>
        
        {/* Phone */}
        <div className="md:col-span-2">
          <label>Phone Number</label>
          <div className="flex gap-2">
            <select
              className="border p-2 rounded"
              {...register("countryCode", { required: true })}
            >
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
              <option value="+61">🇦🇺 +61</option>
            </select>

            <input
              type="tel"
              placeholder="9876543210"
              className="flex-1 border p-2 rounded"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit number",
                },
              })}
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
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
              minLength: {
                value: 6,
                message: "Minimum 6 characters",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            className="w-full border p-2 rounded"
            {...register("confirmPassword", {
              required: "Confirm your password",
              validate: (value) =>
                value === password || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label>Gender</label>
          <select className="w-full border p-2 rounded" {...register("gender")}>
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Skill Level */}
        <div>
          <label>Skill Level</label>
          <select
            className="w-full border p-2 rounded"
            {...register("skillLevel")}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Terms */}
        <div className="flex items-center justify-between md:col-span-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept terms",
              })}
            />
            <span>I agree to Terms & Conditions</span>
          </div>

          <Link to="/login" className="text-sm">
            <span className="text-black">Already have an account? </span>
            <span className="text-blue-700 hover:underline">Login</span>
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full md:col-span-2 bg-sky-600 text-white py-2 rounded hover:bg-sky-700 transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignupForm;


import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import {
  MapPin,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  LoaderCircle,
  CheckCircle,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    login,
    loading,
    isAuthenticated,
    sessionError,
  } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );

  // Update form values
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Validate and submit login form
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting || loading) return;

    setError("");
    setSuccessMessage("");

    const { email, password } = formData;

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setSubmitting(true);

      await login({
        email: email.trim().toLowerCase(),
        password,
      });

      // Temporary redirection to homepage
      navigate("/", {
        replace: true,
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  // Redirect users who are already authenticated
  if (!loading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="min-h-screen bg-green-50 px-4 py-10 flex items-center justify-center">

      <div className="w-full max-w-md">

        {/* NagarWatch branding */}
        <Link
          to="/"
          className="mb-6 flex items-center justify-center gap-3"
        >
          <div className="rounded-xl bg-green-700 p-3 text-white">
            <MapPin size={28} />
          </div>

          <span className="text-2xl font-bold text-green-800">
            NagarWatch
          </span>
        </Link>

        {/* Login card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8">

          <h1 className="text-center text-2xl font-bold text-gray-900">
            Welcome back
          </h1>

          <p className="mt-2 mb-6 text-center text-sm text-gray-500">
            Log in to your NagarWatch account.
          </p>

          {/* Registration success message */}
          {successMessage && (
            <div
              role="status"
              className="mb-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
            >
              <CheckCircle size={20} className="shrink-0" />

              <span>{successMessage}</span>
            </div>
          )}

          {/* Login error message */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Session verification warning */}
          {sessionError && !error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-800"
            >
              {sessionError}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            {/* Email address */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute top-3.5 left-3.5 text-gray-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className={inputClass}
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Password
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute top-3.5 left-3.5 text-gray-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute top-3.5 right-3.5 text-gray-500"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={submitting || loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting || loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />

                  {submitting
                    ? "Logging in..."
                    : "Checking session..."}
                </>
              ) : (
                "Log in"
              )}
            </button>

          </form>

          {/* Registration link */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-semibold text-green-700 hover:underline"
            >
              Create account
            </Link>
          </p>

        </div>

        {/* Back to homepage */}
        <Link
          to="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-green-700"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

      </div>
    </main>
  );
}

export default Login;
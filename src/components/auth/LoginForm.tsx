import { useState } from "react";
import { loginUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

export default function LoginForm() {
    const setToken = useAuthStore((s) => s.setToken);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await loginUser({ email, password });
            setToken(res.data.access_token);
            navigate('/discover'); // Redirect after login
        } catch (err) {
            setError("Invalid credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleLogin} className="space-y-5">
            <div>
                <label className="block text-xs font-medium text-neutral-500 uppercase tracking-wider mb-1.5 ml-1">
                    Email Address
                </label>
                <input
                    type="email"
                    required
                    className="w-full bg-[#f8fafc] border border-neutral-200 text-neutral-800 p-3.5 rounded-xl focus:outline-none focus:border-[#a1b5d8] focus:ring-1 focus:ring-[#a1b5d8] transition-all duration-200 placeholder:text-neutral-400"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <label className="block text-xs font-medium text-neutral-500 uppercase tracking-wider mb-1.5 ml-1">
                    Password
                </label>
                <input
                    type="password"
                    required
                    className="w-full bg-[#f8fafc] border border-neutral-200 text-neutral-800 p-3.5 rounded-xl focus:outline-none focus:border-[#a1b5d8] focus:ring-1 focus:ring-[#a1b5d8] transition-all duration-200 placeholder:text-neutral-400"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {error && (
                <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg flex items-center gap-2">
                    <span>•</span> {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2c2c2c] hover:bg-[#1a1a1a] text-white py-3.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </button>

            <div className="pt-4 text-center ">
                <p className="text-neutral-500 text-sm">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-[#2c2c2c] font-semibold hover:underline decoration-[#a1b5d8] underline-offset-4">
                        Create Account
                    </Link>
                </p>
            </div>
        </form>
    );
}

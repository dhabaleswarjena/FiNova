import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, User, Phone, Mail, Lock } from "lucide-react";
import { z } from "zod";

const schema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters").max(30),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof schema>;

interface SignUpFormProps {
  onSubmit: (data: FormData) => void;
}

const SignUpForm = ({ onSubmit }: SignUpFormProps) => {
  const [form, setForm] = useState({ username: "", phone: "", email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("+1");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ ...form, phone: countryCode + form.phone });
    if (!result.success) {
      const fieldErrors: any = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    onSubmit(result.data);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full bg-secondary/50 border rounded-lg px-4 py-3 pl-11 text-foreground placeholder-muted-foreground outline-none transition-all duration-300 focus:border-primary focus:shadow-[0_0_15px_hsl(142_72%_48%/0.3)] ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="font-display text-xl font-semibold text-foreground text-center mb-6">
        Create Your Account
      </h2>

      {/* Username */}
      <div className="relative">
        <User className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className={inputClass("username")}
        />
        {errors.username && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-xs mt-1">
            {errors.username}
          </motion.p>
        )}
      </div>

      {/* Phone */}
      <div className="relative">
        <Phone className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
        <div className="flex gap-2">
          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="bg-secondary/50 border border-border rounded-lg px-2 py-3 text-foreground text-sm outline-none focus:border-primary transition-all"
          >
            <option value="+1">+1</option>
            <option value="+91">+91</option>
            <option value="+44">+44</option>
            <option value="+61">+61</option>
            <option value="+81">+81</option>
          </select>
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
            className={`flex-1 bg-secondary/50 border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground outline-none transition-all duration-300 focus:border-primary focus:shadow-[0_0_15px_hsl(142_72%_48%/0.3)] ${
              errors.phone ? "border-destructive" : "border-border"
            }`}
          />
        </div>
        {errors.phone && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-xs mt-1">
            {errors.phone}
          </motion.p>
        )}
      </div>

      {/* Email */}
      <div className="relative">
        <Mail className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClass("email")}
        />
        {errors.email && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-xs mt-1">
            {errors.email}
          </motion.p>
        )}
      </div>

      {/* Password */}
      <div className="relative">
        <Lock className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className={inputClass("password")}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-3.5 text-muted-foreground hover:text-primary transition-colors"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
        {errors.password && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-xs mt-1">
            {errors.password}
          </motion.p>
        )}
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] disabled:opacity-70 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Creating Account...
          </>
        ) : (
          "Create Account"
        )}
      </motion.button>
    </form>
  );
};

export default SignUpForm;

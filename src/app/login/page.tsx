"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Lock, Phone, ShieldCheck } from "lucide-react";

const loginSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signUpSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  otp: z.string().length(6, "Enter the 6-digit OTP"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const forgotSchema = z
  .object({
    mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    otp: z.string().length(6, "Enter the 6-digit OTP"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;
type ForgotValues = z.infer<typeof forgotSchema>;

type AuthMode = "login" | "signup" | "forgot";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [otpSent, setOtpSent] = useState(false);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { mobile: "", password: "" },
  });

  const signUpForm = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { mobile: "", otp: "", fullName: "", email: "", password: "" },
  });

  const forgotForm = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { mobile: "", otp: "", newPassword: "", confirmPassword: "" },
  });

  const handleSendOtp = (mobile: string) => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number first.");
      return;
    }
    setOtpSent(true);
    toast.success(`6-digit OTP sent to +91 ${mobile} (Demo OTP: 123456)`);
  };

  const onLoginSubmit = (data: LoginValues) => {
    toast.success(`Welcome back! Logged in with +91 ${data.mobile}.`);
    router.push("/");
  };

  const onSignUpSubmit = (data: SignUpValues) => {
    toast.success(`Account created for ${data.fullName}! Welcome to Nivaas Bhopal.`);
    router.push("/");
  };

  const onForgotSubmit = () => {
    toast.success("Your password has been reset successfully.");
    forgotForm.reset();
    setOtpSent(false);
    setMode("login");
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center px-4 py-12">
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full rounded-3xl border border-[#EBDDD1] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F1] px-3 py-1 text-xs font-semibold text-[#4A3020] ring-1 ring-[#EBDDD1]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F2994A]" />
            Nivaas Bhopal Account
          </span>
          <h1 className="mt-3 text-2xl font-bold text-[#1E1B18]">
            {mode === "login" && "Welcome Back"}
            {mode === "signup" && "Create Buyer Account"}
            {mode === "forgot" && "Reset Password"}
          </h1>
          <p className="mt-1 text-sm text-[#7A6A5D]">
            {mode === "login" && "Sign in with your registered mobile number"}
            {mode === "signup" && "Verify your mobile number to get started"}
            {mode === "forgot" && "Verify OTP to set a new password"}
          </p>
        </div>

        {/* Mode Switcher */}
        {mode !== "forgot" && (
          <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-[#FFF8F1] p-1 ring-1 ring-[#EBDDD1]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setOtpSent(false);
              }}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-[#4A3020] text-white shadow-sm"
                  : "text-[#7A6A5D] hover:text-[#1E1B18]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setOtpSent(false);
              }}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === "signup"
                  ? "bg-[#4A3020] text-white shadow-sm"
                  : "text-[#7A6A5D] hover:text-[#1E1B18]"
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === "login" && (
          <form
            onSubmit={loginForm.handleSubmit(onLoginSubmit)}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="text-xs font-semibold text-[#7A6A5D]">
                Registered Mobile Number
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5">
                <Phone className="h-4 w-4 text-[#F2994A]" />
                <input
                  {...loginForm.register("mobile")}
                  placeholder="10-digit mobile number"
                  className="w-full bg-transparent text-sm text-[#1E1B18] outline-none"
                />
              </div>
              {loginForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {loginForm.formState.errors.mobile.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-[#7A6A5D]">
                Password
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5">
                <Lock className="h-4 w-4 text-[#F2994A]" />
                <input
                  type="password"
                  {...loginForm.register("password")}
                  placeholder="Enter password"
                  className="w-full bg-transparent text-sm text-[#1E1B18] outline-none"
                />
              </div>
              {loginForm.formState.errors.password && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {loginForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setOtpSent(false);
                }}
                className="text-xs font-semibold text-[#633F28] hover:text-[#F2994A]"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#4A3020] py-3 text-sm font-semibold text-white transition hover:bg-[#633F28]"
            >
              Login
            </button>
          </form>
        )}

        {/* SIGN UP FORM */}
        {mode === "signup" && (
          <form
            onSubmit={signUpForm.handleSubmit(onSignUpSubmit)}
            className="mt-6 space-y-3.5"
          >
            <div>
              <label className="text-xs font-semibold text-[#7A6A5D]">
                Mobile Number
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  {...signUpForm.register("mobile")}
                  placeholder="10-digit mobile number"
                  className="flex-1 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSendOtp(signUpForm.getValues("mobile"))}
                  className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2 text-xs font-semibold text-[#4A3020] hover:bg-[#F7EBDD]"
                >
                  {otpSent ? "Resend" : "Get OTP"}
                </button>
              </div>
              {signUpForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {signUpForm.formState.errors.mobile.message}
                </p>
              )}
            </div>

            <div>
              <input
                {...signUpForm.register("otp")}
                placeholder="Enter 6-Digit OTP"
                className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {signUpForm.formState.errors.otp && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {signUpForm.formState.errors.otp.message}
                </p>
              )}
            </div>

            <div>
              <input
                {...signUpForm.register("fullName")}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {signUpForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {signUpForm.formState.errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                {...signUpForm.register("email")}
                placeholder="Email Address"
                className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {signUpForm.formState.errors.email && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {signUpForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="password"
                {...signUpForm.register("password")}
                placeholder="Create Password"
                className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {signUpForm.formState.errors.password && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {signUpForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A3020] py-3 text-sm font-semibold text-white transition hover:bg-[#633F28]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FFC978]" />
              Create Account
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === "forgot" && (
          <form
            onSubmit={forgotForm.handleSubmit(onForgotSubmit)}
            className="mt-6 space-y-3.5"
          >
            <button
              type="button"
              onClick={() => setMode("login")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#633F28] hover:text-[#F2994A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Login
            </button>

            <div className="flex gap-2">
              <input
                {...forgotForm.register("mobile")}
                placeholder="Registered Mobile Number"
                className="flex-1 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              <button
                type="button"
                onClick={() => handleSendOtp(forgotForm.getValues("mobile"))}
                className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2 text-xs font-semibold text-[#4A3020] hover:bg-[#F7EBDD]"
              >
                {otpSent ? "Resend" : "Get OTP"}
              </button>
            </div>
            {forgotForm.formState.errors.mobile && (
              <p className="text-xs text-[#E06B5D]">
                {forgotForm.formState.errors.mobile.message}
              </p>
            )}

            <input
              {...forgotForm.register("otp")}
              placeholder="Enter 6-Digit OTP"
              className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
            />
            {forgotForm.formState.errors.otp && (
              <p className="text-xs text-[#E06B5D]">
                {forgotForm.formState.errors.otp.message}
              </p>
            )}

            <input
              type="password"
              {...forgotForm.register("newPassword")}
              placeholder="New Password"
              className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
            />
            {forgotForm.formState.errors.newPassword && (
              <p className="text-xs text-[#E06B5D]">
                {forgotForm.formState.errors.newPassword.message}
              </p>
            )}

            <input
              type="password"
              {...forgotForm.register("confirmPassword")}
              placeholder="Confirm New Password"
              className="w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
            />
            {forgotForm.formState.errors.confirmPassword && (
              <p className="text-xs text-[#E06B5D]">
                {forgotForm.formState.errors.confirmPassword.message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#4A3020] py-3 text-sm font-semibold text-white transition hover:bg-[#633F28]"
            >
              Reset Password
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

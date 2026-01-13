"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, AlertCircle, Mail, Lock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

// Validation schema for login form
const loginSchema = z.object({
    email: z
        .string()
        .min(5, "Please enter a valid email or username")
        .refine(
            (value) => {
                // Allow either email format or username (alphanumeric with optional dots/underscores)
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const usernameRegex = /^[a-zA-Z0-9._]+$/;
                return emailRegex.test(value) || usernameRegex.test(value);
            },
            { message: "Please enter a valid email or username" }
        ),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(50, "Password must not exceed 50 characters")
        .regex(/[a-zA-Z]/, "Password must contain at least one letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character")
        .optional()
        .or(z.literal("")),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        mode: "onBlur", // Validate on blur for better UX
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsSubmitting(true);
        try {
            // TODO: Implement actual login logic
            console.log("Login attempt:", data);

            await new Promise((resolve) => setTimeout(resolve, 1000));

            toast.success("Login successful! Redirecting...");
            navigate({ to: '/workflow/package' });
        } catch (error) {
            console.error("Login failed:", error);
            toast.error("Login failed. Please check your credentials and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="w-full max-w-md border-none shadow-none">
            <CardHeader className="space-y-2 pt-0 px-0">
                <CardTitle className="text-3xl font-bold text-foreground">
                    Welcome to ByteCipher!
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                    Please log-in to your account and start the adventure
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-[#0F0E13]">
                            Email
                        </Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                id="email"
                                type="text"
                                placeholder="Enter email"
                                {...register("email")}
                                className={`h-12 pl-10 rounded-lg border-gray-200 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                aria-invalid={errors.email ? "true" : "false"}
                            />
                        </div>
                        {errors.email && (
                            <div className="flex items-center gap-1 text-sm text-red-600">
                                <AlertCircle className="h-4 w-4" />
                                <span>{errors.email.message}</span>
                            </div>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2 hidden">
                        <Label htmlFor="password" className="text-sm font-semibold text-[#0F0E13]">
                            Password
                        </Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password"
                                {...register("password")}
                                className={`h-12 pl-10 pr-12 rounded-lg border-gray-200 ${errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                aria-invalid={errors.password ? "true" : "false"}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                ) : (
                                    <Eye className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                            Password must contain at least 1 letter, 1 number, and 1 special character
                        </p>

                        {errors.password && (
                            <div className="flex items-center gap-1 text-sm text-red-600">
                                <AlertCircle className="h-4 w-4" />
                                <span>{errors.password.message}</span>
                            </div>
                        )}
                    </div>

                    {/* Forgot Password Link */}
                    <div className="flex items-center justify-end hidden">
                        {/* <Link
                            to="/forgot-password"
                            className="text-sm text-[#84B026] hover:text-[#739a21] transition-colors"
                        >
                            Forgot Password?
                        </Link> */}
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full text-sm cursor-pointer"
                    >
                        {isSubmitting ? "Logging in..." : "Login"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

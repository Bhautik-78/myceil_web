import Image from "next/image";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Section - Login Form */}
            <div className="flex w-full lg:w-[45%] flex-col">
                <div className="flex flex-col items-center justify-center flex-1 px-8 py-12 sm:px-12 lg:px-20 xl:px-28">
                    {/* Login Form Container */}
                    <div className="w-full max-w-md mt-auto mb-auto">
                        <LoginForm />
                    </div>

                    {/* Footer */}
                    <footer className="mt-8 text-center">
                        <p className="text-xs text-gray-400">
                            © 2025 Bytecipher. All rights reserved. | Technology Partner: Mycelium Software.
                        </p>
                    </footer>
                </div>
            </div>

            {/* Right Section - Decorative branding */}
            <div className="hidden lg:flex lg:w-[55%] p-4">
                <div className="relative w-full h-full bg-[#84B026] rounded-[40px] overflow-hidden flex flex-col items-center justify-center p-12">
                    {/* ZenOps Branding */}
                    <div className="absolute top-16 left-16 text-white space-y-1">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 border-2 border-white rounded-lg rotate-45 flex items-center justify-center">
                                <div className="w-4 h-4 bg-white rounded-sm" />
                            </div>
                            <h2 className="text-4xl font-bold">ZenOps</h2>
                        </div>
                        <p className="text-xl opacity-90 ml-1">By Mycelium software</p>
                    </div>

                    {/* Dashboard Preview Image */}
                    <div className="relative w-full max-w-3xl mt-20 transform translate-x-12 translate-y-12">
                        <Image
                            src="/img/data-analysis-login.png"
                            alt="ZenOps Dashboard"
                            width={1000}
                            height={800}
                            className="rounded-tl-2xl shadow-2xl"
                            priority
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

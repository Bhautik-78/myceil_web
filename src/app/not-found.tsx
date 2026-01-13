import { Link } from "@tanstack/react-router";
import BackButton from '@/components/ui/back-button';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-2xl w-full text-center">
                <div className="mb-8">
                    <div className="relative">
                        <h1 className="text-[150px] md:text-[200px] font-bold text-primary/10 leading-none select-none">
                            404
                        </h1>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full flex items-center justify-center shadow-lg">
                                <svg
                                    className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Page Not Found
                    </h2>
                    <p className="text-lg text-muted-foreground mb-2">
                        Oops! The page you're looking for doesn't exist.
                    </p>
                    <p className="text-muted-foreground">
                        It might have been moved or deleted, or you may have mistyped the URL.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg min-w-[160px]"
                    >
                        <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            />
                        </svg>
                        Go Home
                    </Link>

                    <BackButton />
                </div>

                <div className="mt-12 pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4">
                        Or try one of these helpful links:
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link
                            to="/"
                            className="text-sm text-primary hover:underline"
                        >
                            Home
                        </Link>
                        <span className="text-muted-foreground">•</span>
                        <Link
                            to="/"
                            className="text-sm text-primary hover:underline"
                        >
                            About
                        </Link>
                        <span className="text-muted-foreground">•</span>
                        <Link
                            to="/"
                            className="text-sm text-primary hover:underline"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

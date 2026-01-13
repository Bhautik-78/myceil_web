import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Cleanup after each test
afterEach(() => {
    cleanup();
});

// Mock Next.js router
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        prefetch: vi.fn(),
        back: vi.fn(),
        forward: vi.fn(),
        pathname: "/",
        searchParams: new URLSearchParams(),
        params: {},
    }),
    usePathname: () => '/',
    useSearchParams: () => new URLSearchParams(),
}));

// Mock next/router
vi.mock("next/router", () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        prefetch: vi.fn(),
        pathname: "/",
        route: "/",
        asPath: "/",
        query: {},
        isLocaleDomain: true,
        isReady: true,
        isPreview: false,
        events: {
            on: vi.fn(),
            off: vi.fn(),
            emit: vi.fn(),
        },
    }),
}));

// Mock Next.js Link
vi.mock('next/link', () => {
    return {
        default: (props: any) => props.children,
    };
});

// Mock headers
vi.mock("next/headers", () => ({
    headers: () => new Headers(),
    cookies: () => new Map(),
}));

// Mock Next.js Image component  
vi.mock('next/image', () => {
    return {
        default: (props: any) => {
            const { src, alt, width, height, ...rest } = props;
            // eslint-disable-next-line jsx-a11y/alt-text
            return <img src={src} alt={alt} {...rest} />;
        },
    };
});

// Mock sonner toast
vi.mock('sonner', () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
        info: vi.fn(),
        warning: vi.fn(),
    },
    Toaster: () => null,
}));
import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const themes = [
    { value: "light", label: "Switch to light theme", icon: LightIcon },
    { value: "gray", label: "Switch to gray theme", icon: CustomIcon },
    { value: "dark", label: "Switch to dark theme", icon: DarkIcon },
];

// SVG Icons
function LightIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...props}>
            <circle r="5" cy="12" cx="12" />
            <path d="M12 1v2" />
            <path d="M12 21v2" />
            <path d="M4.22 4.22l1.42 1.42" />
            <path d="M18.36 18.36l1.42 1.42" />
            <path d="M1 12h2" />
            <path d="M21 12h2" />
            <path d="M4.22 19.78l1.42-1.42" />
            <path d="M18.36 5.64l1.42-1.42" />
        </svg>
    );
}

function CustomIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...props}>
            <rect x="4" y="4" width="16" height="16" rx="5" fill="currentColor" />
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8" />
            <path d="M12 17v4" />
        </svg>
    );
}

function DarkIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" width={24} height={24} {...props}>
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
    );
}

export function ThemeToggler({ className }: { className?: string }) {
    const { setTheme, theme: activeTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div
                className={cn(`p-1 w-fit flex rounded-full border border-gray-400 bg-white dark:bg-neutral-900 ${className}`)}
            >
                {themes.map(({ value, label }) => (
                    <button
                        key={value}
                        type="button"
                        className="w-8 h-8 flex items-center justify-center rounded-full border-0 outline-none bg-transparent"
                        aria-label={label}
                    />
                ))}
            </div>
        );
    }

    return (
        <div
            role="radiogroup"
            className={cn(`p-1 w-fit flex rounded-full border border-gray-400 bg-white dark:bg-neutral-900 ${className}`)}
        >
            {themes.map(({ value, label, icon: Icon }) => {
                const isActive = activeTheme === value;
                return (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        data-active={isActive ? "true" : undefined}
                        aria-checked={isActive}
                        aria-label={label}
                        tabIndex={isActive ? 0 : -1}
                        className={cn(
                            "w-8 h-8 flex items-center justify-center rounded-full border-0 outline-none bg-transparent cursor-pointer",
                            "data-[active]:bg-gray-200 dark:data-[active]:bg-neutral-700 data-[active]:ring-2 data-[active]:ring-accent",
                            "transition-colors duration-150"
                        )}
                        onClick={() => setTheme(value)}
                    >
                        <Icon
                            className={cn(
                                "icon w-4 h-4 stroke-current",
                                "data-[active]:text-accent text-gray-600 dark:text-gray-300"
                            )}
                            data-active={isActive ? "true" : undefined}
                            strokeWidth={1.5}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            fill="none"
                        />
                    </button>
                );
            })}
        </div>
    );
}

"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect } from "react";

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    const { theme } = useTheme();
    useEffect(() => {
        // Initialize theme from localStorage
        document.documentElement.setAttribute(
            "data-theme",
            localStorage.getItem('theme') ?? theme ?? "light"
        );
    }, [theme]);

    return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
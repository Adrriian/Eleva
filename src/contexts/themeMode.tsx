
"use client";
import { createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    type ReactNode, } from "react";

type Theme = "dark" | "light";

type ThemeContextType = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [theme, setThemeState] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || savedTheme === "light") {
            setThemeState(savedTheme);
        }

        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme, mounted]);

   const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
}, []);

    function toggleTheme() {
        setThemeState((current) =>
            current === "dark" ? "light" : "dark"
        );
    }

    return (
        <ThemeContext.Provider
            value={{ theme, setTheme, toggleTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme precisa estar dentro de ThemeProvider"
        );
    }

    return context;
}

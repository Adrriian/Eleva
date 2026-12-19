
"use client";
import { useTheme } from "@/contexts/themeMode";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className=" hover:opacity-80 transition-all ease-linear duration-300"
        >
            {theme === 'light' ?
                <div className="bg-slate-900 p-1 rounded-full lg:p-2 cursor-pointer hover:p-3 transition-all ease-linear duration-300">
                    <Moon className="text-white" />
                </div> :
                <div className="bg-white p-1 rounded-full lg:p-2 cursor-pointer hover:p-3 transition-all ease-linear duration-300">
                    <Sun className="text-yellow-600" />
                </div>
            }
        </button>
    );
}

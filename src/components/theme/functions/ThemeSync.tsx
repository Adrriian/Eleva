"use client";

import { useEffect } from "react";
import { useTheme } from "@/contexts/themeMode";
import { useUser } from "@/contexts/userContext";
import GetTheme from "./getTheme";

export default function ThemeSync() {
    const { usuario } = useUser();
    const { setTheme } = useTheme();

    useEffect(() => {
      
        let active = true;

        async function loadTheme() {
            try {
                const savedTheme = await GetTheme(usuario?.UID ?? "");

                if (!active) return;

                setTheme(savedTheme ?? "dark");
            } catch (error) {
                console.error("Erro ao buscar tema:", error);
            }
        }

        loadTheme();

        return () => {
            active = false;
        };
    }, [usuario?.UID, setTheme]);

    return null;
}
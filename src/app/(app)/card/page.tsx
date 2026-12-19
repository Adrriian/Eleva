'use client'
import ThemeToggle from "@/components/theme/BtnChangeMode";
import { useEffect } from "react";
import { useUser } from "@/contexts/userContext";
import ThemeSync from "../../../components/theme/functions/ThemeSync";

export default function BooksCoursesPage() {


    return (
        <main className="flex items-center justify-center bg-fundo-secundario ">
            <h1 className="text-4xl text-white">Bem-vindo a cartões</h1>
         <ThemeSync/>
        </main>
    );
}

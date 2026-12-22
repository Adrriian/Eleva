'use client'
import ThemeToggle from "@/components/theme/BtnChangeMode";
import { useEffect } from "react";
import { useUser } from "@/contexts/userContext";
import ThemeSync from "../../../components/theme/functions/ThemeSync";
import getDataUser from "./functions/getDataUser";
import { auth } from "@/app/utils/firebase";

export default function HomePage() {
    const { usuario, setUsuario } = useUser();

    useEffect(() => {
        const uid = auth.currentUser?.uid;

        if (!uid) return;

        async function carregarDados() {
            const data = await getDataUser(uid ? uid : "");

            if (data) {
                setUsuario(data);
            }
        }

        carregarDados();
    }, [setUsuario])
    return (
        <main className="flex items-center justify-center bg-fundo-secundario flex-col ">
            <h1 className="text-4xl text-white">Bem-vindo ao Eleva!</h1>
            <h1 className="text-4xl text-white">{usuario?.name}</h1>

        </main>
    );
}

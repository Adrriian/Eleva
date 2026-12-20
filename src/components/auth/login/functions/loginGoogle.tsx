import { auth, db } from "@/app/utils/firebase";

import {
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    type User
} from "firebase/auth";

import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { doc, getDoc, setDoc } from "firebase/firestore";

import { Usuario } from "@/contexts/userContext";

async function processarUsuario(
    user: User,
    router: AppRouterInstance,
    setUsuario: (usuario: Usuario | null) => void
) {
    const UID = user.uid;

    const ref = doc(db, "users", UID);
    const snap = await getDoc(ref);

    if (snap.exists()) {
        const data = snap.data() as Usuario;

        setUsuario(data);

        if (data.status === true && data.termosAceitos === true) {
            router.replace("/home");
        } else {
            router.replace("/termos");
        }

    } else {
        await setDoc(ref, {});
        router.replace("/termos");
    }
}

export default async function LoginGoogle(
    router: AppRouterInstance,
    setUsuario: (usuario: Usuario | null) => void
) {
    const provider = new GoogleAuthProvider();

    try {
        // Identifica se está acessando pelo celular
        const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

        if (mobile) {
            await signInWithRedirect(auth, provider);
            return;
        }

        // Login pelo computador
        const result = await signInWithPopup(auth, provider);

        await processarUsuario(result.user, router, setUsuario);

    } catch (error: any) {
        console.error("Erro no login Google:", error);

        alert("Erro ao realizar login com Google.");
    }
}

// Recupera o login após retornar do Google
export async function FinalizarLoginGoogle(
    router: AppRouterInstance,
    setUsuario: (usuario: Usuario | null) => void
) {
    try {
        const result = await getRedirectResult(auth);

        if (result) {
            await processarUsuario(result.user, router, setUsuario);
        }

    } catch (error) {
        console.error("Erro ao recuperar login Google:", error);

        alert("Erro ao finalizar autenticação com Google.");
    }
}
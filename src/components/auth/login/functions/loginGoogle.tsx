import { auth, db } from "@/app/utils/firebase"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Usuario } from "@/contexts/userContext";

export default async function LoginGoogle(router: AppRouterInstance, setUsuario: (usuario: Usuario | null) => void) {

    const provider = new GoogleAuthProvider();

    try {
        const result = await signInWithPopup(auth, provider);

        const user = result.user;
        const UID =  user.uid;

        const ref = doc(db, 'users', UID)
        const snap = await getDoc(ref);

       if (snap.exists()) {
    const data = snap.data() as Usuario;
    setUsuario(data);

    if (data.status === true && data.termosAceitos === true) {
        router.replace('/home');
    } else {
        router.replace('/termos');
    }

} else {
    await setDoc(ref, {});
    router.replace('/termos');
}


    } catch (error: any) {
        switch (error.code) {

            case "auth/invalid-email":
                alert("E-mail inválido.");
                break;

            case "auth/invalid-credential":
                alert("E-mail ou senha incorretos.");
                break;

            case "auth/user-disabled":
                alert("Esta conta está desativada.");
                break;

            case "auth/too-many-requests":
                alert("Muitas tentativas. Tente novamente mais tarde.");
                break;

            default:
                alert("Erro ao realizar login.");
                console.log(error);
        }
    }
}
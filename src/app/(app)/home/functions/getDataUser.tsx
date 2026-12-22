import { db } from "@/app/utils/firebase";
import { useUser } from "@/contexts/userContext";
import { doc, getDoc } from "firebase/firestore";

type Usuario = {
    name: string;
    email: string;
    UID: string;
    dataDeNasc: string;
    status: boolean;
    termosAceitos: boolean;
    theme: "light" | "dark";
    telefone:string;
    plano:string;
}
export default async function getDataUser(UID: string) {
    const ref = doc(db, "users", UID);
    const data = await getDoc(ref);


    if (!data.exists()) {
        return null;
    }

    const dados = data.data();

    return {
        ...dados,
        UID: UID,
    } as Usuario;

}
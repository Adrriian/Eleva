import { db } from "@/app/utils/firebase";
import { doc, updateDoc } from "firebase/firestore";

export default async function SaveTheme(uid: string, theme: string) {

        const userRef = doc(db, "users", uid)
        await updateDoc(userRef, {
            theme: theme,
        })
}
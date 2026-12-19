import { db } from "@/app/utils/firebase";
import { doc, getDoc } from "firebase/firestore";

type Theme = "dark" | "light";

export default async function GetTheme(uid: string): Promise<Theme | null> {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) return null;

    const data = snap.data();

    if (data.theme === "dark" || data.theme === "light") {
        return data.theme;
    }

    return null;
}
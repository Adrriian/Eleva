import { LucideIcon } from "lucide-react";

type BtnRouter = {
    title: string
    callback?: () => void
}
export default function BtnRouter(props: BtnRouter) {
    return (
         <a onClick={() => props.callback?.()} className="font-poppins hover:text-bordo-vibrante transition-all duration-300 text-bordo ease-linear text-sm font-bold underline cursor-pointer">{props.title}</a>
    )
}
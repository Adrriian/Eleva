import { LucideIcon } from "lucide-react";

type BtnCompo = {
    width?:string,
    lucide: LucideIcon,
    title: string,
    callback?: () => void
}
export default function Btn(props: BtnCompo) {
    const Icon = props.lucide
    return (
        <div onClick={() => props.callback?.()} className={`hover:bg-bordo-vibrante transition-all duration-300 ease-linear bg-bordo w-full cursor-pointer gap-1 flex items-center justify-center p-3 rounded sm:w-sm sm:m-auto font-poppins ${props.width}`}>
            <h1 className="text-texto-btn">{props.title}</h1>
            <div>
                <Icon className="text-texto-btn" size={20} />
            </div>
        </div>
    )
}
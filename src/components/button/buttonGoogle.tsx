type BtnCompo = {
    title?: string,
    callback?: () => void
}
export default function BtnGoogle(props: BtnCompo) {
    return (
        <div className="flex items-center gap-2 justify-center w-full flex-col">
            <h1 className="text-bordo-vibrante text-xs font-bold font-poppins ">{props.title}</h1>
            <div onClick={() => props.callback?.()} className="p-3 hover:bg-bordo-vibrante transition-all duration-300 ease-linear bg-bordo cursor-pointer rounded w-full flex items-center justify-center sm:w-sm md:w-sm sm:m-auto">
                <img src="/assests/icones/google.png" alt="Google" className="w-5 h-5" />
            </div>
        </div>
    )
}
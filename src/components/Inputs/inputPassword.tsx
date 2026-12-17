
import { Eye, EyeOff, LucideIcon } from "lucide-react";
import { useState } from "react";

export type inputCom = {
    lucideOne: LucideIcon
    placeholder: string,
    value: string,

    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function InputPassword(props: inputCom) {
    const IconOne = props.lucideOne
    const [password, setPassword] = useState(false)

    return (
        <div className="w-full flex sm:justify-center items-center">
            <div className="flex flex-col w-full sm:w-sm ">
                <div className="flex items-center w-full sm:w-sm border-2 bg-bg-input border-bordas-input rounded-xl">
                    <div className=" p-2 ">
                        <IconOne size={20} />
                    </div>
                    <input className="w-full sm:w-sm rounded-xl py-3 outline-0" type={password ? 'text' : 'password'} value={props.value} onChange={props.onChange} placeholder={props.placeholder} />
                    <div onClick={() => setPassword(e => !e)} className=" p-2">
                        {password ? <EyeOff /> : <Eye />}
                    </div>

                </div>
            </div>
        </div>

    )
}
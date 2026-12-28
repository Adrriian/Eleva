'use client'


import { useState } from "react";

import Btn from "@/components/button/ButtonGeral";
import { ArrowRight, ChartColumn, ChartPie, File, Goal, LockKeyholeIcon, Mail } from "lucide-react";

import { useRouter } from "next/navigation";
import { TpLogin } from "./types/typeLg";
import { Navigate } from "./types/navigateRouter";
import Login, { } from "./functions/login";
import LoadingComponent from "@/components/loading/loading";
import { useUser } from "@/contexts/userContext";
import ThemeToggle from "@/components/theme/BtnChangeMode";
import LoginGoogle from "./functions/loginGoogle";
import BtnGoogle from "@/components/button/buttonGoogle";
import InputComponente from "@/components/Inputs/inputGeral";
import InputPassword from "@/components/Inputs/inputPassword";
import BtnRouter from "@/components/button/btnRouter";



export default function PageComponentLogin(props: Navigate) {
    const [login, setLogin] = useState<TpLogin>({ email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const { setUsuario } = useUser();
    
    return (
        <div className="w-screen flex items-center justify-center p-3 lg:w-md">
            <div className="w-full bg-fundo-secundario  flex flex-col items-center gap-6 p-5 rounded sm:items-center sm:rounded-3xl md:w-md">
                <div className="flex items-center justify-center mt-10 gap-3">

                    <h1 className="text-bordo-vibrante font-bold text-5xl font-comfortaa">Eleva</h1>
                </div>
                <div className="flex flex-col gap-3 justify-center items-center">
                    <div className="flex items-center gap-2">
                        <h1 className="font-bold text-2xl text-texto-secundario font-inter">Bem vindo</h1>
                        <h1 className="font-bold text-bordo-vibrante text-2xl font-inter" >de volta!</h1>
                    </div>
                    <div className="flex items-center justify-center w-full">
                        <h1 className="text-placeholder text-sm font-poppins">Acesse sua conta e continue no controle das suas finanças</h1>
                    </div>
                </div>
                <div className="w-full flex flex-col gap-4">
                    <InputComponente lucide={Mail} placeholder="Digite seu Email" type='email' value={login.email} onChange={e => setLogin({ ...login, email: e.target.value })} />
                    <InputPassword lucideOne={LockKeyholeIcon} placeholder="Digite sua Senha" value={login.password} onChange={e => setLogin({ ...login, password: e.target.value })} />
                </div>
                <div className="flex items-center justify-end w-full sm:w-sm">
                     <BtnRouter title="Esqueceu a Senha?" callback={() => router.push(props.reset)} />
                </div>
                <Btn title="Login" lucide={ArrowRight} callback={async () => {
                    setLoading(true)
                    try {
                        await Login({
                            email: login.email,
                            password: login.password
                        }, router, setUsuario)
                    } finally {
                        setLoading(false)
                    }
                }} />
                <h1 className="text-bordo-vibrante text-sm font-bold ">Ou</h1>
                 <BtnGoogle callback={async () => {LoginGoogle(router, setUsuario)}} />
                <LoadingComponent loading={loading} />
                <div className="flex items-center gap-2 justify-center">
                    <h1 className="text-placeholder text-xs font-bold">Não tem uma conta?</h1>
                     <BtnRouter title="Criar conta" callback={() => router.push(props.register)} />
                </div>
            </div>
        </div>
    )
}
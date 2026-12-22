'use client'
import ThemeToggle from "@/components/theme/BtnChangeMode";
import SaveTheme from "@/components/theme/functions/saveTheme";
import ThemeSync from "@/components/theme/functions/ThemeSync";
import { ThemeProvider, useTheme } from "@/contexts/themeMode";

import { UserProvider, useUser } from "@/contexts/userContext";
import { BookOpen, ChartNoAxesColumnIncreasing, CircleX, CreditCard, Goal, LayoutDashboard, Menu, UserCog, UserRound, UserRoundCog } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RootLayoutApp({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const [menu, setMenu] = useState(false)
    const openMenu = () => {
        setMenu(true)
    }
    const closeMenu = () => {
        setMenu(false)
    }

    const [select, setSelect] = useState('home')
    const { usuario } = useUser();
    const theme = useTheme();
    const router = useRouter()
    return (
            <body>
                <div className="w-screen h-screen flex bg-fundo-principal">
                    <div className={`bg-fundo-secundario transition-all ease-linear border-r-2 border-fundo-principal duration-300 overflow-hidden h-full inset-0 z-999 absolute lg:w-75 lg:static ${!menu ? 'w-0' : 'w-72'}`}>
                        <div onClick={closeMenu} className="ml-5  flex gap-3 px-3 pt-7 pb-3 justify-between items-center">
                            <div className="flex gap-5 items-center">
                                <img src="/assests/logo/logo3.svg" className="w-10" />
                                <h1 className="text-2xl">Eleva</h1>
                            </div>
                            <CircleX size={28} className="text-bordo-vibrante lg:hidden" />

                        </div>
                        <div className=" px-2 lg:px-0">
                            <div className="bg-fundo-principal h-0.5 px-2 w-full"></div>
                        </div>
                        <div className="flex flex-col justify-between h-4/5  ">
                            <div className="flex flex-col gap-5 p-5">

                                <div onClick={() => {
                                    setSelect('home')
                                    router.push('/home')
                                }}
                                    className={`bg-bordo p-2 w-60 flex gap-2 items-center rounded lg:w-48 hover:p-3  hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300 } ${select === 'home' ? 'bg-bordo-vibrante' : ''}`}>
                                    <LayoutDashboard className="text-white" />
                                    <h1 className="text-white">Dashboard</h1>
                                </div>
                                <div onClick={() => {
                                    setSelect('metas')
                                    router.push('/metas')
                                }}
                                    className={`bg-bordo p-2  w-60 flex gap-2 items-center rounded  lg:w-48 hover:p-3 hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300} ${select === 'metas' ? 'bg-bordo-vibrante' : ''}`}>
                                    <Goal className="text-white" />
                                    <h1 className="text-white">Metas</h1>
                                </div>
                                <div onClick={() => {
                                    setSelect('invest')
                                    router.push('/invest')
                                }}
                                    className={`bg-bordo p-2  w-60 flex gap-2 items-center rounded  lg:w-48 hover:p-3 hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300} ${select === 'invest' ? 'bg-bordo-vibrante' : ''}`}>
                                    <ChartNoAxesColumnIncreasing className="text-white" />
                                    <h1 className="text-white">Investimentos</h1>
                                </div>
                                <div onClick={() => {
                                    setSelect('card')
                                    router.push('/card')
                                }} className={`bg-bordo p-2  w-60 flex gap-2 items-center rounded  lg:w-48 hover:p-3 hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300} ${select === 'card' ? 'bg-bordo-vibrante' : ''}`}>
                                    <CreditCard className="text-white" />
                                    <h1 className="text-white">Cartões</h1>
                                </div>
                                <div onClick={() => {
                                    setSelect('booksandcourses')
                                    router.push('/booksandcourses')
                                }} className={`bg-bordo p-2  w-60 flex gap-2 items-center rounded  lg:w-48 hover:p-3 hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300} ${select === 'booksandcourses' ? 'bg-bordo-vibrante' : ''}`}>
                                    <BookOpen className="text-white" />
                                    <h1 className="text-white">Cursos e Livros</h1>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <div className="px-2 lg:px-0">
                                    <div className="bg-fundo-principal mb-2  h-0.5 px-2 w-full"></div>
                                </div>
                                <div onClick={() => {
                                    setSelect('perfil')
                                    router.push('/perfil')
                                }} className={`bg-bordo flex gap-2 w-60 items-center hover:p-3 p-2 m-5  lg:w-48 rounded hover:cursor-pointer hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300} ${select === 'perfil' ? 'bg-bordo-vibrante' : ''}`}>
                                    <UserCog className="text-white" />
                                    <h1 className="text-xl text-white">Perfil</h1>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full lg:justify-start">
                        <div className=" bg-fundo-secundario p-3 flex justify-between items-center gap-2 border-b-2 border-fundo-principal lg:flex  lg:justify-center lg:gap-5 lg:items-center">
                            <div onClick={openMenu} className="lg:hidden">
                                <Menu size={28} className="text-bordo-vibrante" />
                            </div>
                            <h1 className="text-center text-2xl text-bordo-vibrante w-full lg:hidden">Eleva</h1>
                            <div className="hidden w-full lg:flex  items-center">
                                <h1 className="hidden m-auto text-center text-3xl text-bordo-vibrante lg:flex ">Bem Vindo ao Eleva</h1>
                            </div>
                            <div className="flex items-center justify-end gap-2">
                                <ThemeToggle
                                    callback={(newTheme) => {
                                        SaveTheme(usuario?.UID || '', newTheme);
                                    }}
                                />
                                <div onClick={() => {
                                    setSelect('perfil')
                                    router.push('/perfil')
                                }} className="p-1 rounded-full bg-bordo flex lg:p-2 lg:mr-2 cursor-pointer hover:p-3  hover:bg-bordo-vibrante-hover-togle transition-all ease-linear duration-300">
                                    <UserRound className="text-white" />
                                </div>
                            </div>
                        </div>
                        <ThemeProvider>
                            <UserProvider>
                                <ThemeSync />
                                {children}
                            </UserProvider>
                        </ThemeProvider>
                    </div>
                </div>
            </body>
    );
}

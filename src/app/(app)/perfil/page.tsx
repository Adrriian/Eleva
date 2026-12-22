'use client'
import ThemeToggle from "@/components/theme/BtnChangeMode";
import { useEffect } from "react";
import { useUser } from "@/contexts/userContext";
import { ArrowRightToLine, CalendarDays, ChartNoAxesCombined, CircleUserRound, Crown, FileText, Landmark, Mail, Smartphone, Target, User } from "lucide-react";
import Btn from "@/components/button/ButtonGeral";

export default function InvestPage() {
    const { usuario } = useUser();

    return (
        <main className="flex items-center justify-center bg-fundo-secundario h-screen">
            <div className="flex flex-col gap-5 p-4 pt-5">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-bold text-bordo-vibrante">Meu Perfil</h1>
                    <h1 className=" text-xs text-placeholder">Gerencie suas informações e personalize sua experiência.</h1>
                </div>
                <div className="flex flex-col gap-5 bg-bordo p-3 rounded-2xl ">
                    <div className="flex gap-2 items-center">
                        <div className="p-5 border-4 border-amber-400 rounded-full w-20 h-20 flex justify-center items-center">
                            <CircleUserRound className="text-white w-20 h-20" />
                        </div>
                        <div className="flex flex-col gap-2 box-border">
                            <h1 className="text-md font-semibold text-white">{usuario?.name ? usuario?.name : 'Sem Nome'}</h1>
                            <div className="flex gap-2 items-center ">
                                <Mail className="text-white w-5 h-5" />
                                <h1 className="text-xs text-gray-400 whitespace-normal break-all">{usuario?.email ? usuario?.email : 'Sem Email'}</h1>
                            </div>
                        </div>
                    </div>
                    <div className="border border-placeholder/50"></div>
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-2 items-center">
                            <div className="flex gap-2 justify-center items-center">
                                <Landmark className="text-amber-400 w-5 h-5" />
                                <h1 className="text-gray-400 text-sm">Patrimônio:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'Sem Patrimônio'}</h1>
                        </div>
                        <div className="flex gap-2 items-center">
                            <div className="flex gap-2 justify-center items-center">
                                <ChartNoAxesCombined className="text-amber-400 w-5 h-5" />
                                <h1 className="text-gray-400 text-sm">Investimento:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'Sem Investimento'}</h1>
                        </div>
                        <div className="flex gap-2 items-center">
                            <div className="flex gap-2 justify-center items-center">
                                <Target className="text-amber-400 w-5 h-5" />
                                <h1 className="text-gray-400 text-sm">Metas:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'Sem Metas'}</h1>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg">
                    <div className="flex gap-2 items-center">
                        <div className="flex gap-2 justify-center items-center p-2 rounded-full bg-bordo-vibrante/20">
                            <User className="text-bordo-vibrante w-5 h-5" />
                        </div>
                        <h1 className="text-bordo-vibrante font-bold text-sm">Informações Pessoais</h1>
                    </div>
                     <div className="flex gap-2 items-center">
                        <User   className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.name ? usuario?.name : 'Sem Nome'}</h1>
                    </div>
                    <div className="flex gap-2 items-center">
                        <Mail className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.email ? usuario?.email : 'Sem Email'}</h1>
                    </div>
                    <div className="flex gap-2 items-center">
                        <Smartphone className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.telefone ? usuario?.telefone : 'Sem Telefone'}</h1>
                    </div>
                    <div className="flex gap-2 items-center">
                        <CalendarDays  className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.dataDeNasc ? usuario?.dataDeNasc : 'Sem Data de Nascimento'}</h1>
                    </div>
                    <div className="flex gap-2 items-center">
                        <Crown   className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.plano ? usuario?.plano : 'ERRO: Plano não encontrado'}</h1>
                    </div>
                    <div className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                        <ArrowRightToLine className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-bordo-vibrante font-bold text-sm">Editar Informações</h1>
                    </div>
                </div>
                <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg">
                    <div className="flex gap-2 items-center">
                        <FileText className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-bordo-vibrante font-bold text-sm">Termos e Privacidade.</h1>
                    </div>
                    <div className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                        <ArrowRightToLine className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-bordo-vibrante font-bold text-sm">Ver Termos.</h1>
                    </div>
                </div>
                {/* Help Section 
                <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg">
                    <div className="flex gap-2 items-center">
                        <Smartphone className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-bordo-vibrante font-bold text-sm">Precisa de ajuda?</h1>
                    </div>
                    <div onClick={() => {}} className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                        <Smartphone className="text-bordo-vibrante w-5 h-5" />
                        <h1 className="text-bordo-vibrante font-bold text-sm">Entre em Contato</h1>
                    </div>
                </div>
                */}
            </div>
        </main>
    );
}

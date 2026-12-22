'use client'
import ThemeToggle from "@/components/theme/BtnChangeMode";
import { useEffect } from "react";
import { useUser } from "@/contexts/userContext";
import { ArrowRightToLine, CalendarDays, ChartNoAxesCombined, CircleUserRound, Crown, FileText, Landmark, Mail, Smartphone, Target, User } from "lucide-react";
import Btn from "@/components/button/ButtonGeral";

export default function InvestPage() {
    const { usuario } = useUser();

    return (
        <main className="w-full h-screen flex items-center justify-center bg-fundo-secundario p-5 sm:justify-start sm:items-start">
            <div className="flex w-full h-full flex-col gap-5 ">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-bold text-bordo-vibrante">Meu Perfil</h1>
                    <h1 className=" text-xs text-placeholder">Gerencie suas informações e personalize sua experiência.</h1>
                </div>
                <div className="flex flex-col gap-5 bg-bordo p-3 rounded-2xl sm:flex-row sm:items-center sm:justify-center md:justify-start md:gap-10">
                    <div className="flex gap-2 items-center sm:flex-col sm:justify-center md:flex-none">
                        <div className="p-5 border-4 border-amber-400 rounded-full w-20 h-20 flex justify-center items-center ">
                            <CircleUserRound className="text-white w-20 h-20" />
                        </div>
                        <div className="flex flex-col gap-2 box-border">
                            <h1 className="text-md font-semibold text-white sm:text-center ">{usuario?.name ? usuario?.name : 'Sem Nome'}</h1>
                            <div className="flex gap-2 items-center ">
                                <Mail className="text-white w-5 h-5" />
                                <h1 className="text-xs text-gray-400 whitespace-normal break-all sm:text-center">{usuario?.email ? usuario?.email : 'Sem Email'}</h1>
                            </div>
                        </div>
                    </div>
                    <div className="border border-placeholder/50 sm:hidden"></div>
                    <div className="flex flex-col gap-3 xs:flex-1 xs:justify-center xs:ml-4 sm:ml-0 sm:flex-row md:flex-1 md:gap-10 md:justify-start 3xl:bg-red-400 3xl:items-between 3xl:justify-between ">
                        <div className="flex gap-2 items-center sm:flex-col sm:border-l-2 sm:border-placeholder/50 sm:rounded-l-xs  sm:pl-3 sm:items-center sm:justify-center md:flex-col md:gap-0 md:justify-center md:items-center">
                            <div className="flex gap-2 justify-center items-center sm:flex-col  md:flex-col">
                                <Landmark className="text-amber-400 w-5 h-5 md:w-8 md:h-8" />
                                <h1 className="text-gray-400 text-sm md:font-bold sm:text-center">Patrimônio:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'R$ 0,00'}</h1>
                        </div>
                        <div className="flex gap-2 items-center sm:flex-col  sm:border-l-2 sm:border-placeholder/50 sm:rounded-l-xs  sm:pl-3 sm:items-center sm:justify-center md:flex-col md:gap-0">
                            <div className="flex gap-2 justify-center items-center sm:flex-col  md:flex-col">
                                <ChartNoAxesCombined className="text-amber-400 w-5 h-5 md:w-8 md:h-8" />
                                <h1 className="text-gray-400 text-sm md:font-bold sm:text-center">Investimento em Reais:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'R$ 0,00'}</h1>
                        </div>
                        <div className="flex gap-2 items-center sm:flex-col  sm:border-l-2 sm:border-placeholder/50 sm:rounded-l-xs  sm:pl-3 sm:items-center sm:justify-center md:flex-col md:gap-0">
                            <div className="flex gap-2 justify-center items-center sm:flex-col  md:flex-col">
                                <ChartNoAxesCombined className="text-amber-400 w-5 h-5 md:w-8 md:h-8" />
                                <h1 className="text-gray-400 text-sm md:font-bold sm:text-center">Investimento em Dolar:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'$ 0,00'}</h1>
                        </div>
                        <div className="flex gap-2 items-center sm:flex-col  sm:border-l-2 sm:border-placeholder/50 sm:rounded-l-xs sm:pl-3 sm:items-center sm:justify-center md:flex-col md:gap-0">
                            <div className="flex gap-2 justify-center items-center sm:flex-col md:flex-col">
                                <Target className="text-amber-400 w-5 h-5 md:w-8 md:h-8" />
                                <h1 className="text-gray-400 text-sm md:font-bold sm:text-center">Metas:</h1>
                            </div>
                            <h1 className="text-sm text-white">{'0'}</h1>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-3 sm:justify-center sm:flex-row">
                    <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg sm:flex-1">
                        <div className="flex gap-2 items-center">
                            <div className="flex gap-2 justify-center items-center p-2 rounded-full bg-bordo-vibrante/20">
                                <User className="text-bordo-vibrante w-5 h-5" />
                            </div>
                            <h1 className="text-bordo-vibrante font-bold text-sm">Informações Pessoais</h1>
                        </div>
                        <div className="flex gap-2 items-center">
                            <User className="text-bordo-vibrante w-5 h-5" />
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
                            <CalendarDays className="text-bordo-vibrante w-5 h-5" />
                            <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.dataDeNasc ? usuario?.dataDeNasc : 'Sem Data de Nascimento'}</h1>
                        </div>
                        <div className="flex gap-2 items-center">
                            <Crown className="text-bordo-vibrante w-5 h-5" />
                            <h1 className="text-fundo-terceiro font-bold text-xs">{usuario?.plano ? usuario?.plano : 'ERRO: Plano não encontrado'}</h1>
                        </div>
                        <div className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                            <ArrowRightToLine className="text-bordo-vibrante w-5 h-5" />
                            <h1 className="text-bordo-vibrante font-bold text-sm">Editar Informações</h1>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-1 sm:justify-between">
                        <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg sm:flex-1 sm:gap-5">
                            <div className="flex gap-2 items-center">
                                <FileText className="text-bordo-vibrante w-10 h-10" />
                                <div className="flex flex-col gap">
                                    <h1 className="text-bordo-vibrante font-bold text-md">Termos e Privacidades.</h1>
                                    <h1 className="text-fundo-terceiro text-[10px]">Acesse nossos termos e politicas.</h1>
                                </div>
                            </div>
                            <div className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                                <ArrowRightToLine className="text-bordo-vibrante w-5 h-5" />
                                <h1 className="text-bordo-vibrante font-bold text-sm">Ver Termos.</h1>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 bg-fundo-principal p-3 rounded-lg sm:flex-1 sm:gap-5">
                            <div className="flex gap-2 items-center">
                                <Smartphone className="text-bordo-vibrante w-10 h-10" />
                                <div className="flex flex-col gap">
                                    <h1 className="text-bordo-vibrante font-bold text-md">Precisa de ajuda?.</h1>
                                    <h1 className="text-fundo-terceiro text-[10px]">Fale com nossa Equipe.</h1>
                                </div>
                            </div>
                            <div onClick={() => { }} className="flex border-2 border-bordo-escuro gap-2 items-center justify-center p-2 rounded-lg hover:border-bordo-vibrante hover:cursor-pointer hover:gap-3 transition-all ease-linear duration-300">
                                <Smartphone className="text-bordo-vibrante w-5 h-5" />
                                <h1 className="text-bordo-vibrante font-bold text-sm">Entre em Contato</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

'use client'

import TrueTerm from "@/components/Inputs/ComponentTrueTerm"
import { useTheme } from "@/contexts/themeMode"
import { ArrowRight, ArrowRightToLine, CalendarDays, Check, ChevronRight, FileSpreadsheet, Moon, Phone, Smartphone, Sun, User } from "lucide-react"
import { trueTerm } from "./functions/trueTerm"
import { useRouter } from "next/navigation";
import { useState } from "react"
import LoadingComponent from "@/components/loading/loading"
import ThemeToggle from "@/components/theme/BtnChangeMode"
import SaveTheme from "@/components/theme/functions/saveTheme"
import { useUser } from "@/contexts/userContext"
import { useEffect } from "react";
import InputComponente from "@/components/Inputs/inputGeral"
import Btn from "@/components/button/ButtonGeral"

export default function PageComponentTermo() {
    const [loading, setLoading] = useState(false)
    const { theme } = useTheme();
    const router = useRouter();
    const { usuario } = useUser();
    const [passos, setPassos] = useState({
        dados: true,
        termos: false,
        plano: false,
    })

    return (
        <div className="w-screen h-screen flex flex-col">
            <div className="flex flex-col pt-10 items-center h-full">
                <div className="flex items-center justify-center gap-2">
                    <img src="/assests/logo/logo3.svg" className="w-10" />
                    <h1 className="font-bold font-comfortaa text-bordo-vibrante text-3xl text-center">Eleva</h1>
                    <ThemeToggle />
                </div>
                <div className="mt-10 flex gap-2 justify-center items-center lg:hidden">
                    <div className="flex gap-5 justify-center items-center">
                        <div className="flex flex-col justify-center items-center">
                            <div className={`${passos.dados === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                {passos.dados === false ? (<h1 className="text-texto-principal font-inter">1</h1>) : (<Check className="w-5 text-white" />)}
                            </div>
                            <h1 className="text-sm font-inter">Dados</h1>
                        </div>
                        <div className="w-10 h-[2px] rounded bg-bordo-vibrante"></div>
                    </div>
                    <div className="flex gap-2 justify-center items-center">
                        <div className="flex flex-col items-center justify-center">
                            <div className={`${passos.termos === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                {passos.termos === false ? (<h1 className="text-texto-principal font-inter">2</h1>) : (<Check className="w-5 text-white" />)}
                            </div>
                            <h1 className="text-sm font-inter">Termos</h1>
                        </div>
                        <div className="w-10 h-[2px] rounded bg-bordo-vibrante"></div>
                    </div>
                    <div className="flex gap-2 justify-center items-center">
                        <div className="flex flex-col items-center justify-center">
                            <div className={`${passos.plano === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                {passos.plano === false ? (<h1 className="text-texto-principal font-inter">3</h1>) : (<Check className="w-5 text-white" />)}
                            </div>
                            <h1 className="text-sm font-inter">Planos</h1>
                        </div>
                    </div>
                </div>

                <div className={` mt-10  w-4/5 flex flex-col items-center py-3 gap-5  md:bg-fundo-principal md:rounded-lg lg:flex-row lg:py-0 lg:gap-0 lg:border-2 lg:rounded-xl lg:h-4/5 lg:border-bordo-vibrante 3xs:!flex-col`}>
                    <div className="flex flex-col gap-5 items-center justify-center lg:gap-3 lg:pl-3 lg:bg-fundo-secundario lg:h-full lg:flex-1 lg:border-r-2 lg:border-r-bordo-vibrante 3xs:w-full 3xs:border-b-2 3xs:border-b-bordo-vibrante 3xs:border-r-none">
                        <img src="/assests/icones/eleva.png" className="w-36 3xs:w-48 3xs:hidden" />
                        <div className="flex flex-col items-center gap-5 lg:gap-2 3xs:w-full 3xs:flex-row">
                            <div className="flex flex-col items-center">
                                <img src="/assests/icones/eleva.png" className="hidden w-36 3xs:w-48 3xs:flex" />
                                <h1 className="font-bold font-inter text-center text-xl text-texto-principal 3xs:hidden">Complete seu cadastro no <span className="font-bold italic font-poppins text-bordo-vibrante text-xl">Eleva!</span></h1>
                            </div>
                            <div className="">
                                <h1 className="hidden font-bold font-inter text-center text-xl text-texto-principal 3xs:flex 3xs:gap-2">Complete seu cadastro no <span className="font-bold italic font-poppins text-bordo-vibrante text-xl">Eleva!</span></h1>
                                <h1 className={`${passos.dados === false ? "flex" : 'hidden'} text-center text-sm text-placeholder font-light font-inter`}>Preencha as informações e personalize sua experiência</h1>
                                <h1 className={`${passos.dados === true && passos.termos === false ? "flex" : 'hidden'} text-center text-sm text-placeholder font-light font-inter`}>Leia os termos com atenção. Ao clicar no botão, você declara que está de acordo e aceita todos os termos e condições.</h1>
                                <h1 className={`${passos.dados === true && passos.termos === true ? "flex" : 'hidden'} text-center text-sm text-placeholder font-light font-inter`}>Escolha seu plano: O plano Free já está selecionado por padrão.</h1>
                                <div className={`${passos.dados === true && passos.termos === true ? "flex" : 'hidden'} flex flex-col gap-3 mt-5`}>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs flex-1 font-poppins text-texto-principal">Controle financeiro</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Adicionar receitas e despesas</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Acessos a recomendação de livros e cursos</h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${passos.dados === true && passos.termos === true ? "p-0" : "p-5 bg-fundo-principal"}  rounded-xl flex flex-col items-center gap-5 lg:border-l lg:border-bordo-vibrante lg:rounded-none  lg:h-4/5 lg:flex-2 lg:px-2 3xs:h-4/5 3xs:border-none 3xs:mt-6`}>
                        <div className="mt-10 hidden gap-2 justify-center items-center lg:flex lg:mt-0">
                            <div className="flex gap-5 justify-center items-center">
                                <div className="flex flex-col justify-center items-center">
                                    <div className={`${passos.dados === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                        {passos.dados === false ? (<h1 className="text-texto-principal">1</h1>) : (<Check className="w-5 text-white" />)}
                                    </div>
                                    <h1 className="text-sm font-inter">Dados</h1>
                                </div>
                                <div className="w-10 h-[2px] rounded bg-bordo-vibrante"></div>
                            </div>
                            <div className="flex gap-2 justify-center items-center">
                                <div className="flex flex-col items-center justify-center">
                                    <div className={`${passos.termos === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                        {passos.termos === false ? (<h1 className="text-texto-principal">2</h1>) : (<Check className="w-5 text-white" />)}
                                    </div>
                                    <h1 className="text-sm font-inter">Termos</h1>
                                </div>
                                <div className="w-10 h-[2px] rounded bg-bordo-vibrante"></div>
                            </div>
                            <div className="flex gap-2 justify-center items-center">
                                <div className="flex flex-col items-center justify-center">
                                    <div className={`${passos.plano === false ? 'border-2 border-bordo-vibrante' : 'bg-bordo-vibrante'} w-8 h-8 flex items-center justify-center rounded-full`}>
                                        {passos.plano === false ? (<h1 className="text-texto-principal">3</h1>) : (<Check className="w-5 text-white" />)}
                                    </div>
                                    <h1 className="text-sm font-inter">Planos</h1>
                                </div>
                            </div>
                        </div>
                        <div className={`${passos.dados === false ? 'flex' : 'hidden'} lg:mt-10 h-4/5 flex flex-col gap-5`}>
                            <div className="flex flex-col gap-3 ">
                                <h1 className="w-fit font-inter font-bold text-texto-principal">Nome Completo</h1>
                                <InputComponente width={"3xs:w-xs"} lucide={User} type={'text'} placeholder={'Digite seu nome Completo'} />
                            </div>
                            <div className="flex flex-col gap-3 w-full lg:w-fit">
                                <h1 className="w-fit font-inter font-bold text-texto-principal">Data de Nascimento</h1>
                                <InputComponente width={"3xs:w-xs"} lucide={CalendarDays} type={'date'} placeholder={'DD/MM/AAAA'} />
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="w-fit font-inter font-bold text-texto-principal">Telefone</h1>
                                <InputComponente width={"3xs:w-xs"} lucide={Smartphone} type={'number'} placeholder={'Digite seu Telefone'} />
                            </div>
                            <div className="w-full mt-5">
                                <Btn title="Salvar" lucide={ArrowRightToLine} />
                            </div>
                        </div>
                        <div className={`${passos.dados === true && passos.termos === false ? 'flex' : 'hidden'} "gap-7 overflow-y-scroll p-3 h-72 flex flex-col lg:h-full `}>
                            <div className="flex flex-col items-center justify-center gap-3 border-b-2 border-fundo-secundario">
                                <FileSpreadsheet size={80} className="text-bordo-vibrante" />
                                <h1 className="text-xl text-texto-quarto font-bold font-inter">TERMOS DE SERVIÇO</h1>
                                <h1 className="text-xs text-center text-texto-principal font-poppins">Por favor, leia atentamente nossos termos de serviço antes de continuar</h1>
                                <div className="border-b-2 border-fundo-secundario"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <CalendarDays className="text-texto-quarto" />
                                <h1 className="text-xs text-texto-quarto font-poppins">Última atualização: 22 de novembro de 2026</h1>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">1. Sobre o Eleva</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">O Eleva é uma plataforma digital de organização e gestão financeira pessoal que oferece recursos para:</span>
                                    <ul className="pl-6 flex flex-col gap-1">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Cadastro e acompanhamento de receitas e despesas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Controle de cartões de crédito e faturas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Criação e acompanhamento de orçamentos.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Definição de metas e objetivos financeiros.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Registro e acompanhamento de investimentos.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Controle e visualização do patrimônio pessoal.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Geração de gráficos, relatórios e indicadores financeiros.</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">2. Cadastro e responsabilidade do usuário</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">Para utilizar os recursos do Eleva, o usuário deverá criar uma conta e fornecer informações verdadeiras, completas e atualizadas.</span>
                                    <span className="text-texto-principal text-sm font-inter">Durante o cadastro, poderão ser solicitadas as seguintes informações:</span>
                                    <ul className="pl-6 flex flex-col gap-1">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Nome e sobrenome.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Endereço de e-mail.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Número de telefone.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Data de nascimento.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Informações necessárias para autenticação e segurança da conta.</li>
                                    </ul>
                                    <span className="text-texto-principal text-sm font-inter">O usuário é responsável por:</span>
                                    <ol className="pl-6 flex flex-col gap-1">
                                        <li className="list-decimal marker:text-texto-quarto text-xs font-poppins">Manter suas informações cadastrais atualizadas.</li>
                                        <li className="list-decimal marker:text-texto-quarto text-xs font-poppins">Proteger suas credenciais de acesso.</li>
                                        <li className="list-decimal marker:text-texto-quarto text-xs font-poppins">Não compartilhar sua conta com terceiros.</li>
                                        <li className="list-decimal marker:text-texto-quarto text-xs font-poppins">Comunicar qualquer acesso não autorizado ou atividade suspeita.</li>
                                        <li className="list-decimal marker:text-texto-quarto text-xs font-poppins">Garantir que as informações financeiras inseridas na plataforma sejam corretas.</li>
                                    </ol>
                                    <span className="text-texto-principal text-sm font-inter">O Eleva poderá suspender ou encerrar contas que apresentem indícios de fraude, utilização indevida ou violação destes termos, respeitando a legislação aplicável.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">3. Utilização da plataforma</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">O usuário compromete-se a utilizar o Eleva exclusivamente para finalidades legais e legítimas.</span>
                                    <span className="text-texto-principal text-sm font-inter">Não é permitido:</span>
                                    <ul className="pl-6">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Utilizar a plataforma para atividades fraudulentas ou ilícitas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Tentar acessar contas ou informações de outros usuários sem autorização.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Explorar vulnerabilidades ou comprometer a segurança do sistema.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Realizar engenharia reversa ou tentar obter acesso não autorizado ao código-fonte.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Utilizar recursos automatizados para prejudicar o funcionamento da plataforma.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Inserir informações falsas com a intenção de prejudicar terceiros ou o serviço.</li>
                                    </ul>
                                    <span className="text-texto-principal text-sm font-inter">O descumprimento destas condições poderá resultar na suspensão ou encerramento da conta.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">4. Informações financeiras e investimentos</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">O Eleva oferece ferramentas para registro, organização e acompanhamento de informações financeiras e investimentos.</span>
                                    <span className="text-texto-principal text-sm font-inter">É importante esclarecer que:</span>
                                    <ul className="pl-6">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">O Eleva não é uma instituição financeira.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">O Eleva não atua como corretora de valores mobiliários.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">O Eleva não realiza operações de compra ou venda de ativos em nome dos usuários.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">O Eleva não garante rentabilidade ou retorno financeiro.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">As informações e indicadores apresentados possuem finalidade informativa e organizacional.</li>
                                    </ul>
                                    <span className="text-texto-principal text-sm font-inter">Os valores dos investimentos registrados pelo usuário poderão depender de informações inseridas manualmente ou de fontes externas, quando disponíveis.</span>
                                    <span className="text-texto-principal text-sm font-inter">As cotações, conversões cambiais e estimativas patrimoniais podem apresentar diferenças em relação aos valores efetivamente praticados no mercado.</span>
                                    <span className="text-texto-principal text-sm font-inter">O usuário é responsável por suas decisões financeiras e de investimento. O Eleva não oferece garantia de resultados nem substitui a orientação de profissionais financeiros devidamente habilitados.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">5. Moedas e conversões</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">A moeda principal de referência da plataforma será o Real brasileiro (BRL).</span>
                                    <span className="text-texto-principal text-sm font-poppins">A plataforma também poderá permitir o registro de investimentos e ativos em outras moedas, incluindo o Dólar americano (USD).</span>
                                    <span className="text-texto-principal text-sm font-poppins">Quando houver conversão entre moedas, os valores poderão utilizar cotações de fontes externas e estarão sujeitos a variações cambiais.</span>
                                    <span className="text-texto-principal text-sm font-poppins">Os valores convertidos possuem finalidade de acompanhamento e organização patrimonial, não representando necessariamente valores de negociação ou liquidação.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">6. Privacidade e proteção de dados</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">O Eleva respeita a privacidade dos seus usuários e compromete-se a tratar os dados pessoais de acordo com a legislação aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).</span>
                                    <span className="text-texto-principal text-sm font-inter">As informações fornecidas poderão ser utilizadas para:</span>

                                    <ul className="pl-6">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Criar e administrar contas de usuários.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Disponibilizar as funcionalidades da plataforma.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Armazenar informações financeiras cadastradas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Garantir a segurança e autenticação das contas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Melhorar a experiência e o funcionamento do serviço.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Cumprir obrigações legais e regulatórias, quando aplicáveis.</li>
                                    </ul>
                                    <span className="text-texto-principal text-sm font-inter">O tratamento dos dados pessoais será detalhado na Política de Privacidade do Eleva, documento complementar a estes Termos de Serviço.</span>
                                    <span className="text-texto-principal text-sm font-inter">O usuário deverá consultar a Política de Privacidade para compreender como seus dados são coletados, utilizados, armazenados e protegidos.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">7. Disponibilidade e funcionamento</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-inter">O Eleva buscará manter a plataforma disponível e funcionando adequadamente.</span>
                                    <span className="text-texto-principal text-sm font-inter">Entretanto, o usuário reconhece que poderão ocorrer:</span>
                                    <ul className="pl-6">
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Manutenções programadas ou emergenciais.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Indisponibilidades temporárias.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Falhas técnicas.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Atualizações de funcionalidades.</li>
                                        <li className="list-disc marker:text-texto-quarto text-xs font-poppins">Interrupções causadas por serviços externos.</li>
                                    </ul>
                                    <span className="text-texto-principal text-sm font-inter">O Eleva não garante disponibilidade ininterrupta da plataforma.</span>
                                    <span className="text-texto-principal text-sm font-inter">Sempre que possível, serão adotadas medidas para minimizar interrupções e preservar a integridade das informações armazenadas.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">8. Responsabilidades e limitações</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">O usuário reconhece que o Eleva é uma ferramenta de organização financeira e que sua utilização depende das informações fornecidas pelo próprio usuário e, quando aplicável, por serviços externos.</span>
                                    <span className="text-texto-principal text-sm font-poppins">O Eleva não se responsabiliza por decisões financeiras tomadas exclusivamente com base nos dados registrados ou apresentados na plataforma.</span>
                                    <span className="text-texto-principal text-sm font-poppins">Também não garante a exatidão de informações provenientes de fontes externas, como cotações, indicadores e conversões cambiais.</span>
                                    <span className="text-texto-principal text-sm font-poppins">Nenhuma disposição destes termos deverá ser interpretada como exclusão de responsabilidades que não possam ser afastadas pela legislação brasileira.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">9. Propriedade intelectual</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">A marca Eleva, sua identidade visual, interface, estrutura, elementos gráficos, código-fonte e demais componentes desenvolvidos para a plataforma são protegidos pela legislação aplicável de propriedade intelectual.</span>
                                    <span className="text-texto-principal text-sm font-poppins">É proibida a reprodução, distribuição, comercialização ou utilização não autorizada desses elementos.</span>
                                    <span className="text-texto-principal text-sm font-poppins">As informações pessoais e financeiras inseridas pelo usuário permanecem relacionadas ao próprio usuário, observados os direitos e as obrigações previstos na legislação.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">10. Encerramento da conta</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">O usuário poderá solicitar o encerramento de sua conta a qualquer momento, utilizando os canais disponibilizados pelo Eleva.</span>
                                    <span className="text-texto-principal text-sm font-poppins">O encerramento da conta deverá observar as regras aplicáveis de proteção de dados e eventuais obrigações legais de retenção de informações.</span>
                                    <span className="text-texto-principal text-sm font-poppins">O Eleva também poderá restringir ou encerrar contas em situações de violação destes termos, fraude ou utilização indevida da plataforma, respeitando os direitos do usuário e a legislação vigente.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">11. Alterações nos Termos de Serviço</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">O Eleva poderá atualizar estes Termos de Serviço para refletir mudanças nas funcionalidades, nas operações da plataforma ou na legislação aplicável.</span>
                                    <span className="text-texto-principal text-sm font-poppins">Quando ocorrerem alterações relevantes, os usuários poderão ser comunicados e, quando necessário, convidados a aceitar a nova versão.</span>
                                    <span className="text-texto-principal text-sm font-poppins">A versão vigente dos termos estará disponível para consulta na plataforma.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">12. Legislação aplicável</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">Estes Termos de Serviço são regidos pelas leis da República Federativa do Brasil.</span>
                                    <span className="text-texto-principal text-sm font-poppins">Eventuais conflitos relacionados à utilização da plataforma serão tratados conforme a legislação brasileira, respeitadas as regras de competência e proteção do consumidor aplicáveis.</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className="font-bold text-texto-quarto text-xl font-inter">13. Contato</h1>
                                <div className="flex flex-col gap-3">
                                    <span className="text-texto-principal text-sm font-poppins">Caso tenha dúvidas, solicitações ou precise de esclarecimentos relacionados a estes Termos de Serviço, entre em contato pelos canais oficiais do Eleva.</span>
                                    <span className="text-texto-principal text-sm font-poppins">E-mail de contato: financaseleva@gmail.com</span>
                                    <span className="text-texto-principal text-sm font-poppins">Plataforma: Eleva</span>
                                </div>
                            </div>
                            <div className="border-b-2 border-fundo-secundario"></div>
                            <div className="flex lg:items-center lg:justify-center lg:mt-2">
                                <TrueTerm term={async () => {
                                    setLoading(true)
                                    try {
                                        await trueTerm(router, theme)
                                    } finally {
                                        setLoading(false)
                                    }
                                }} />
                                <LoadingComponent loading={loading} />
                            </div>
                        </div>
                        <div className={`${passos.dados === true && passos.termos === true ? 'flex md:grid' : 'hidden'}  flex-col gap-5 md:grid-cols-2 `}>
                            <div className="bg-fundo-secundario border-2 border-bordo-vibrante p-2 flex flex-col gap-5 rounded-xl md:m-2">
                                <div className="flex flex-col">
                                    <div className="">
                                        <h1 className="font-inter text-bordo-vibrante text-lg font-bold">Plano Basic</h1>
                                        <h1 className="font-poppins text-texto-principal text-[10px] font-normal">Acesso básico as funcionalidades da Plataforma</h1>
                                    </div>
                                    <div className="flex ">
                                        <h1 className="text-bordo-vibrante text-sm font-bold">R$ 10,00 Mês</h1>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs flex-1 font-poppins text-texto-principal">Acesso do Plano Free</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Adicionar Metas</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Adicionar cartão</h1>
                                    </div>
                                </div>
                                <div>
                                    <Btn width={"md:w-full"} title="Selecionar Plano" lucide={ChevronRight} />
                                </div>
                            </div>
                            <div className="bg-fundo-secundario  border-2 border-bordo-vibrante p-2 flex flex-col gap-5 rounded-xl md:m-2">
                                <div className="flex flex-col">
                                    <div className="">
                                        <h1 className="font-inter text-bordo-vibrante text-lg font-bold">Plano Premium</h1>
                                        <h1 className="font-poppins text-texto-principal text-[10px] font-normal">Acesso básico as funcionalidades da Plataforma</h1>
                                    </div>
                                    <div>
                                        <h1 className="text-bordo-vibrante text-sm font-bold">R$ 20,00 Mês</h1>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs flex-1 font-poppins text-texto-principal">Acesso ao Plano Basic</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Adicionar Investimentos</h1>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-fit">
                                            <div className="w-5 h-5 bg-bordo-vibrante rounded-full flex justify-center items-center">
                                                <Check className="w-3 text-white" />
                                            </div>
                                        </div>
                                        <h1 className="text-xs font-poppins text-texto-principal">Evolução de Patrimonio (Gráficos)</h1>
                                    </div>
                                </div>
                                <div>
                                    <Btn width={"md:w-full"} title="Selecionar Plano" lucide={ChevronRight} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
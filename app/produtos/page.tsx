import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import BannerCarousel from '../components/BannerCarousel';

export const metadata: Metadata = {
    title: 'Sistemas e Equipamentos de Automação Comercial | RDS SISTEMAS',
    description:
        'Sistemas DigiSat para automação comercial e equipamentos de PDV: impressoras térmicas, leitores de código de barras, gavetas de dinheiro e muito mais para o seu comércio.',
};

export default function Produtos() {
    const bannerImages = ['/banners/produtos/banner1.png'];

    const sistemas = [
        {
            imagem: '/images/produtos/sofclinicas/img1.png',
            titulo: 'SoftClínica – Sistema para clínicas e consultórios',
            resumo:
                'Sistema completo para gestão de clínicas e consultórios, com agenda integrada ao WhatsApp, documentos digitais, assinatura eletrônica e financeiro em um só lugar.',
            bullets: [
                'Agenda online com lembretes automáticos',
                'Prontuário e documentos digitais com assinatura eletrônica',
                'Financeiro e cobranças integrados',
                'Acesso via web para clínica ou consultório',
            ],
            link: '/produtos/softclinica',
        },
        {
            imagem: '/images/produtos/microempreendedor-card.jpg',
            titulo: 'Sistema MEI DigiSat',
            resumo:
                'Sistema pensado para o microempreendedor que quer organizar vendas, estoque e financeiro de forma simples.',
            bullets: [
                'Cadastros de clientes, fornecedores e produtos',
                'Controle básico de contas a pagar e a receber',
                'Registro de compras e vendas com emissão de NF-e',
                'Módulo de PDV para atendimento no balcão',
            ],
            link: '/produtos/digisat-mei',
        },
        {
            imagem: '/images/produtos/digisat-comercial-card.jpg',
            titulo: 'Sistema Comercial DigiSat',
            resumo:
                'Organiza e gerencia as rotinas do comércio com mais agilidade e produtividade.',
            bullets: [
                'Cadastros gerais e centro de custos',
                'Controle de estoque e movimentações',
                'Emissão de notas e movimentações fiscais',
                'Recebimento de parcelas pelo PDV',
            ],
            link: '/produtos/digisat-comercial',
        },
        {
            imagem: '/images/produtos/digisat-gerencial-card.jpg',
            titulo: 'Sistema Gerencial DigiSat',
            resumo:
                'Ferramenta administrativa para controle de retaguarda, frente de caixa e serviços.',
            bullets: [
                'Integração com PDV e aplicativos mobile',
                'Cadastros, financeiro e estoque unificados',
                'Módulos para posto, farmácia e restaurante',
                'Relatórios gerenciais para decisões rápidas',
            ],
            link: '/produtos/digisat-gerencial',
        },
        {
            imagem: '/images/produtos/digisat-administrador-card.jpg',
            titulo: 'Sistema Administrador DigiSat',
            resumo:
                'Sistema de gestão empresarial completo, com visão ampla da empresa e módulos setoriais.',
            bullets: [
                'Emissão de documentos fiscais e controle de matriz/filial',
                'Financeiro avançado com fluxo de caixa e balancete',
                'Módulos para posto, farmácia, restaurante, hotel e pet shop',
                'Integração com aplicativos mobile e e-commerce',
            ],
            link: '/produtos/digisat-administrador',
        },
        {
            imagem: '/images/produtos/digisat-administrador-industrial-card.jpg',
            titulo: 'Administrador Industrial DigiSat',
            resumo:
                'ERP industrial para acompanhar produção, custos e rastreabilidade em todas as etapas.',
            bullets: [
                'Controle de ordens de produção e programação',
                'Custos diretos e indiretos e simulador de custos',
                'Rastreabilidade de matérias-primas e produtos',
                'Integração com estoque, financeiro e vendas',
            ],
            link: '/produtos/digisat-administrador-industrial',
        },
        {
            imagem: '/images/produtos/digisatweb-card.jpg',
            titulo: 'DigiSatWeb – Sistema web de gestão',
            resumo:
                'Sistema de gestão 100% web para cadastros, financeiro, estoque e notas fiscais.',
            bullets: [
                'Acesso via navegador, de qualquer lugar',
                'Cadastros de pessoas, produtos e serviços',
                'Contas a receber e movimentações de conta',
                'Emissão de NF-e e NFC-e integrada ao PDV',
            ],
            link: '/produtos/digisatweb',
        },
        {
            imagem: '/images/produtos/conecta-card.jpg',
            titulo: 'Conecta DigiSat – Site e e-commerce',
            resumo:
                'Plataforma para criar site institucional e e-commerce com pagamentos e frete integrados.',
            bullets: [
                'Templates e temas personalizáveis',
                'Catálogo de produtos e loja virtual',
                'Cálculo de frete e várias formas de pagamento',
                'Integração com Facebook, WhatsApp e sistemas DigiSat',
            ],
            link: '/produtos/conecta',
        },
    ];

    return (
        <main className="w-full pt-20 md:pt-1 bg-[#020617]">
            {/* ============ BANNER CAROUSEL (FULL WIDTH) ============ */}
            <section className="w-screen">
                <BannerCarousel images={bannerImages} />
            </section>

            {/* ============ SEÇÃO 1: TÍTULO INTRODUTÓRIO ============ */}
            <section className="bg-[#021526] pt-16 md:pt-20 pb-12 md:pb-16 border-b border-[#1f2937]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        Soluções em sistemas e equipamentos para o seu negócio
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
                        Conheça os sistemas DigiSat, SoftClínica e nossas soluções
                        em equipamentos de automação comercial, pensados para dar
                        mais controle, produtividade e segurança fiscal ao seu comércio.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 2: GRID DE SISTEMAS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Sistemas para quem quer mais controle e menos complicação
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-8">
                        {sistemas.map((s, idx) => (
                            <div
                                key={idx}
                                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full"
                            >
                                <div className="w-full bg-slate-100 dark:bg-gray-900 flex items-center justify-center">
                                    <Image
                                        src={s.imagem}
                                        alt={s.titulo}
                                        width={400}
                                        height={250}
                                        className="w-full object-contain rounded-t-lg"
                                    />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                        {s.titulo}
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-400 mb-4 leading-relaxed">
                                        {s.resumo}
                                    </p>
                                    <ul className="space-y-2 mb-4">
                                        {s.bullets.map((b, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start text-gray-700 dark:text-gray-400 text-sm"
                                            >
                                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={s.link}
                                        className="mt-auto inline-block bg-blue-600 dark:bg-blue-700 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                                    >
                                        Saiba mais
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: EQUIPAMENTOS DE AUTOMAÇÃO ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Equipamentos de automação e informática
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-6">
                        Além dos sistemas de gestão, a RDS SISTEMAS também trabalha
                        com a venda de equipamentos de automação comercial e informática,
                        garantindo compatibilidade e desempenho no ponto de venda.
                    </p>
                    <ul className="space-y-2 ml-4">
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            Impressoras fiscais e não-fiscais
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            Leitores de código de barras
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            Gavetas de dinheiro
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            Computadores, monitores e terminais de atendimento
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            Equipamentos de rede e periféricos em geral
                        </li>
                    </ul>
                </div>
            </section>
        </main>
    );
}
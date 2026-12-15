import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema Administrador DigiSat - Visão completa e controle total da sua empresa | RDS SISTEMAS',
    description: 'Sistema Administrador DigiSat: gestão empresarial para empresas com matriz/filial, controle fiscal e módulos setoriais, com suporte da RDS SISTEMAS.',
    keywords: 'Sistema Administrador, DigiSat, gestão empresarial, matriz filial, controle fiscal, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema Administrador DigiSat - Visão completa e controle total da sua empresa | RDS SISTEMAS',
        description: 'Sistema Administrador DigiSat: gestão empresarial para empresas com matriz/filial, controle fiscal e módulos setoriais, com suporte da RDS SISTEMAS.',
    },
};

export default function DigisatAdministrador() {
    const recursos = [
        {
            titulo: 'Integração e visão ampla da empresa',
            itens: [
                'Emissão de documentos fiscais (NF-e, NFC-e, SAT, MFE, NFS-e, entre outros)',
                'Movimentações de entrada e saída de mercadorias',
                'Controle de vendas, serviços e ordens de serviço',
                'Integração com PDV e aplicativos mobile',
                'Relatórios gerenciais para acompanhar resultados',
            ],
        },
        {
            titulo: 'Cadastros e organização de informações',
            itens: [
                'Cadastro completo de pessoas (clientes, fornecedores, profissionais, frentistas, pacientes, etc.)',
                'Cadastro de produtos e serviços, incluindo combustíveis, medicamentos, derivados de petróleo, composições e kits',
                'Controle por grade, serial, lote e configurações específicas por segmento',
                'Cadastro de tributações municipais, estaduais e federais',
                'Tabelas de preço, promoções, relações produto/fornecedor e vendedor/cliente',
            ],
        },
        {
            titulo: 'Financeiro e fluxo de caixa',
            itens: [
                'Contas a pagar e a receber, com quitação integral ou parcial',
                'Emissão de recibos, carnês, boletos e notas promissórias',
                'Fluxo de caixa geral e por conta',
                'Centro de custos e plano de contas, com balancetes e demonstrativos',
                'Gestão de contratos, cheques e transferências entre contas',
                'Envio de boletos e cobranças por e-mail ou WhatsApp',
            ],
        },
        {
            titulo: 'Matriz e Filial',
            itens: [
                'Banco de dados integrado entre matriz e filiais',
                'Compartilhamento de cadastros, tributações, usuários e permissões',
                'Possibilidade de relatórios consolidados na matriz',
                'Visão centralizada do desempenho de todas as unidades',
            ],
        },
        {
            titulo: 'Módulos setoriais (Posto, Farmácia, Restaurante, Hotel, Pet Shop)',
            itens: [
                'Posto de combustível: cadastro de combustíveis, tanques, bombas, integração com concentradores e PDV para posto',
                'Farmácia: cadastro de medicamentos, controle por lote, SNGPC, Farmácia Popular, relatórios para Anvisa',
                'Restaurante: cardápio, pedidos, mapa de mesas, integração com iFood, autoatendimento, PDV específico para restaurante',
                'Hotel: gestão de reservas, ocupação, governança, tarefas, dashboards e integração com restaurante',
                'Pet Shop: cadastro de animais, vacinas, consultas, internações, receituário, SNGPC veterinário, ordens de serviço para pets',
            ],
        },
        {
            titulo: 'Aplicativos Mobile integrados',
            itens: [
                'Força de Vendas Mobile: pedidos, orçamentos, NF-e, consulta de estoque e financeiro, online e offline',
                'PDV Mobile: emissão de NFC-e/CF-e SAT, integração com TEF e impressoras, vendas em dispositivos móveis',
                'Posto Mobile: emissão de documentos fiscais diretamente na pista, integração com concentradores',
                'Restaurante Mobile: pedidos em mesas, autoatendimento, envio para cozinha e controle de conta',
                'Serviços de Quarto: gestão de limpeza, manutenção e consumos em hotéis',
            ],
        },
    ];

    const indicados = [
        'Possuem várias áreas ou setores e precisam integrar tudo em uma única solução',
        'Trabalham com matriz e filiais e querem consolidar informações',
        'Exigem maior controle financeiro, fiscal e operacional',
        'Atuam em segmentos com necessidades específicas (posto, farmácia, restaurante, hotel, pet shop)',
        'Estão em fase de crescimento e precisam de uma base sólida de gestão',
    ];

    const beneficios = [
        'Maior produtividade e menos retrabalho nas rotinas internas',
        'Processos padronizados e organizados entre setores',
        'Conformidade com as exigências fiscais e regulatórias',
        'Informações gerenciais confiáveis para apoiar decisões estratégicas',
        'Redução de custos por meio de melhor controle de compras, estoque e despesas',
        'Maior capacidade de crescimento com base em dados e indicadores',
    ];

    const servicosRDS = [
        'Análise da estrutura da sua empresa e dos processos atuais',
        'Definição dos módulos e integrações mais adequados ao seu cenário',
        'Parametrização e configuração do sistema, incluindo tributações e cadastros principais',
        'Treinamento direcionado por área (caixa, financeiro, estoque, gestão, etc.)',
        'Suporte remoto contínuo para dúvidas, ajustes e evolução do uso',
    ];

    return (
        <main className="w-full">
            {/* HERO */}
            <section className="bg-slate-50 dark:bg-slate-900 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Sistema Administrador DigiSat
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Visão completa e controle total da sua empresa
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O Sistema Administrador DigiSat foi desenvolvido para potencializar a gestão da sua empresa e oferecer uma visão ampla de todas as áreas do negócio. Com ele, você integra setores, aumenta a produtividade, melhora o compliance e passa a tomar decisões com base em dados confiáveis.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                A solução permite emitir documentos fiscais, controlar movimentações de entrada e saída, organizar o financeiro, acompanhar fluxo de caixa, gerenciar matriz e filiais, além de contar com módulos específicos para segmentos como posto de combustível, farmácia, restaurante, hotel, pet shop e integração com aplicativos mobile.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o Sistema Administrador com a RDS SISTEMAS, você conta com implantação, parametrização e suporte para usar o sistema de forma completa no dia a dia.
                            </p>
                            <Link
                                href="/contato"
                                className="inline-flex items-center justify-center bg-blue-600 dark:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                            >
                                Falar com a RDS SISTEMAS
                            </Link>
                        </div>
                        <div className="relative w-full h-96 lg:h-96 bg-gradient-to-br from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-900 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                            <Image
                                src="/images/produtos/digisat-administrador-hero.svg"
                                alt="Equipe em escritório olhando gráficos"
                                fill
                                className="object-contain p-8"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* O QUE É */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        O sistema de gestão para quem precisa enxergar o negócio como um todo
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O Sistema Administrador DigiSat é um sistema de gestão empresarial robusto, pensando para empresas que precisam controlar diversas áreas em uma única plataforma. Ele conecta vendas, estoque, financeiro, fiscal, serviços e módulos setoriais, permitindo acompanhar a performance da empresa em tempo real.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com ele, você simplifica processos, reduz retrabalho e garante que as informações circulem de forma eficiente entre os setores, facilitando decisões estratégicas e operacionais.
                        </p>
                    </div>
                </div>
            </section>

            {/* RECURSOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do Sistema Administrador DigiSat
                    </h2>
                    <div className="space-y-12">
                        {recursos.map((r, idx) => (
                            <div key={idx} className="border-b border-gray-200 dark:border-gray-800 pb-12 last:border-b-0">
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                    {r.titulo}
                                </h3>
                                <ul className="space-y-3">
                                    {r.itens.map((item, i) => (
                                        <li key={i} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INDICADOS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Para quais empresas o Sistema Administrador é ideal?
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        O Sistema Administrador DigiSat é indicado para empresas que:
                    </p>
                    <ul className="space-y-3 ml-4">
                        {indicados.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* BENEFÍCIOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Benefícios para a gestão e os resultados da sua empresa
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Ao adotar o Sistema Administrador DigiSat com a RDS SISTEMAS, sua empresa ganha:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {beneficios.map((b, i) => (
                            <li key={i} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-6 h-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 text-sm font-bold">
                                    ✓
                                </span>
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* POR QUE RDS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: especialista na implantação do Sistema Administrador
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-4xl">
                        A implantação de um sistema robusto como o Administrador exige planejamento e acompanhamento próximo. Por isso, ao contratar com a RDS SISTEMAS, você conta com:</p>
                    <ul className="space-y-3 mb-8">
                        {servicosRDS.map((s, i) => (
                            <li key={i} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{s}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* VÍDEO DEMO */}
            <section id="video-demo" className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Veja o Sistema Administrador DigiSat na prática
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-12 leading-relaxed max-w-3xl">
                        Assista a uma apresentação do Sistema Administrador DigiSat e veja como a plataforma ajuda na rotina de seu comércio.
                    </p>

                    <div
                        className="relative w-full overflow-hidden rounded-lg shadow-lg"
                        style={{ paddingBottom: '56.25%' }}
                    >
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/63TkgJt0axU"
                            title="Demonstração Sistema Administrador DigiSat"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            </section>

            {/* CTA FINAL */}
            <section className="py-16 md:py-20 bg-blue-600 dark:bg-blue-700">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Quer dar um passo a mais na gestão da sua empresa?
                    </h2>
                    <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                        Se você precisa de um sistema de gestão empresarial completo, que integre todas as áreas da sua empresa e ofereça uma visão ampla do negócio, o Sistema Administrador DigiSat, com implantação da RDS SISTEMAS, é a escolha certa.
                    </p>
                    <Link
                        href="/contato"
                        className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                        Falar com a RDS SISTEMAS
                    </Link>
                </div>
            </section>
        </main>
    );
}
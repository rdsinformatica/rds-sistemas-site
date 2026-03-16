import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema Administrador Industrial DigiSat - Gestão completa para pequenas e médias indústrias',
    description: 'Administrador Industrial DigiSat: ERP para indústrias com foco em produção, custos, rastreabilidade e integração total. Revenda autorizada RDS SISTEMAS.',
    keywords: 'Administrador Industrial, DigiSat, ERP industrial, gestão de produção, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema Administrador Industrial DigiSat - Gestão completa para pequenas e médias indústrias',
        description: 'Administrador Industrial DigiSat: ERP para indústrias com foco em produção, custos, rastreabilidade e integração total.',
    },
};

export default function DigisatAdministradorIndustrial() {
    const recursos = [
        {
            titulo: 'Visão geral da produção e custos',
            itens: [
                'Módulo de custos diretos e indiretos',
                'Cálculo de custo de produção e formação de preço',
                'Simulador de custos para análise de cenários',
                'Acompanhamento de resultados da produção',
                'Geração de registros para obrigações fiscais como Bloco K',
            ],
        },
        {
            titulo: 'Cadastros e estrutura de produtos',
            itens: [
                'Cadastro de produtos produzidos com ficha técnica completa',
                'Cadastro de matérias-primas, insumos e componentes',
                'Montagem e desmontagem de composições',
                'Controle por lote, série, grade e unidades de medida',
                'Definição de índices de custo e preço',
            ],
        },
        {
            titulo: 'Ordens de produção e programação',
            itens: [
                'Geração de ordens a partir de orçamentos ou pedidos',
                'Controle de etapas e fases de produção',
                'Reserva de insumos e timeline de produção',
                'Registro de interrupções e reprogramações',
                'Relatórios de produção e verificação de itens em falta',
            ],
        },
        {
            titulo: 'Controle de qualidade e rastreabilidade',
            itens: [
                'Rastreabilidade de materiais e produtos por lote/serie',
                'Gestão da qualidade de materiais, processos e produtos',
                'Registro de ocorrências, ajustes e resultados',
                'Histórico de produção para consultas futuras',
            ],
        },
        {
            titulo: 'Aplicativos mobile e coleta de dados',
            itens: [
                'APP Coletor de Dados para leitura de código de barras',
                'APP Força de Vendas Mobile para pedidos e orçamentos',
                'APP PDV Mobile para emissão de NFC-e/CF-e SAT',
                'Integração com impressoras, TEF, balanças e equipamentos',
                'Mobilidade para equipes de produção, vendas e logística',
            ],
        },
    ];

    const modulosEspecificos = [
        'Módulo de Custos Diretos e Indiretos',
        'Módulo Indústria (fases de produção, mão de obra, jornadas, estoques físicos, encargos sociais)',
        'Orçamento para produtos personalizados',
        'Programação de produção',
        'Simulador de custos',
        'Integração com aplicativos: Coletor de Dados, Força de Vendas Mobile, PDV Mobile',
    ];

    const indicados = [
        'Pequenas e médias indústrias que produzem, montam ou transformam produtos',
        'Indústrias que precisam acompanhar o ciclo de vida dos materiais em várias etapas',
        'Empresas que desejam controlar melhor custos de fabricação e margens',
        'Negócios que precisam cumprir prazos de produção e entrega com mais previsibilidade',
        'Indústrias que buscam integrar produção, estoque, vendas, financeiro e fiscal',
    ];

    const beneficios = [
        'Eliminação de retrabalhos e maior padronização de processos',
        'Mais eficiência e agilidade na programação e execução da produção',
        'Controle mais preciso dos custos de fabricação',
        'Capacidade de atender clientes dentro dos prazos combinados',
        'Rastreabilidade dos materiais e produtos em todas as fases',
        'Maior confiabilidade dos dados para decisões estratégicas e operacionais',
    ];

    const servicosRDS = [
        'Análise da estrutura da sua indústria e dos processos atuais',
        'Definição dos módulos e integrações conforme o tipo de produção',
        'Parametrização do sistema, incluindo cadastros, custos, fichas técnicas e etapas',
        'Treinamento da equipe de produção, estoque, PCP, financeiro e gestão',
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
                                Sistema Administrador Industrial DigiSat
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Gestão completa para pequenas e médias indústrias
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O Sistema Administrador Industrial DigiSat é um sistema de gestão empresarial desenvolvido especialmente para o setor industrial. Ele unifica os diversos processos de trabalho em uma plataforma completa, permitindo o acompanhamento detalhado de toda a cadeia de produção, do recebimento de matérias-primas à expedição dos produtos acabados.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Voltado para pequenas e médias indústrias, o Administrador Industrial controla e rastreia o ciclo de vida dos materiais em todas as suas fases de produção, garantindo organização, controle, centralização das informações e suporte à tomada de decisão com alto grau de precisão.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o Administrador Industrial com a RDS SISTEMAS, você conta com implantação, parametrização e suporte para aplicar o sistema à realidade da sua fábrica.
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
                                src="/images/produtos/digisat-administrador-industrial-hero.svg"
                                alt="Chão de fábrica com telas e gestão"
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
                        O ERP industrial que integra produção e gestão
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O Sistema Administrador Industrial reúne todos os módulos do Sistema Administrador e Comercial, somados a recursos específicos para o ambiente fabril. É indicado para indústrias que precisam de organização, controle e centralização das informações, fazendo com que os dados circulem de forma eficiente entre os setores.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com ele, é possível:
                        </p>
                        <ul className="space-y-3 ml-4">
                            {[
                                'Acompanhar a produção por etapas e status',
                                'Planejar o que, quando e como produzir',
                                'Gerenciar custos diretos e indiretos',
                                'Controlar o uso de materiais, mão de obra e recursos',
                                'Garantir prazos de entrega e qualidade na fabricação',
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Tudo isso com uma visão integrada da empresa, ligando produção, estoques, financeiro, vendas e logística.
                        </p>
                    </div>
                </div>
            </section>

            {/* RECURSOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do Administrador Industrial DigiSat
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

            {/* MODULOS ESPECIFICOS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Módulos que atendem às necessidades da indústria
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        Além dos módulos padrão de gestão (cadastros, financeiro, movimentações, PDV, relatórios, etc.), o Sistema Administrador Industrial conta com módulos específicos para a rotina fabril, como:
                    </p>
                    <ul className="space-y-3 ml-4">
                        {modulosEspecificos.map((item, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* PARA QUEM */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Para quais indústrias o Administrador Industrial é ideal?
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        O Sistema Administrador Industrial DigiSat é indicado para:
                    </p>
                    <ul className="space-y-3 ml-4">
                        {indicados.map((item, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* BENEFICIOS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Benefícios para a gestão da produção e dos resultados
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Ao adotar o Sistema Administrador Industrial DigiSat com a RDS SISTEMAS, sua indústria ganha:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {beneficios.map((b, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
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
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: implantação e suporte para o Administrador Industrial
                    </h2>
                    <ul className="space-y-3 mb-8">
                        {servicosRDS.map((s, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400" />
                                <span className="ml-3">{s}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* VÍDEO DEMO */}
            <section id="video-demo" className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Veja o NOME-DO-SOFTWARE na prática
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-12 leading-relaxed max-w-3xl">
                        Assista a uma apresentação do NOME-DO-SOFTWARE e veja como a plataforma ajuda na rotina de CLIENTES-ALVO.
                    </p>

                    <div
                        className="relative w-full overflow-hidden rounded-lg shadow-lg"
                        style={{ paddingBottom: '56.25%' }}
                    >
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/ID-DO-VIDEO-NOME-DO-SOFTWARE"
                            title="Demonstração NOME-DO-SOFTWARE"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            </section>

            {/* CTA FINAL */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Pronto para implementar o Sistema Administrador Industrial DigiSat?
                    </h2>

                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você precisa de um sistema de gestão industrial completo, o Sistema Administrador Industrial DigiSat, com implantação e suporte da RDS SISTEMAS, é a solução ideal. Entre em contato para uma demonstração personalizada.
                    </p>

                    <Link
                        href="/contato"
                        className="inline-block bg-white text-blue-600 dark:bg-gray-100 dark:text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 dark:hover:bg-gray-200 transition-colors"
                    >
                        Falar com a RDS SISTEMAS
                    </Link>
                </div>
            </section>
        </main>
    );
}


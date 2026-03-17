import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema MEI DigiSat - Gestão Simples para Microempreendedores | RDS SISTEMAS',
    description: 'Sistema MEI DigiSat: solução de gestão para microempreendedores, com controle de vendas, estoque e finanças em um único sistema.',
    keywords: 'Sistema MEI, DigiSat, microempreendedor, gestão PDV, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema MEI DigiSat - Gestão Simples para Microempreendedores | RDS SISTEMAS',
        description: 'Sistema MEI DigiSat: solução de gestão para microempreendedores, com controle de vendas, estoque e finanças em um único sistema.',
    },
};

export default function DigisatMEI() {
    const recursos = [
        {
            titulo: 'Cadastros organizados',
            subtitulos: [
                'Cadastro centralizado de clientes, fornecedores e produtos',
                'Suporte a CNPJ e controle de limite de crédito',
                'Controle de administradoras de cartão e unidades de medida',
                'Cadastro de produtos com código de barras e fotos',
            ],
        },
        {
            titulo: 'Controle financeiro simples',
            subtitulos: [
                'Contas a pagar e a receber de forma organizada',
                'Registro de quitação total ou parcial de parcelas',
                'Emissão de recibos, inclusive por e-mail ou WhatsApp',
                'Replicação de parcelas quando necessário',
            ],
        },
        {
            titulo: 'Movimentação de entrada',
            subtitulos: [
                'Importação de XML da nota de compra',
                'Registro de notas de compra e NF-e de entrada',
                'Entrada de produtos com controle de quantidade',
                'Compartilhamento da NF-e via WhatsApp',
            ],
        },
        {
            titulo: 'Movimentação de saída e vendas',
            subtitulos: [
                'Emissão de NF-e, nota de venda e nota de devolução',
                'Emissão de carnê a partir da nota de saída',
                'Envio de NF-e por e-mail ou WhatsApp',
            ],
        },
        {
            titulo: 'PDV (Ponto de Venda) integrado',
            subtitulos: [
                'Registro de saída com emissão de comprovante',
                'Recebimento de parcelas pelo PDV',
                'Integração com balança, leitor de código de barras e impressora',
            ],
        },
    ];

    const beneficios = [
        'Deixa de depender apenas de cadernos e planilhas soltas',
        'Passa a ter um histórico organizado de clientes, fornecedores e produtos',
        'Acompanha melhor suas vendas e entradas de mercadorias',
        'Facilita o controle de contas a pagar e a receber',
        'Se prepara melhor para a declaração anual do MEI, com informações registradas ao longo do ano',
    ];

    const servicosRDS = [
        'Entendimento da sua atividade como MEI (tipo de comércio ou serviço)',
        'Orientação na configuração inicial do sistema',
        'Apoio no cadastro inicial de produtos e clientes, quando necessário',
        'Treinamento básico para que você saiba usar o sistema no dia a dia',
        'Suporte remoto para dúvidas e ajustes',
    ];

    const tiosoDeMEI = [
        'Microempreendedores individuais que querem registrar melhor suas vendas e despesas',
        'Pequenos comércios (lojinhas, prestadores de serviços, pequenos mercados, salões, etc.) que precisam de controle básico de estoque',
        'MEIs que querem se organizar para declarar o faturamento anual sem dor de cabeça',
    ];

    return (
        <main className="w-full">
            {/* ============ SEÇÃO 1: HERO ============ */}
            <section className="bg-slate-50 dark:bg-slate-900 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Coluna esquerda - Texto */}
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Sistema MEI DigiSat
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Gestão simples para microempreendedores
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O Sistema MEI da DigiSat foi desenvolvido especialmente para o microempreendedor individual que deseja ter mais controle do seu negócio, sem complicação. Com ele, você organiza cadastros, vendas, estoque e finanças de forma simples e rápida, mantendo tudo pronto para cumprir suas obrigações, como a declaração anual de faturamento do MEI.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o Sistema MEI com a RDS SISTEMAS, você conta com orientação, implantação e suporte para usar o sistema no dia a dia com segurança.
                            </p>

                            {/* Botão */}
                            <Link
                                href="/contato"
                                className="inline-flex items-center justify-center bg-blue-600 dark:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                            >
                                Falar com a RDS SISTEMAS
                            </Link>
                        </div>

                        {/* Coluna direita - Imagem */}
                        <div className="relative w-full h-96 lg:h-96 bg-gradient-to-br from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-900 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                            <Image
                                src="/images/produtos/digisat-mei-hero.svg"
                                alt="Sistema MEI - Microempreendedor em ambiente corporativo"
                                fill
                                className="object-contain p-8"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 2: PARA QUEM É ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Pensado para o microempreendedor que quer sair do papel
                    </h2>

                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O Sistema MEI é ideal para:
                        </p>

                        <ul className="space-y-3 mb-8">
                            {tiosoDeMEI.map((tipo, index) => (
                                <li
                                    key={index}
                                    className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                                >
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    <span>{tipo}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com uma solução focada em simplicidade, você não precisa entender de tecnologia ou de contabilidade para começar a usar.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: PRINCIPAIS RECURSOS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos para o dia a dia do seu MEI
                    </h2>

                    <div className="space-y-12">
                        {recursos.map((recurso, index) => (
                            <div key={index} className="border-b border-gray-200 dark:border-gray-800 pb-12 last:border-b-0">
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                    {recurso.titulo}
                                </h3>

                                <ul className="space-y-3">
                                    {recurso.subtitulos.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                                        >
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

            {/* ============ SEÇÃO 4: BENEFÍCIOS ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Mais controle do seu MEI, com menos esforço
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Com o Sistema MEI, você:
                    </p>

                    <ul className="space-y-3">
                        {beneficios.map((beneficio, index) => (
                            <li
                                key={index}
                                className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                            >
                                <span className="inline-block w-6 h-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 text-sm font-bold">
                                    ✓
                                </span>
                                <span>{beneficio}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mt-8">
                        O resultado é mais segurança sobre o que entra e sai do negócio, com uma ferramenta feita sob medida para a realidade do microempreendedor.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 5: POR QUE RDS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Não é só o sistema: é a parceria no dia a dia
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-4xl">
                        Ao contratar o Sistema MEI da DigiSat com a RDS SISTEMAS, você não recebe apenas um software. Você conta com um parceiro para ajudar na adaptação do sistema ao seu negócio:
                    </p>

                    <ul className="space-y-3 mb-8">
                        {servicosRDS.map((servico, index) => (
                            <li
                                key={index}
                                className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                            >
                                <span className="inline-block w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 text-sm font-bold">
                                    {index + 1}
                                </span>
                                <span>{servico}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                        Nosso objetivo é fazer com que o sistema realmente funcione na prática, ajudando você a ter mais controle e visão do seu negócio.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 6: VÍDEO DEMO ============ */}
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

            {/* ============ SEÇÃO 7: CTA FINAL ============ */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Organize o seu MEI com a ajuda da RDS SISTEMAS
                    </h2>

                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você é microempreendedor individual e quer ter mais controle sobre suas vendas, compras e finanças, o Sistema MEI da DigiSat, com implantação e suporte da RDS SISTEMAS, é uma excelente opção. Entre em contato para entender como o sistema pode ser aplicado no seu tipo de negócio e receba uma proposta personalizada.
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

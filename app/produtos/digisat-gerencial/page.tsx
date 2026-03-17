import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema Gerencial DigiSat - Gestão completa para empresas em crescimento | RDS SISTEMAS',
    description: 'Sistema Gerencial DigiSat: ferramenta administrativa para comércios em rede, com retaguarda, frente de caixa e serviços integrados.',
    keywords: 'Sistema Gerencial, DigiSat, gestão comercial, PDV, retaguarda, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema Gerencial DigiSat - Gestão completa para empresas em crescimento | RDS SISTEMAS',
        description: 'Sistema Gerencial DigiSat: ferramenta administrativa para comércios em rede, com retaguarda, frente de caixa e serviços integrados.',
    },
};

export default function DigisatGerencial() {
    const recursos = [
        {
            titulo: 'Cadastros e organização de dados',
            itens: [
                'Cadastro de pessoas (clientes, fornecedores, etc.), com consulta por CNPJ',
                'Controle de crédito e limite por cliente',
                'Cadastro de produtos e serviços com múltiplos tipos (combustíveis, medicamentos, derivados de petróleo, entre outros)',
                'Organização em grupos, grades, marcas e tabelas de preço',
                'Recursos de CRM para acompanhamento de clientes e pós-venda',
            ],
        },
        {
            titulo: 'Financeiro e controle de caixa',
            itens: [
                'Contas a pagar e a receber',
                'Emissão de recibos, carnês, boletos e notas promissórias',
                'Fluxo de caixa por conta e visão consolidada',
                'Centro de custos e plano de contas',
                'Renegociação de parcelas e envio de notificações de cobrança por e-mail ou WhatsApp',
            ],
        },
        {
            titulo: 'Funcionalidades de PDV e frente de caixa',
            itens: [
                'Emissão de cupom fiscal, NF-e, NFC-e, SAT e MFE',
                'Integração com balanças, TEF e equipamentos de automação',
                'Recebimento de parcelas, integral ou parcial',
                'Importação de pré-venda e DAV no PDV',
                'Recursos específicos para segmentos como farmácia, posto de combustível e restaurante',
            ],
        },
        {
            titulo: 'Movimentações de entrada e saída',
            itens: [
                'Registro de pedidos de compra e importação de XML de notas de compra',
                'Notas de entrada, devolução, produtor rural e importação',
                'Movimentações de saída com pré-venda, pedidos, ordens de serviço e NF-e',
                'Compartilhamento de documentos fiscais em PDF e envio por WhatsApp',
                'Relatórios para acompanhar entradas e saídas com mais precisão',
            ],
        },
    ];

    const modulos = [
        'Postos de combustível: controle de abastecimentos, tanques, bombas e integração com concentradores',
        'Farmácias: cadastro de medicamentos, controle por lote, integração com SNGPC e programas como Farmácia Popular',
        'Restaurantes: cardápio, pedidos, mesas, integração com iFood e recursos para atendimento em salão',
        'Outros segmentos: funcionalidades adaptadas para diferentes tipos de comércio que exigem controles específicos',
    ];

    const beneficios = [
        'Visão mais ampla e integrada da operação',
        'Processos mais organizados e padronizados',
        'Ganho real de produtividade da equipe',
        'Informações confiáveis para apoiar decisões rápidas e corretas',
        'Maior controle sobre vendas, estoque e finanças',
        'Diferencial competitivo com uso de tecnologia de gestão de última geração',
    ];

    const servicosRDS = [
        'Entendemos a estrutura da sua empresa e as rotinas atuais',
        'Ajudamos a configurar cadastros, módulos e parâmetros iniciais',
        'Oferecemos treinamento para a equipe administrativa e para o pessoal do caixa',
        'Prestamos suporte remoto para dúvidas, ajustes e melhorias contínuas',
    ];

    return (
        <main className="w-full">
            {/* HERO */}
            <section className="bg-slate-50 dark:bg-slate-900 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Sistema Gerencial DigiSat
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Gestão completa para empresas em crescimento
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O Sistema Gerencial DigiSat é uma poderosa ferramenta administrativa para empresas que precisam ir além do controle básico. Ele integra retaguarda, frente de caixa e serviços, fornecendo as informações necessárias para conduzir o negócio com mais eficiência, praticidade e precisão.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Voltado para comércios em geral, especialmente para quem trabalha em rede, o Sistema Gerencial ajuda a padronizar processos, melhorar a produtividade da equipe e garantir dados mais assertivos para a tomada de decisão.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o Sistema Gerencial com a RDS SISTEMAS, você conta com implantação, configuração e suporte para usar todo esse potencial no dia a dia da sua empresa.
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
                                src="/images/produtos/digisat-gerencial-hero.svg"
                                alt="Gestor olhando gráficos em monitor"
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
                        O cérebro administrativo da sua empresa
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O Sistema Gerencial DigiSat foi desenvolvido para tornar a gestão da empresa mais prática e eficiente. Ele centraliza cadastros, movimentações, financeiro, frente de caixa e serviços em uma única solução, oferecendo uma visão completa da operação.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com ele, você consegue acompanhar com mais clareza:
                        </p>
                        <ul className="space-y-3 ml-4">
                            {[
                                'O desempenho das vendas',
                                'O comportamento do estoque',
                                'A saúde financeira do negócio',
                                'As operações da frente de caixa e serviços',
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            É uma solução ideal para empresas que cresceram e precisam de uma gestão mais estruturada e profissional.
                        </p>
                    </div>
                </div>
            </section>

            {/* RECURSOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do Sistema Gerencial DigiSat
                    </h2>
                    <div className="space-y-12">
                        {recursos.map((recurso, index) => (
                            <div key={index} className="border-b border-gray-200 dark:border-gray-800 pb-12 last:border-b-0">
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                    {recurso.titulo}
                                </h3>
                                <ul className="space-y-3">
                                    {recurso.itens.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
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

            {/* MODULOS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Módulos específicos para diferentes segmentos
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        O Sistema Gerencial DigiSat oferece módulos adicionais para atender as necessidades de segmentos específicos, como:
                    </p>
                    <ul className="space-y-3 ml-4">
                        {modulos.map((mod, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{mod}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* BENEFICIOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Benefícios para a gestão e o dia a dia do negócio
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Ao adotar o Sistema Gerencial DigiSat com a RDS SISTEMAS, sua empresa ganha:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {beneficios.map((ben, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-6 h-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 text-sm font-bold">
                                    ✓
                                </span>
                                <span>{ben}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* POR QUE RDS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: parceira na implantação do Sistema Gerencial
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-4xl">
                        A RDS SISTEMAS não apenas revende o Sistema Gerencial DigiSat. Nós atuamos como parceiros no processo de implantação e uso do sistema:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {servicosRDS.map((serv, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                <span>{serv}</span>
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
            <section className="py-16 md:py-20 bg-blue-600 dark:bg-blue-700">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Pronto para elevar a gestão da sua empresa a outro nível?
                    </h2>
                    <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                        Se você precisa de um sistema mais completo para administrar a sua empresa, integrar retaguarda, frente de caixa e finanças, o Sistema Gerencial DigiSat, com implantação da RDS SISTEMAS, é a solução ideal.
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
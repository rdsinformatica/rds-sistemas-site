import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema DigiSatWeb - Gestão web para empresas que querem crescer | RDS SISTEMAS',
    description: 'DigiSatWeb: sistema 100% web para controlar tarefas administrativas, estoque e finanças em empresas que querem operar de qualquer lugar.',
    keywords: 'DigiSatWeb, sistema web, gestão online, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema DigiSatWeb - Gestão web para empresas que querem crescer | RDS SISTEMAS',
        description: 'DigiSatWeb: sistema 100% web para controlar tarefas administrativas, estoque e finanças em empresas que querem operar de qualquer lugar.',
    },
};

export default function DigisatWeb() {
    const recursos = [
        {
            titulo: 'Cadastros',
            itens: [
                'Cadastro de pessoas (clientes, fornecedores, etc.), com consulta por CNPJ',
                'Cadastro de produtos e serviços, com tributações estaduais e federais',
                'Cadastro de grupos, marcas e categorias',
                'Cadastro de usuários e perfis de acesso',
            ],
        },
        {
            titulo: 'Financeiro',
            itens: [
                'Contas a receber',
                'Movimentações de contas',
                'Centro de custos',
                'Plano de contas',
            ],
        },
        {
            titulo: 'Movimentações de entrada',
            itens: [
                'Importação de notas de compra por XML',
                'Registro de notas de entrada',
                'Consulta de notas do CNPJ (manifestação do destinatário)',
                'Fatores de conversão, quando necessário',
            ],
        },
        {
            titulo: 'Movimentações de saída e PDV Web',
            itens: [
                'Movimentação de saída com emissão de NF-e',
                'Integração com PDV para emissão de NFC-e',
                'Registro de vendas e controle de estoque associado',
                'Emissão de cupons fiscais para o cliente',
            ],
        },
        {
            titulo: 'Recursos auxiliares',
            itens: [
                'Dashboard com visão geral dos dados',
                'Portal do contador, para facilitar o envio de informações fiscais',
                'Geração de arquivos Sintegra e SPED Fiscal',
                'Controle de turnos e outras funções auxiliares',
            ],
        },
    ];

    const beneficiosWeb = [
        'Acesso de qualquer lugar, via navegador, com internet',
        'Menos preocupação com instalação e manutenção em cada computador',
        'Atualizações centralizadas, sem interromper a rotina da empresa',
        'Possibilidade de acompanhar o negócio mesmo fora da empresa',
        'Ambiente mais ágil e dinâmico para o dia a dia das rotinas administrativas',
    ];

    const indicados = [
        'Desejam uma solução de gestão simples e acessível via web',
        'Precisam controlar cadastros, estoque, vendas e financeiro de forma integrada',
        'Querem emitir notas e cupons fiscais sem complicações',
        'Buscam mais agilidade e organização nas tarefas administrativas',
    ];

    const servicosRDS = [
        'Entender a realidade da sua empresa e suas necessidades de gestão',
        'Ajudar na configuração inicial de cadastros e parâmetros',
        'Oferecer treinamento para o uso do sistema no dia a dia',
        'Prestar suporte remoto para dúvidas e ajustes',
    ];

    return (
        <main className="w-full">
            {/* HERO */}
            <section className="bg-slate-50 dark:bg-slate-900 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Sistema DigiSatWeb
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Gestão web para empresas que querem crescer
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O DigiSatWeb é um sistema de gestão 100% web, voltado para empresas que buscam agilidade, versatilidade e aumento dos lucros. Com ele, você controla as tarefas administrativas com qualidade, através de uma interface intuitiva e amigável, sem a complexidade de sistemas pesados.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                A solução oferece controle de notas e cupons fiscais, financeiro, cadastros, estoque e outros recursos essenciais para o dia a dia, em um ambiente dinâmico e rápido, focado em resultados.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o DigiSatWeb com a RDS SISTEMAS, você conta com implantação, parametrização e suporte para utilizar o sistema de forma eficiente na sua empresa.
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
                                src="/images/produtos/digisatweb-hero.svg"
                                alt="Pessoa usando notebook com dashboard web"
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
                        Um sistema de gestão web para o dia a dia da sua empresa
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O DigiSatWeb é uma solução online pensada para empresas que querem profissionalizar a gestão sem complicação. Por ser web, você não precisa se preocupar com instalações complexas em cada máquina: basta acessar pelo navegador para ter à disposição os principais controles do seu negócio.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com uma interface simples e amigável, o DigiSatWeb ajuda a:
                        </p>
                        <ul className="space-y-3 ml-4">
                            {[
                                'Organizar cadastros de pessoas, produtos e serviços',
                                'Controlar o fluxo financeiro',
                                'Registrar entradas e saídas de mercadorias',
                                'Emitir notas e cupons fiscais',
                                'Acompanhar o desempenho da empresa de forma prática',
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* RECURSOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do DigiSatWeb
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

            {/* BENEFÍCIOS WEB */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Vantagens de uma solução 100% web
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Ao utilizar o DigiSatWeb, sua empresa se beneficia das características de uma solução web moderna:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {beneficiosWeb.map((b, i) => (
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

            {/* INDICADOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Para quais empresas o DigiSatWeb é ideal?
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        O DigiSatWeb é indicado para empresas que:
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

            {/* POR QUE RDS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: implantação e suporte para o DigiSatWeb
                    </h2>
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
                        Quer testar uma solução web para a gestão da sua empresa?
                    </h2>
                    <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                        Se você está em busca de um sistema de gestão web, simples e completo, para controlar cadastros, estoque, vendas, finanças e notas fiscais, o DigiSatWeb, com implantação da RDS SISTEMAS, é uma excelente escolha.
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
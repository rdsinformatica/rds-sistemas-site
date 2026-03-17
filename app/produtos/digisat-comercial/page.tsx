import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sistema Comercial DigiSat - Organização e Agilidade para o Comércio | RDS SISTEMAS',
    description: 'Sistema Comercial DigiSat: gestão para comércios com controle de estoque, PDV, vendas e financeiro, ideal para lojas e varejistas.',
    keywords: 'Sistema Comercial, DigiSat, PDV, controle de estoque, gestão comercial, RDS SISTEMAS',
    openGraph: {
        title: 'Sistema Comercial DigiSat - Organização e Agilidade para o Comércio | RDS SISTEMAS',
        description: 'Sistema Comercial DigiSat: gestão para comércios com controle de estoque, PDV, vendas e financeiro, ideal para lojas e varejistas.',
    },
};

export default function DigisatComercial() {
    const recursos = [
        {
            titulo: 'Cadastros e organização de dados',
            itens: [
                'Cadastro de pessoas (clientes, fornecedores, etc.)',
                'Cadastro de produtos e serviços com detalhes completos',
                'Cadastro de grupos, marcas e categorias',
                'Definição de centro de custos, tabelas de preço e formas de pagamento',
            ],
        },
        {
            titulo: 'Controle de estoque e movimentações',
            itens: [
                'Movimentação de entrada de mercadorias',
                'Movimentação de saída com vínculo às vendas',
                'Ajuste de estoque quando necessário',
                'Relatórios básicos para entender o giro de produtos',
            ],
        },
        {
            titulo: 'Emissão de documentos e movimentações fiscais',
            itens: [
                'Emissão de notas de venda e notas de devolução',
                'Registro de notas manuais (quando aplicável)',
                'Registro de movimentações fiscais de entrada e saída',
                'Integração com módulos fiscais dos demais sistemas DigiSat, quando necessário',
            ],
        },
        {
            titulo: 'PDV e recebimentos',
            itens: [
                'Recebimento de parcelas de clientes pelo PDV',
                'Integração com leitores de código de barras e impressoras',
                'Emissão de comprovantes para o cliente',
                'Registro organizado para conciliar vendas e recebimentos',
            ],
        },
    ];

    const beneficios = [
        'Mais agilidade nas rotinas de vendas e atendimento',
        'Processos administrativos mais organizados e seguros',
        'Redução de erros em cadastros, estoque e financeiro',
        'Maior produtividade da equipe, com menos retrabalho',
        'Informações mais confiáveis para acompanhar o desempenho do negócio',
    ];

    const servicesRDS = [
        'Entendemos o perfil do seu comércio e as rotinas atuais',
        'Ajudamos a configurar cadastros e parâmetros iniciais',
        'Oferecemos treinamento para você e sua equipe',
        'Prestamos suporte remoto para dúvidas e ajustes',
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
                                Sistema Comercial DigiSat
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Organização e agilidade para o seu comércio
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O Sistema Comercial DigiSat foi desenvolvido para organizar e gerenciar as rotinas do seu comércio com muito mais agilidade e praticidade. Com ele, você centraliza cadastros, controla estoque, acompanha entradas e saídas de mercadorias, emite documentos fiscais e recebe parcelas dos clientes pelo PDV, tudo de forma integrada.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Ao contratar o Sistema Comercial com a RDS SISTEMAS, você conta com implantação, configuração e suporte para que o sistema funcione no dia a dia da sua empresa.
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
                                src="/images/produtos/digisat-comercial-hero.svg"
                                alt="Sistema Comercial - Loja e PDV"
                                fill
                                className="object-contain p-8"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 2: O QUE FAZ ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        O que o Sistema Comercial faz pelo seu negócio
                    </h2>

                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O Sistema Comercial DigiSat é voltado para comércios em geral que precisam de mais controle e organização. Ele ajuda a:
                        </p>

                        <ul className="space-y-3 mb-8">
                            {[
                                'Organizar cadastros de clientes, fornecedores e produtos',
                                'Controlar o estoque e as movimentações de entrada e saída',
                                'Registrar vendas e recebimentos de forma segura',
                                'Manter as rotinas administrativas em dia, com menos retrabalho',
                            ].map((ponto, index) => (
                                <li
                                    key={index}
                                    className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                                >
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    <span>{ponto}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com uma interface amigável, o sistema unifica informações vitais para o bom funcionamento da empresa, tornando os processos mais práticos e confiáveis.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: PRINCIPAIS RECURSOS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do Sistema Comercial DigiSat
                    </h2>

                    <div className="space-y-12">
                        {recursos.map((recurso, index) => (
                            <div key={index} className="border-b border-gray-200 dark:border-gray-800 pb-12 last:border-b-0">
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                    {recurso.titulo}
                                </h3>

                                <ul className="space-y-3">
                                    {recurso.itens.map((item, idx) => (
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
                        Benefícios para a rotina da sua empresa
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        Ao adotar o Sistema Comercial DigiSat com a RDS SISTEMAS, o seu comércio ganha:
                    </p>

                    <ul className="space-y-3 mb-8">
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

                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                        Em vez de depender de planilhas soltas e controles manuais, você passa a ter uma base única de dados para gerenciar o dia a dia da empresa.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 5: POR QUE RDS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: implantação e suporte para o seu Sistema Comercial
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-4xl">
                        Mais do que revender o Sistema Comercial DigiSat, a RDS SISTEMAS atua como parceira na implantação e no uso do sistema:
                    </p>

                    <ul className="space-y-3 mb-8">
                        {servicesRDS.map((servico, index) => (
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
                        Nosso objetivo é garantir que o Sistema Comercial seja realmente utilizado no dia a dia, trazendo ganho de produtividade e controle para a sua empresa.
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
                        Quer organizar as rotinas do seu comércio?
                    </h2>

                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você quer organizar melhor cadastros, estoque, vendas e recebimentos, o Sistema Comercial DigiSat, com implantação da RDS SISTEMAS, é uma excelente solução para o seu negócio. Entre em contato e vamos entender as necessidades da sua empresa para indicar a melhor configuração do sistema.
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

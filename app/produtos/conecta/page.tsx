import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Conecta DigiSat – Site e e-commerce para impulsionar o seu negócio | RDS SISTEMAS',
    description: 'Plataforma para criar site institucional ou loja virtual com templates, cálculos de frete, pagamentos e integração para pequenos e médios negócios.',
    keywords: 'Conecta DigiSat, site institucional, e-commerce, plataforma de loja virtual, RDS SISTEMAS',
    openGraph: {
        title: 'Conecta DigiSat – Site e e-commerce para impulsionar o seu negócio | RDS SISTEMAS',
        description: 'Alavanque suas vendas com site ou e-commerce profissional via Conecta DigiSat.',
    },
};

export default function ConectaPage() {
    return (
        <main className="w-full">
            {/* HERO */}
            <section className="bg-slate-50 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Conecta DigiSat – Site e e-commerce para impulsionar o seu negócio
                            </h1>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                Se você precisa de um site institucional ou de um e-commerce para vender mais, o
                                Conecta é a solução da DigiSat para colocar o seu negócio na internet de forma
                                profissional. Com páginas e templates personalizáveis, vários temas e diferentes
                                planos, você tem liberdade para criar o layout ideal para o seu site ou loja virtual.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Além disso, o Conecta oferece recursos pensados para facilitar as vendas: cálculo de
                                frete, diversas formas de pagamento, painel com estatísticas, situação dos pedidos e
                                dados dos clientes. Tudo isso integrado aos principais gateways de pagamento do mercado.
                            </p>
                            <Link
                                href="/contato"
                                className="inline-flex items-center justify-center bg-blue-600 dark:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                            >
                                Falar com a RDS SISTEMAS
                            </Link>
                        </div>
                        <div className="relative w-full h-96 bg-gradient-to-br from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-900 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                            <Image
                                src="/images/produtos/conecta-hero.jpg"
                                alt="Notebook mostrando loja virtual Conecta"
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
                        A plataforma para criar o site institucional e o e-commerce da sua empresa
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mb-4">
                        O Conecta DigiSat é uma plataforma que permite criar sites institucionais e lojas
                        virtuais de forma simples, sem precisar programar. Você escolhe entre temas e templates
                        prontos, personalizados com a identidade visual da sua empresa, e configura as páginas
                        conforme a necessidade do seu negócio.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                        É possível trabalhar somente com site institucional, apenas com e-commerce ou com os
                        dois ao mesmo tempo, fortalecendo sua presença online e abrindo um novo canal de vendas.
                    </p>
                </div>
            </section>

            {/* PRINCIPAIS RECURSOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Principais recursos do Conecta DigiSat
                    </h2>

                    <div className="space-y-12">
                        <div>
                            <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                                Site institucional e e-commerce em uma única plataforma
                            </h3>
                            <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mb-4">
                                Com o Conecta, você estrutura a presença digital da sua empresa:
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Criação de páginas institucionais (empresa, serviços, contato, etc.)
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Catálogo de produtos com fotos, descrições e preços
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Loja virtual para vendas online
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Templates e temas personalizáveis
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                                Experiência de compra e gestão de pedidos
                            </h3>
                            <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mb-4">
                                Ofereça uma experiência de compra simples e organizada:
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Painel com estatísticas de acesso e vendas
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Acompanhamento da situação dos pedidos
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Visualização dos dados dos clientes
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Histórico de compras para relacionamento e fidelização
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                                Pagamentos e frete
                            </h3>
                            <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mb-4">
                                Facilite o pagamento e a entrega para seus clientes:
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Cálculo de frete automático
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Várias formas de pagamento
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Compatibilidade com gateways de pagamento como Mercado Pago, PagSeguro, Pagar.me, Cielo e e-Rede
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Possibilidade de trabalhar com diferentes condições de pagamento
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                                Integrações e suporte
                            </h3>
                            <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mb-4">
                                O Conecta também se integra com outras ferramentas importantes:
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Integração com Facebook para fortalecer sua presença nas redes sociais
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Integração com WhatsApp para atendimento direto
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2:bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Suporte online via Tawk.to
                                </li>
                                <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                    <span className="inline-block w-2 h-2:bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                                    Possibilidade de integração com os sistemas DigiSat (quando desejado)
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* PARA QUEM */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Para quais negócios o Conecta é ideal?
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        O Conecta DigiSat é indicado para empresas que:
                    </p>
                    <ul className="space-y-2 ml-4 mb-8">
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Ainda não têm site e querem criar uma presença profissional na internet
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Desejam começar a vender online com uma loja virtual própria
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Já possuem loja física e querem integrar as vendas físicas e digitais
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Querem uma solução de site/e-commerce com pagamento, frete e relatórios já integrados
                        </li>
                    </ul>
                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                        Se o seu objetivo é tornar sua empresa mais visível e desbloquear um novo canal de vendas, o Conecta é uma ferramenta estratégica.
                    </p>
                </div>
            </section>

            {/* BENEFICIOS */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Benefícios para sua marca e suas vendas
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        Ao utilizar o Conecta DigiSat com a RDS SISTEMAS, sua empresa ganha:
                    </p>
                    <ul className="space-y-2 ml-4 mb-8">
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Presença profissional na internet, com site e/ou e-commerce
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Mais oportunidades de venda, inclusive fora do horário comercial
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Processos de pagamento e frete estruturados
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Maior credibilidade com clientes, fornecedores e parceiros
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Integração com os sistemas DigiSat (quando você quiser unificar gestão e vendas)
                        </li>
                    </ul>
                </div>
            </section>

            {/* POR QUE RDS */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS: apoio na criação e implantação do seu site/e-commerce
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        Ao contratar o Conecta com a RDS SISTEMAS, você não fica sozinho na implantação. Nossa equipe pode:
                    </p>
                    <ul className="space-y-2 ml-4 mb-8">
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Entender o posicionamento da sua empresa e o objetivo do site
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Sugerir a estrutura de páginas (institucional, produtos, contato, blog, etc.)
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Ajudar na configuração inicial da loja virtual
                        </li>
                        <li className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0"></span>
                            Prestar suporte para ajustes e dúvidas no uso do painel
                        </li>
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
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Quer criar o site ou o e-commerce da sua empresa?
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
                        Se você precisa de um site institucional ou de uma loja virtual para vender mais e fortalecer sua presença online, o Conecta DigiSat, com implantação e suporte da RDS SISTEMAS, é uma ótima opção.
                    </p>
                    <Link
                        href="/contato"
                        className="inline-flex items-center justify-center bg-blue-600 dark:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                    >
                        Falar com a RDS SISTEMAS
                    </Link>
                </div>
            </section>
        </main>
    );
}
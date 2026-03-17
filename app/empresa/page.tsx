import { Metadata } from 'next';
import Link from 'next/link';
import BannerCarousel from '../components/BannerCarousel';

export const metadata: Metadata = {
    title: 'RDS SISTEMAS – Empresa de Automação Comercial e Software PDV',
    description:
        'Conheça a RDS SISTEMAS, empresa de automação comercial e desenvolvimento de software PDV com sede no Rio de Janeiro e atuação em todo o Brasil.',
    keywords: 'RDS Sistemas, automação comercial, software PDV, Rio de Janeiro',
    openGraph: {
        title: 'RDS SISTEMAS – Empresa de Automação Comercial e Software PDV',
        description:
            'Conheça a RDS SISTEMAS, empresa de automação comercial e desenvolvimento de software PDV com sede no Rio de Janeiro e atuação em todo o Brasil.',
    },
};

export default function Empresa() {
    const bannerImages = ['/banners/empresa/banner10.png'];

    return (
        <main className="w-full pt-20 md:pt-24 bg-[#020617]">
            {/* ============ BANNER CAROUSEL (FULL WIDTH) ============ */}
            <section className="w-screen">
                <BannerCarousel images={bannerImages} />
            </section>

            {/* ============ SEÇÃO 1: TÍTULO ============ */}
            <section className="bg-[#021526] pt-16 md:pt-20 pb-12 md:pb-16 border-b border-[#1f2937]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        RDS SISTEMAS – Sobre a nossa empresa
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
                        A tecnologia que impulsiona o varejo brasileiro há mais de duas décadas.

                        A RDS SISTEMAS é muito mais do que uma desenvolvedora de software; somos parceiros estratégicos do seu negócio. Com sede no Rio de Janeiro e atuação em todo o território nacional, trazemos na nossa bagagem mais de 25 anos de experiência dedicados exclusivamente à automação comercial e tecnologia para o varejo.

                        Ao longo da nossa história, já ajudamos a transformar a realidade de mais de 5.000 empresas em todo o Brasil. De supermercados e farmácias a lojas de autopeças e materiais de construção, entendemos profundamente as dores e as necessidades de cada nicho do mercado varejista.

                        Nosso compromisso é entregar soluções robustas que garantam aos lojistas o controle absoluto de suas operações, agilidade no atendimento ao cliente e total segurança fiscal. Na RDS, a tecnologia trabalha para o seu crescimento.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 2: QUEM SOMOS ============ */}
            <section className="py-12 md:py-16 bg-[#020617]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-8">Quem somos</h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            A RDS SISTEMAS nasceu com o objetivo de oferecer soluções completas
                            em automação comercial e sistemas para o comércio em geral. Unimos
                            experiência em tecnologia, conhecimento em legislação fiscal e
                            entendimento do dia a dia dos lojistas para entregar soluções que
                            realmente fazem diferença na operação.
                        </p>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            Atendemos desde pequenos comércios até redes maiores, sempre com a
                            mesma preocupação: garantir que o cliente tenha sistemas estáveis,
                            equipamentos confiáveis e suporte próximo quando mais precisa.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: NOSSA ATUAÇÃO ============ */}
            <section className="py-12 md:py-16 bg-[#0f172a]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-8">Nossa atuação</h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            Com sede no Rio de Janeiro/RJ e atendimento remoto para todo o Brasil,
                            a RDS SISTEMAS atua em diversos segmentos do varejo e do atacado.
                        </p>
                        <p className="text-lg text-gray-300 font-semibold mb-4">
                            Estamos presentes em:
                        </p>
                        <ul className="space-y-3 ml-2">
                            {[
                                'Supermercados e minimercados',
                                'Lojas de material de construção',
                                'Farmácias e drogarias',
                                'Lojas de roupa e calçados',
                                'Autopeças, autocenters e oficinas mecânicas',
                                'Comércio em geral',
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-center text-gray-300 text-lg"
                                >
                                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-300 leading-relaxed mt-6">
                            Nosso time entende as particularidades de cada segmento e adapta a
                            automação para a realidade do seu negócio, seja na frente de caixa,
                            na gestão de estoque ou na parte fiscal.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 4: MISSÃO, VISÃO E VALORES ============ */}
            <section className="py-12 md:py-16 bg-[#020617]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-12">
                        Missão, Visão e Valores
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Missão */}
                        <div className="bg-slate-900 border border-[#1f2937] rounded-xl p-8">
                            <h3 className="text-2xl font-bold text-blue-400 mb-4">Missão</h3>
                            <p className="text-gray-300 leading-relaxed">
                                Oferecer soluções completas em automação comercial e software que
                                tornem o dia a dia do comércio mais simples, seguro e produtivo.
                            </p>
                        </div>

                        {/* Visão */}
                        <div className="bg-slate-900 border border-[#1f2937] rounded-xl p-8">
                            <h3 className="text-2xl font-bold text-green-400 mb-4">Visão</h3>
                            <p className="text-gray-300 leading-relaxed">
                                Ser referência em automação comercial e desenvolvimento de sistemas
                                para o comércio brasileiro, reconhecida pela qualidade técnica,
                                atendimento próximo e resultados entregues aos clientes.
                            </p>
                        </div>

                        {/* Valores */}
                        <div className="bg-slate-900 border border-[#1f2937] rounded-xl p-8">
                            <h3 className="text-2xl font-bold text-purple-400 mb-4">Valores</h3>
                            <ul className="space-y-2 text-gray-300">
                                {[
                                    'Compromisso com o resultado do cliente',
                                    'Transparência e relacionamento de longo prazo',
                                    'Qualidade técnica e atualização constante',
                                    'Responsabilidade com prazos e entregas',
                                    'Respeito às normas fiscais e à legislação vigente',
                                ].map((valor, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-purple-400 font-bold mt-0.5">•</span>
                                        <span>{valor}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 5: ESPECIALIZAÇÃO EM AUTOMAÇÃO ============ */}
            <section className="py-12 md:py-16 bg-[#0f172a]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-8">
                        Especialização em automação comercial e software
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            A RDS SISTEMAS é especializada em soluções que conectam o ponto de
                            venda à gestão do negócio. Trabalhamos com:
                        </p>
                        <ul className="space-y-3 ml-2">
                            {[
                                'Sistemas de Frente de Caixa (PDV)',
                                'Emissão fiscal: NFC-e, NFe e SAT',
                                'Integração com TEF e meios de pagamento',
                                'Controle de estoque, vendas e financeiro',
                                'Desenvolvimento de sistemas e aplicativos web sob medida',
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-center text-gray-300 text-lg"
                                >
                                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-300 leading-relaxed mt-6">
                            Unimos software, equipamentos e serviços para que o cliente tenha
                            uma infraestrutura completa de automação, reduzindo erros, aumentando
                            a agilidade no atendimento e garantindo conformidade fiscal.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 6: COMO TRABALHAMOS ============ */}
            <section className="py-12 md:py-16 bg-[#020617]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-8">
                        Como trabalhamos
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            Nosso modelo de trabalho é baseado em parceria com o cliente. Em
                            cada projeto, buscamos:
                        </p>
                        <ul className="space-y-3 ml-2">
                            {[
                                'Entender o cenário atual e as necessidades do negócio',
                                'Indicar as soluções de software e equipamentos mais adequadas',
                                'Planejar a implantação com o mínimo de impacto na rotina da loja',
                                'Realizar treinamento da equipe',
                                'Oferecer suporte contínuo e acompanhamento pós-implantação',
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start text-gray-300 text-lg"
                                >
                                    <span className="inline-block w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                                        ✓
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-300 leading-relaxed mt-6">
                            Mais do que vender sistemas, nossa proposta é ser o parceiro de
                            tecnologia que acompanha o crescimento do seu comércio.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 7: CTA FINAL ============ */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Vamos conversar sobre a automação do seu negócio?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você está buscando uma empresa parceira para cuidar da automação
                        comercial, dos sistemas e dos equipamentos do seu comércio, conte
                        com a RDS SISTEMAS. Estamos prontos para entender a sua realidade e
                        propor a melhor solução.
                    </p>
                    <Link
                        href="/contato"
                        className="inline-block bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors"
                    >
                        Falar com a RDS SISTEMAS
                    </Link>
                </div>
            </section>
        </main>
    );
}
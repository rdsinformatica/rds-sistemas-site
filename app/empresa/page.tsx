import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'RDS SISTEMAS – Sobre a nossa empresa',
    description: 'Conheça a RDS SISTEMAS: automação comercial e desenvolvimento de software com sede no Rio de Janeiro/RJ e atuação em todo o Brasil.',
    keywords: 'RDS Sistemas, automação comercial, software PDV, Rio de Janeiro',
    openGraph: {
        title: 'RDS SISTEMAS – Sobre a nossa empresa',
        description: 'Conheça a RDS SISTEMAS: automação comercial e desenvolvimento de software com sede no Rio de Janeiro/RJ e atuação em todo o Brasil.',
    },
};

export default function Empresa() {
    return (
        <main className="w-full">
            {/* ============ SEÇÃO 1: TÍTULO ============ */}
            <section className="bg-slate-50 dark:bg-slate-900 py-16 md:py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                        RDS SISTEMAS – Sobre a nossa empresa
                    </h1>
                    <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl leading-relaxed">
                        A RDS SISTEMAS é uma empresa de tecnologia especializada em automação comercial e desenvolvimento de software, com sede no Rio de Janeiro/RJ e atuação em todo o Brasil. Nosso foco é ajudar o comércio a trabalhar com mais controle, agilidade e segurança fiscal.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 2: QUEM SOMOS ============ */}
            <section className="py-12 md:py-16 bg-white dark:bg-gray-950">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Quem somos
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            A RDS SISTEMAS nasceu com o objetivo de oferecer soluções completas em automação comercial e sistemas para o comércio em geral. Unimos experiência em tecnologia, conhecimento em legislação fiscal e entendimento do dia a dia dos lojistas para entregar soluções que realmente fazem diferença na operação.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Atendemos desde pequenos comércios até redes maiores, sempre com a mesma preocupação: garantir que o cliente tenha sistemas estáveis, equipamentos confiáveis e suporte próximo quando mais precisa.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: NOSSA ATUAÇÃO ============ */}
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Nossa atuação
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Com sede no Rio de Janeiro/RJ e atendimento remoto para todo o Brasil, a RDS SISTEMAS atua em diversos segmentos do varejo e do atacado.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-400 font-semibold mb-4">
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
                                <li key={index} className="flex items-center text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mt-6">
                            Nosso time entende as particularidades de cada segmento e adapta a automação para a realidade do seu negócio, seja na frente de caixa, na gestão de estoque ou na parte fiscal.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 4: MISSÃO, VISÃO E VALORES ============ */}
            <section className="py-12 md:py-16 bg-white dark:bg-gray-950">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        Missão, Visão e Valores
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Missão */}
                        <div className="bg-blue-50 dark:bg-gray-900 border border-blue-200 dark:border-gray-800 rounded-lg p-8">
                            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                Missão
                            </h3>
                            <p className="text-gray-700 dark:text-gray-400 leading-relaxed">
                                Oferecer soluções completas em automação comercial e software que tornem o dia a dia do comércio mais simples, seguro e produtivo.
                            </p>
                        </div>

                        {/* Visão */}
                        <div className="bg-green-50 dark:bg-gray-900 border border-green-200 dark:border-gray-800 rounded-lg p-8">
                            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">
                                Visão
                            </h3>
                            <p className="text-gray-700 dark:text-gray-400 leading-relaxed">
                                Ser referência em automação comercial e desenvolvimento de sistemas para o comércio brasileiro, reconhecida pela qualidade técnica, atendimento próximo e resultados entregues aos clientes.
                            </p>
                        </div>

                        {/* Valores */}
                        <div className="bg-purple-50 dark:bg-gray-900 border border-purple-200 dark:border-gray-800 rounded-lg p-8">
                            <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">
                                Valores
                            </h3>
                            <ul className="space-y-2 text-gray-700 dark:text-gray-400">
                                {[
                                    'Compromisso com o resultado do cliente',
                                    'Transparência e relacionamento de longo prazo',
                                    'Qualidade técnica e atualização constante',
                                    'Responsabilidade com prazos e entregas',
                                    'Respeito às normas fiscais e à legislação vigente',
                                ].map((valor, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-purple-600 dark:text-purple-400 font-bold mt-0.5">•</span>
                                        <span>{valor}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 5: ESPECIALIZAÇÃO EM AUTOMAÇÃO ============ */}
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Especialização em automação comercial e software
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            A RDS SISTEMAS é especializada em soluções que conectam o ponto de venda à gestão do negócio. Trabalhamos com:
                        </p>
                        <ul className="space-y-3 ml-2">
                            {[
                                'Sistemas de Frente de Caixa (PDV)',
                                'Emissão fiscal: NFC-e, NFe e SAT',
                                'Integração com TEF e meios de pagamento',
                                'Controle de estoque, vendas e financeiro',
                                'Desenvolvimento de sistemas e aplicativos web sob medida',
                            ].map((item, index) => (
                                <li key={index} className="flex items-center text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mt-6">
                            Unimos software, equipamentos e serviços para que o cliente tenha uma infraestrutura completa de automação, reduzindo erros, aumentando a agilidade no atendimento e garantindo conformidade fiscal.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 6: COMO TRABALHAMOS ============ */}
            <section className="py-12 md:py-16 bg-white dark:bg-gray-950">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Como trabalhamos
                    </h2>
                    <div className="space-y-6">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            Nosso modelo de trabalho é baseado em parceria com o cliente. Em cada projeto, buscamos:
                        </p>
                        <ul className="space-y-3 ml-2">
                            {[
                                'Entender o cenário atual e as necessidades do negócio',
                                'Indicar as soluções de software e equipamentos mais adequadas',
                                'Planejar a implantação com o mínimo de impacto na rotina da loja',
                                'Realizar treinamento da equipe',
                                'Oferecer suporte contínuo e acompanhamento pós-implantação',
                            ].map((item, index) => (
                                <li key={index} className="flex items-start text-gray-700 dark:text-gray-400 text-lg">
                                    <span className="inline-block w-6 h-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                                        ✓
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed mt-6">
                            Mais do que vender sistemas, nossa proposta é ser o parceiro de tecnologia que acompanha o crescimento do seu comércio.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 7: CTA FINAL ============ */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Vamos conversar sobre a automação do seu negócio?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você está buscando uma empresa parceira para cuidar da automação comercial, dos sistemas e dos equipamentos do seu comércio, conte com a RDS SISTEMAS. Estamos prontos para entender a sua realidade e propor a melhor solução.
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

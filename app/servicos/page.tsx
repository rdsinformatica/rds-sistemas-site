import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const WHATSAPP = 'https://wa.me/5521996737924';

export const metadata: Metadata = {
    title: 'Serviços em Automação Comercial, PDV e Suporte Técnico | RDS SISTEMAS',
    description:
        'Implantação de automação comercial, configuração de PDV, emissão fiscal (NFC-e, NFe, SAT) e suporte técnico especializado para o seu comércio com a RDS SISTEMAS.',
    openGraph: {
        title: 'Serviços em Automação Comercial, PDV e Suporte Técnico | RDS SISTEMAS',
        description:
            'Implantação de automação comercial, configuração de PDV, emissão fiscal (NFC-e, NFe, SAT) e suporte técnico especializado para o seu comércio com a RDS SISTEMAS.',
    },
};

export default function Servicos() {
    const servicos = [
        {
            title: 'Consultoria Estratégica',
            description:
                'Ajudamos sua empresa a definir estratégias eficazes para crescimento sustentável.',
            icon: '📈',
        },
        {
            title: 'Implementação Tecnológica',
            description:
                'Implementação de soluções tecnológicas customizadas para seu negócio.',
            icon: '💻',
        },
        {
            title: 'Suporte e Manutenção',
            description:
                'Suporte técnico remoto em horário comercial, com manutenção preventiva e corretiva.',
            icon: '🔧',
        },
        {
            title: 'Treinamento e Capacitação',
            description:
                'Treinamento da sua equipe na implantação e no uso do sistema.',
            icon: '📚',
        },
        {
            title: 'Análise de Dados',
            description:
                'Análise profunda de dados para tomada de decisão inteligente.',
            icon: '📊',
        },
        {
            title: 'Segurança da Informação',
            description:
                'Proteção completa de dados e infraestrutura de TI.',
            icon: '🔐',
        },
    ];

    return (
        <main className="w-full bg-white text-slate-700">
            {/* ============ HERÓI ============ */}
            <section className="relative w-full overflow-hidden bg-[#0b2239]">
                <Image
                    src="/images/servicos/heroi-suporte-remoto.webp"
                    alt="Técnico com headset prestando suporte remoto a clientes da RDS Sistemas"
                    width={2048}
                    height={896}
                    priority
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#081c30]/95 via-[#081c30]/80 to-[#081c30]/20" />
                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                    <div className="max-w-2xl">
                        <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-sky-200 mb-4">
                            Serviços RDS Sistemas
                        </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Nossos Serviços
                        </h1>
                        <p className="text-lg md:text-xl text-slate-100 mb-8 leading-relaxed">
                            Oferecemos serviços especializados em automação comercial, PDV, emissão fiscal
                            e suporte técnico para manter o seu negócio funcionando com segurança e
                            produtividade todos os dias.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base md:text-lg font-semibold text-white bg-green-600 hover:bg-green-500 transition-colors"
                            >
                                Falar no WhatsApp
                            </a>
                            <Link
                                href="/contato"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base md:text-lg font-semibold border border-white/70 text-white hover:bg-white/10 transition-colors"
                            >
                                Falar com a RDS SISTEMAS
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 2: GRID DE SERVIÇOS ============ */}
            <section className="py-16 md:py-24 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-lg text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
                        Oferecemos um portfólio completo de serviços profissionais desenhados para
                        atender às necessidades específicas do seu negócio.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicos.map((servico, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
                            >
                                <div className="text-5xl mb-4">{servico.icon}</div>
                                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                                    {servico.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {servico.description}
                                </p>
                                <button className="mt-6 text-green-600 dark:text-green-400 hover:underline font-semibold">
                                    Saiba Mais →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: PROCESSO ============ */}
            <section className="bg-gray-50 dark:bg-gray-900 py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
                        Nosso Processo
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { step: 1, title: 'Descoberta', desc: 'Entendemos suas necessidades' },
                            { step: 2, title: 'Planejamento', desc: 'Desenvolvemos a estratégia' },
                            { step: 3, title: 'Implementação', desc: 'Executamos com excelência' },
                            { step: 4, title: 'Suporte', desc: 'Acompanhamento contínuo' },
                        ].map((item, index) => (
                            <div key={index} className="relative">
                                <div className="bg-blue-600 dark:bg-blue-700 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl mb-4 mx-auto">
                                    {item.step}
                                </div>
                                <h3 className="font-bold text-center text-gray-900 dark:text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
import { Metadata } from 'next';
import BannerCarousel from '../components/BannerCarousel';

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
    const bannerImages = ['/banners/serviços/banner1.png'];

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
        <main className="w-full pt-20 md:pt-1 bg-[#020617]">
            {/* ============ BANNER CAROUSEL (FULL WIDTH) ============ */}
            <section className="w-screen">
                <BannerCarousel images={bannerImages} />
            </section>

            {/* ============ SEÇÃO 1: TÍTULO INTRODUTÓRIO ============ */}
            <section className="bg-[#021526] pt-16 md:pt-20 pb-12 md:pb-16 border-b border-[#1f2937]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Nossos Serviços
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
                        Oferecemos serviços especializados em automação comercial, PDV, emissão fiscal
                        e suporte técnico para manter o seu negócio funcionando com segurança e
                        produtividade todos os dias.
                    </p>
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
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Serviços em Automação Comercial, PDV e Suporte Técnico | RDS SISTEMAS',
    description: 'Implantação de automação comercial, configuração de PDV, emissão fiscal (NFC-e, NFe, SAT) e suporte técnico especializado para o seu comércio com a RDS SISTEMAS.',
    openGraph: {
        title: 'Serviços em Automação Comercial, PDV e Suporte Técnico | RDS SISTEMAS',
        description: 'Implantação de automação comercial, configuração de PDV, emissão fiscal (NFC-e, NFe, SAT) e suporte técnico especializado para o seu comércio com a RDS SISTEMAS.',
    },
};

export default function Servicos() {
    const servicos = [
        {
            title: 'Consultoria Estratégica',
            description: 'Ajudamos sua empresa a definir estratégias eficazes para crescimento sustentável.',
            icon: '📈',
        },
        {
            title: 'Implementação Tecnológica',
            description: 'Implementação de soluções tecnológicas customizadas para seu negócio.',
            icon: '💻',
        },
        {
            title: 'Suporte e Manutenção',
            description: 'Suporte técnico 24/7 com manutenção preventiva e corretiva.',
            icon: '🔧',
        },
        {
            title: 'Treinamento e Capacitação',
            description: 'Programas de treinamento para sua equipe com certificação.',
            icon: '📚',
        },
        {
            title: 'Análise de Dados',
            description: 'Análise profunda de dados para tomada de decisão inteligente.',
            icon: '📊',
        },
        {
            title: 'Segurança da Informação',
            description: 'Proteção completa de dados e infraestrutura de TI.',
            icon: '🔐',
        },
    ];

    return (
        <div className="min-h-[calc(100vh-400px)]">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-green-950 text-white py-5 md:py-28">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossos Serviços</h1>
                    <p className="text-xl text-green-100">Soluções completas para o sucesso do seu negócio</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-lg text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
                        Oferecemos um portfólio completo de serviços profissionais desenhados para atender às necessidades específicas do seu negócio.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicos.map((servico, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
                                <div className="text-5xl mb-4">{servico.icon}</div>
                                <h3 className="text-xl font-bold mb-4">{servico.title}</h3>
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

            {/* Process Section */}
            <section className="bg-gray-50 dark:bg-gray-900 py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Nosso Processo</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { step: 1, title: 'Descoberta', desc: 'Entendemos suas necessidades' },
                            { step: 2, title: 'Planejamento', desc: 'Desenvolvemos estratégia' },
                            { step: 3, title: 'Implementação', desc: 'Executamos com excelência' },
                            { step: 4, title: 'Suporte', desc: 'Acompanhamento contínuo' },
                        ].map((item, index) => (
                            <div key={index} className="relative">
                                <div className="bg-blue-600 dark:bg-blue-700 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl mb-4 mx-auto">
                                    {item.step}
                                </div>
                                <h3 className="font-bold text-center mb-2">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

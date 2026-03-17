import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Downloads de Sistemas e Atualizações | RDS SISTEMAS',
    description: 'Área de downloads oficiais da RDS SISTEMAS: instaladores, atualizações, manuais e arquivos de suporte para sistemas de automação comercial.',
    openGraph: {
        title: 'Downloads de Sistemas e Atualizações | RDS SISTEMAS',
        description: 'Área de downloads oficiais da RDS SISTEMAS: instaladores, atualizações, manuais e arquivos de suporte para sistemas de automação comercial.',
    },
};

export default function Downloads() {
    const recursos = [
        {
            title: 'Guia de Boas Práticas',
            description: 'Aprenda as melhores práticas para utilizar nossos produtos.',
            tipo: 'PDF',
            tamanho: '2.4 MB',
            icon: '📖',
        },
        {
            title: 'Manual Técnico Completo',
            description: 'Documentação técnica detalhada de todos os recursos.',
            tipo: 'PDF',
            tamanho: '5.8 MB',
            icon: '📘',
        },
        {
            title: 'Especificações de API',
            description: 'Referência completa das interfaces de programação.',
            tipo: 'HTML',
            tamanho: 'Online',
            icon: '💻',
        },
        {
            title: 'Exemplos de Código',
            description: 'Coletânea de exemplos práticos em várias linguagens.',
            tipo: 'ZIP',
            tamanho: '1.2 MB',
            icon: '💾',
        },
        {
            title: 'Vídeo Tutorial - Primeiros Passos',
            description: 'Guia em vídeo para começar em 5 minutos.',
            tipo: 'MP4',
            tamanho: '450 MB',
            icon: '🎥',
        },
        {
            title: 'Template de Projeto',
            description: 'Projeto pronto para usar como base para seus desenvolvimentos.',
            tipo: 'ZIP',
            tamanho: '3.1 MB',
            icon: '📦',
        },
    ];

    return (
        <div className="min-h-[calc(100vh-400px)]">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-purple-600 to-purple-800 dark:from-purple-900 dark:to-purple-950 text-white py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Downloads</h1>
                    <p className="text-xl text-purple-100">Recursos e documentações gratuitas</p>
                </div>
            </section>

            {/* Resources Section */}
            <section className="py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Recursos Disponíveis</h2>
                        <p className="text-lg text-gray-700 dark:text-gray-300">
                            Baixe documentações, guias e exemplos para facilitar sua experiência.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recursos.map((recurso, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="text-4xl">{recurso.icon}</div>
                                    <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-xs font-semibold">
                                        {recurso.tipo}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-2">{recurso.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-4">{recurso.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{recurso.tamanho}</span>
                                    <button className="bg-purple-600 dark:bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors font-semibold text-sm">
                                        Baixar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Resources */}
            <section className="bg-purple-50 dark:bg-gray-900 py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Recursos Adicionais</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
                            <div className="text-5xl mb-4">📚</div>
                            <h3 className="text-xl font-bold mb-3">Centro de Aprendizado</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Acesse cursos e tutoriais online gratuitos.
                            </p>
                            <button className="text-purple-600 dark:text-purple-400 hover:underline font-semibold">
                                Explorar →
                            </button>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
                            <div className="text-5xl mb-4">🎬</div>
                            <h3 className="text-xl font-bold mb-3">Webinars</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Sessões ao vivo com nossos especialistas.
                            </p>
                            <button className="text-purple-600 dark:text-purple-400 hover:underline font-semibold">
                                Agendar →
                            </button>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
                            <div className="text-5xl mb-4">❓</div>
                            <h3 className="text-xl font-bold mb-3">FAQ</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Respostas para as perguntas mais frequentes.
                            </p>
                            <button className="text-purple-600 dark:text-purple-400 hover:underline font-semibold">
                                Ver FAQ →
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

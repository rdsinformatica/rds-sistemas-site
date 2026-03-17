import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'SoftClínica - Sistema de Gestão para Clínicas e Consultórios | RDS SISTEMAS',
    description:
        'SoftClínica: sistema completo para gestão de clínicas e consultórios com agenda integrada, prontuários digitais, financeiro e WhatsApp, ideal para médicos e clínicas de pequeno e médio porte.',
    keywords:
        'SoftClínica, sistema clínica, gestão consultório, agenda integrada, prontuário digital, RDS SISTEMAS',
    openGraph: {
        title: 'SoftClínica - Sistema de Gestão para Clínicas e Consultórios | RDS SISTEMAS',
        description:
            'SoftClínica: sistema completo para gestão de clínicas e consultórios com agenda integrada, prontuários digitais, financeiro e WhatsApp.',
    },
};

export default function SoftClinica() {
    const recursos = [
        {
            titulo: 'Agenda integrada e inteligente',
            descricao:
                'Tenha uma agenda organizada e integrada ao WhatsApp. Seus pacientes podem receber lembretes e confirmações de consulta automaticamente, reduzindo faltas e retrabalho da equipe de recepção. Você ainda pode trabalhar com fila de espera para ocupar horários vagos causados por desistências.',
        },
        {
            titulo: 'Documentos digitais e assinatura eletrônica',
            descricao:
                'Digitalize e organize anamneses, prontuários, exames, orçamentos e outros documentos diretamente no sistema. Com a assinatura digital integrada, você assina documentos com segurança e rapidez, sem depender de papel.',
        },
        {
            titulo: 'Financeiro completo',
            descricao:
                'Controle o financeiro da clínica em um só lugar: receitas, despesas, recebimentos e fluxo de caixa. Tenha mais clareza sobre a saúde financeira da clínica e facilite sua relação com o contador.',
        },
        {
            titulo: 'Pagamentos e cobrança',
            descricao:
                'Gere boletos, links de pagamento online e facilidades para que seus pacientes paguem de forma rápida. Isso torna o processo de cobrança mais simples e reduz inadimplência.',
        },
        {
            titulo: 'Integração com WhatsApp e automação',
            descricao:
                'Envie mensagens, lembretes, confirmações e avisos automaticamente pelo WhatsApp. Programe campanhas, notificações de retorno, lembretes de exames e outras ações, mantendo um relacionamento mais próximo com seus pacientes.',
        },
    ];

    const beneficios = [
        'Reduz falhas na agenda e nas confirmações de consulta',
        'Evita perda de documentos e prontuários físicos',
        'Ganha visão mais clara das finanças da clínica',
        'Tem mais tempo para focar no atendimento aos pacientes e na qualidade dos serviços',
    ];

    const etapasRDS = [
        'Análise inicial da sua clínica e das suas necessidades',
        'Apoio na escolha das ferramentas e módulos mais adequados ao seu caso',
        'Implantação e configuração do sistema',
        'Treinamento para você e sua equipe',
        'Suporte contínuo para dúvidas e ajustes no dia a dia',
    ];

    const tiposClinicas = [
        'Consultórios que estão começando e precisam organizar agenda e pacientes',
        'Clínicas que querem integrar agenda, prontuário, financeiro e documentos',
        'Redes de clínicas que precisam de maior controle de equipe, filiais e indicadores',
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
                                SoftClínica
                            </h1>
                            <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-6">
                                Sistema completo para clínicas e consultórios
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                O SoftClínica é um sistema completo para gestão de clínicas e consultórios,
                                com foco em simplificar a rotina de agendamentos, atendimento, documentos e
                                finanças. Seja para um novo consultório que precisa apenas de uma agenda
                                integrada ao WhatsApp, ou para uma rede de clínicas que exige controle de
                                estoque, equipe e financeiro, o SoftClínica foi pensado para tornar a gestão
                                mais descomplicada e eficiente.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                                Com a RDS SISTEMAS, você conta com implantação, treinamento e suporte para
                                tirar o máximo proveito do SoftClínica no dia a dia.
                            </p>

                            {/* Botões */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/contato"
                                    className="inline-flex items-center justify-center bg-blue-600 dark:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200"
                                >
                                    Agendar demonstração
                                </Link>
                                <a
                                    href="#video-demo"
                                    className="inline-flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
                                >
                                    Ver vídeo de demonstração
                                </a>
                            </div>
                        </div>

                        {/* Coluna direita - Imagem */}
                        <div className="relative w-full h-96 lg:h-full">
                            <Image
                                src="/images/produtos/sofclinicas/img2.png"
                                alt="Tela do sistema SoftClínica em uso"
                                fill
                                className="object-cover rounded-lg shadow-lg"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 2: PARA QUEM É INDICADO ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                        Pensado para consultórios e clínicas de diferentes portes
                    </h2>

                    <div className="space-y-6 mb-8">
                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                            O SoftClínica atende desde profissionais autônomos até clínicas maiores e
                            franquias. Ele é ideal para:
                        </p>

                        <ul className="space-y-3">
                            {tiposClinicas.map((tipo, index) => (
                                <li
                                    key={index}
                                    className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                                >
                                    <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-4 mt-2.5 flex-shrink-0" />
                                    <span>{tipo}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed pt-4">
                            Com uma plataforma online, você acessa sua clínica de onde estiver: no
                            computador, tablet ou smartphone.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 3: PRINCIPAIS RECURSOS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
                        O que o SoftClínica oferece para sua clínica
                    </h2>

                    <div className="space-y-12">
                        {recursos.map((recurso, index) => (
                            <div
                                key={index}
                                className="border-b border-gray-200 dark:border-gray-800 pb-12 last:border-b-0"
                            >
                                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                    {recurso.titulo}
                                </h3>
                                <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                                    {recurso.descricao}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ SEÇÃO 4: BENEFÍCIOS ============ */}
            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Mais tempo para seus pacientes, menos tempo com burocracia
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-3xl">
                        O objetivo do SoftClínica é liberar o profissional de saúde das tarefas
                        operacionais que consomem tempo e energia. Com processos automatizados e
                        informações centralizadas, você:
                    </p>

                    <ul className="space-y-3">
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
                </div>
            </section>

            {/* ============ SEÇÃO 5: POR QUE RDS ============ */}
            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Implantação e suporte com quem entende de automação
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed max-w-4xl">
                        Além de revender o SoftClínica, a RDS SISTEMAS cuida de todo o processo para que a
                        solução funcione de verdade na sua rotina:
                    </p>

                    <ul className="space-y-3 mb-8">
                        {etapasRDS.map((etapa, index) => (
                            <li
                                key={index}
                                className="flex items-start text-gray-700 dark:text-gray-400 text-lg"
                            >
                                <span className="inline-block w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 text-sm font-bold">
                                    {index + 1}
                                </span>
                                <span>{etapa}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="text-lg text-gray-700 dark:text-gray-400 leading-relaxed">
                        Nossa função é estar ao seu lado desde a implantação até o uso no dia a dia,
                        garantindo que o SoftClínica seja um aliado real na gestão da clínica.
                    </p>
                </div>
            </section>

            {/* ============ SEÇÃO 6: VÍDEO DEMO ============ */}
            <section id="video-demo" className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Veja o SoftClínica na prática
                    </h2>

                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-12 leading-relaxed max-w-3xl">
                        Assista a uma apresentação do SoftClínica e veja como a plataforma ajuda na rotina
                        de clínicas e consultórios.
                    </p>

                    <div
                        className="relative w-full overflow-hidden rounded-lg shadow-lg"
                        style={{ paddingBottom: '56.25%' }}
                    >
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/L33nA5SVzno"
                            title="Demonstração SoftClínica"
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
                        Agende uma demonstração do SoftClínica
                    </h2>

                    <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Se você quer ver na prática como o SoftClínica pode ajudar sua clínica ou
                        consultório, entre em contato com a RDS SISTEMAS e agende uma demonstração. Vamos
                        mostrar os recursos mais importantes para o seu tipo de clínica e tirar suas dúvidas.
                    </p>

                    <Link
                        href="/contato"
                        className="inline-block bg-white text-blue-600 dark:bg-gray-100 dark:text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 dark:hover:bg-gray-200 transition-colors"
                    >
                        Agendar demonstração
                    </Link>
                </div>
            </section>
        </main>
    );
}
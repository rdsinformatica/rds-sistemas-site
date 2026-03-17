import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: 'Contato e Suporte Técnico em Automação Comercial | RDS SISTEMAS',
    description:
        'Fale com a RDS SISTEMAS: suporte técnico em automação comercial, dúvidas sobre sistemas PDV, orçamentos e implantação em supermercados, lojas e outros negócios.',
};

export default function ContatoPage() {
    const email = "robertomoraes@rdssistemas.com";
    const whatsappNumber = "5521996737924"; // DDI + DDD + número, só dígitos
    const whatsappDisplay = "(21) 99673-7924";

    const instagramUrl = "https://www.instagram.com/rds_automacao";
    const facebookUrl =
        "https://www.facebook.com/profile.php?id=100083911804836";

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Olá, gostaria de falar com a RDS SISTEMAS."
    )}`;

    return (
        <main className="min-h-screen bg-white dark:bg-gray-950">
            {/* HERO / TÍTULO */}
            <section className="border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Fale com a RDS SISTEMAS
                    </h1>
                    <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl">
                        Atendimento para dúvidas, suporte, orçamentos e implantação de
                        soluções em automação comercial e sistemas de gestão.
                    </p>
                </div>
            </section>

            {/* CONTEÚDO PRINCIPAL */}
            <section className="py-12 md:py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* COLUNA ESQUERDA: FORMULÁRIO */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 md:p-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Envie uma mensagem
                            </h2>
                            <p className="text-gray-700 dark:text-gray-400 mb-6">
                                Preencha os dados abaixo que retornaremos o contato o mais breve
                                possível.
                            </p>

                            {/* FORMULÁRIO SIMPLES VIA MAILTO */}
                            <form
                                method="POST"
                                action={`mailto:${email}?subject=${encodeURIComponent(
                                    "Contato pelo site - RDS SISTEMAS"
                                )}`}
                                encType="text/plain"
                                className="space-y-5"
                            >
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Nome completo
                                    </label>
                                    <input
                                        type="text"
                                        name="Nome"
                                        className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Seu nome"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            E-mail
                                        </label>
                                        <input
                                            type="email"
                                            name="E-mail"
                                            className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="seuemail@empresa.com"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Telefone / WhatsApp
                                        </label>
                                        <input
                                            type="tel"
                                            name="Telefone"
                                            className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="(21) 9xxxx-xxxx"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Empresa (opcional)
                                    </label>
                                    <input
                                        type="text"
                                        name="Empresa"
                                        className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Nome da empresa"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Assunto
                                    </label>
                                    <select
                                        name="Assunto"
                                        className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Selecione uma opção</option>
                                        <option value="Demonstracao">Agendar demonstração</option>
                                        <option value="Orcamento sistemas">
                                            Orçamento de sistemas
                                        </option>
                                        <option value="Orcamento equipamentos">
                                            Orçamento de equipamentos
                                        </option>
                                        <option value="Suporte">Suporte técnico</option>
                                        <option value="Outros">Outros assuntos</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Mensagem
                                    </label>
                                    <textarea
                                        name="Mensagem"
                                        rows={5}
                                        className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Descreva como podemos ajudar"
                                        required
                                    />
                                </div>

                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Ao enviar este formulário, você concorda que a RDS SISTEMAS
                                    utilize seus dados apenas para retorno de contato e
                                    atendimento à sua solicitação.
                                </p>

                                <button
                                    type="submit"
                                    className="mt-2 inline-flex items-center justify-center bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                                >
                                    Enviar mensagem
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* COLUNA DIREITA: CONTATOS E REDES */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Canais de atendimento
                            </h2>
                            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                                <li>
                                    <span className="font-semibold">E-mail: </span>
                                    <a
                                        href={`mailto:${email}`}
                                        className="text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        {email}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="font-semibold">WhatsApp: </span>
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        {/* Ícone WhatsApp */}
                                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white">
                                            <svg
                                                viewBox="0 0 32 32"
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    fill="currentColor"
                                                    d="M16.04 5C10.53 5 6.04 9.49 6.04 15c0 1.77.47 3.41 1.29 4.85L6 27l7.33-1.92A9.88 9.88 0 0 0 16.04 25c5.51 0 10-4.49 10-10s-4.49-10-10-10Zm0 17.8c-1.55 0-3.06-.42-4.38-1.22l-.31-.18-4.34 1.14 1.16-4.23-.2-.35A7.77 7.77 0 0 1 8.24 15c0-4.33 3.47-7.8 7.8-7.8s7.8 3.47 7.8 7.8-3.47 7.8-7.8 7.8Zm4.23-5.86c-.23-.12-1.37-.68-1.58-.76-.21-.08-.36-.12-.5.12-.15.23-.57.76-.7.92-.13.15-.26.17-.49.06-.23-.12-.97-.36-1.85-1.15-.69-.62-1.15-1.38-1.29-1.61-.13-.23-.01-.35.1-.47.1-.1.23-.26.34-.39.11-.13.15-.23.23-.38.08-.15.04-.29-.02-.41-.06-.12-.5-1.22-.69-1.67-.18-.44-.37-.38-.5-.38h-.43c-.15 0-.38.06-.58.29-.2.23-.76.74-.76 1.8 0 1.06.78 2.08.89 2.22.11.15 1.54 2.35 3.74 3.3.52.23.93.37 1.25.48.52.17.99.15 1.36.09.42-.06 1.37-.56 1.57-1.1.2-.54.2-1 .14-1.1-.06-.1-.21-.15-.44-.26Z"
                                                />
                                            </svg>
                                        </span>
                                        {whatsappDisplay}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                Redes sociais
                            </h3>
                            <p className="text-gray-700 dark:text-gray-400 mb-3">
                                Acompanhe conteúdos, novidades e atualizações:
                            </p>
                            <div className="flex flex-col gap-2 text-gray-700 dark:text-gray-300">
                                {/* Instagram */}
                                <a
                                    href={instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white">
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        >
                                            <path
                                                fill="currentColor"
                                                d="M7 2C4.239 2 2 4.239 2 7v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V7c0-2.761-2.239-5-5-5H7zm0 2h10c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm5 2.5A5.507 5.507 0 0 0 6.5 12 5.507 5.507 0 0 0 12 17.5 5.507 5.507 0 0 0 17.5 12 5.507 5.507 0 0 0 12 6.5zm0 2A3.505 3.505 0 0 1 15.5 12 3.505 3.505 0 0 1 12 15.5 3.505 3.505 0 0 1 8.5 12 3.505 3.505 0 0 1 12 8.5zM18 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
                                            />
                                        </svg>
                                    </span>
                                    @rds_automacao
                                </a>

                                {/* Facebook */}
                                <a
                                    href={facebookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        >
                                            <path
                                                fill="currentColor"
                                                d="M13 3h4a1 1 0 0 1 1 1v3h-3a1 1 0 0 0-1 1v3h4l-1 4h-3v6h-4v-6H8v-4h3v-3a4 4 0 0 1 4-4z"
                                            />
                                        </svg>
                                    </span>
                                    Página no Facebook
                                </a>
                            </div>
                        </div>

                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            <p>Horário de atendimento: segunda a sexta, das 8h às 18h.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
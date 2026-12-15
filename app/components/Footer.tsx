import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    const email = "robertomoraes@rdssistemas.com";
    const whatsappNumber = "5521996737924";
    const whatsappDisplay = "(21) 99673-7924";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Olá, gostaria de falar com a RDS SISTEMAS."
    )}`;

    const instagramUrl = "https://www.instagram.com/rds_automacao";
    const facebookUrl =
        "https://www.facebook.com/profile.php?id=100083911804836";

    return (
        <footer className="bg-gray-900 dark:bg-black text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Coluna 1 - Logo */}
                    <div>
                        <Image
                            src="/logo-rds.png"
                            alt="RDS SISTEMAS"
                            width={160}
                            height={50}
                            className="h-auto w-auto mb-4"
                        />
                        <p className="text-gray-400">
                            Automação comercial do Rio de Janeiro para todo o Brasil.
                        </p>
                    </div>

                    {/* Coluna 2 - Navegação */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Navegação</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <Link href="/" className="hover:text-blue-400 transition-colors">
                                    Início
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/empresa"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    Empresa
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/servicos"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    Serviços
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/produtos"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    Produtos
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/downloads"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    Downloads
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contato"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    Contato
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3 - Contato */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contato</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                E-mail:{" "}
                                <a
                                    href={`mailto:${email}`}
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    {email}
                                </a>
                            </li>
                            <li>
                                WhatsApp:{" "}
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    {whatsappDisplay}
                                </a>
                            </li>
                            <li className="text-sm mt-3">
                                Horário de atendimento: segunda a sexta, das 8h às 18h.
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 4 - Redes sociais */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Redes sociais</h4>
                        <p className="text-gray-400 mb-3">
                            Acompanhe novidades e conteúdos:
                        </p>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <a
                                    href={instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
                                >
                                    {/* Ícone Instagram simples */}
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
                            </li>
                            <li>
                                <a
                                    href={facebookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
                                >
                                    {/* Ícone Facebook simples */}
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
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        &copy; 2026 RDS Sistemas e Automação Comercial — CNPJ 24.213.205/0001-13. Todos os direitos reservados.
                    </p>
                    <ul className="flex gap-6 text-sm text-gray-400 mt-4 md:mt-0">
                        <li>
                            <a href="#" className="hover:text-blue-400 transition-colors">
                                Privacidade
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition-colors">
                                Termos
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition-colors">
                                Cookies
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
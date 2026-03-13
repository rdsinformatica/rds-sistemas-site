"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
    const [menuAberto, setMenuAberto] = useState(false);

    const links = [
        { href: "/", label: "Início" },
        { href: "/empresa", label: "Empresa" },
        { href: "/servicos", label: "Serviços" },
        { href: "/produtos", label: "Produtos" },
        { href: "/downloads", label: "Downloads" },
    ];

    return (
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center hover:opacity-80 transition-opacity"
                    >
                        <Image
                            src="/logo-rds.png"
                            alt="RDS SISTEMAS"
                            width={160}
                            height={50}
                            priority
                            className="h-auto w-auto"
                        />
                    </Link>

                    {/* Menu desktop */}
                    <ul className="hidden md:flex gap-8 items-center">
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/contato"
                                className="bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                            >
                                Contato
                            </Link>
                        </li>
                    </ul>

                    {/* Botão menu mobile */}
                    <button
                        className="md:hidden text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                        onClick={() => setMenuAberto((aberto) => !aberto)}
                        aria-label="Abrir menu"
                    >
                        {menuAberto ? (
                            // ícone X (fechar)
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            // ícone hambúrguer (abrir)
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Menu mobile dropdown */}
                {menuAberto && (
                    <div className="md:hidden mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                        <ul className="flex flex-col gap-3">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        onClick={() => setMenuAberto(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/contato"
                                    className="block bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-lg text-center hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                                    onClick={() => setMenuAberto(false)}
                                >
                                    Contato
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}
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
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/70 backdrop-blur-sm border-b border-white/5">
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
                                    className="text-white hover:text-blue-300 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/contato"
                                className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-[0_0_18px_rgba(37,99,235,0.8)] hover:bg-blue-500 hover:shadow-[0_0_26px_rgba(59,130,246,1)] transition-all"
                            >
                                Contato
                            </Link>
                        </li>
                    </ul>

                    {/* Botão menu mobile */}
                    <button
                        className="md:hidden text-white hover:text-blue-300"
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
                    <div className="md:hidden mt-4 border-t border-[#1f2937] pt-4">
                        <ul className="flex flex-col gap-3">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="block text-white hover:text-blue-300 transition-colors"
                                        onClick={() => setMenuAberto(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/contato"
                                    className="block bg-blue-600 text-white px-4 py-2 rounded-full text-center shadow-[0_0_18px_rgba(37,99,235,0.8)] hover:bg-blue-500 hover:shadow-[0_0_26px_rgba(59,130,246,1)] transition-all"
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
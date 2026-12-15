import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Downloads | RDS SISTEMAS',
    description: 'Área de downloads da RDS SISTEMAS em construção. Precisa de um arquivo ou atualização? Fale com a RDS no WhatsApp.',
};

export default function Downloads() {
    return (
        <main className="w-full pt-20 md:pt-1 bg-[#020617] min-h-[70vh]">
            <section className="bg-[#021526] py-20 md:py-28 border-b border-[#1f2937]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Em construção</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-6">Downloads</h1>
                    <p className="text-lg text-gray-300 leading-relaxed mb-10">
                        Estamos preparando esta área para reunir instaladores, atualizações e manuais.
                        Enquanto isso, se você precisa de algum arquivo ou atualização do seu sistema,
                        fale com a RDS no WhatsApp <strong className="text-white">(21) 99673-7924</strong> que
                        enviamos para você.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://wa.me/5521996737924" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors">
                            Pedir pelo WhatsApp
                        </a>
                        <Link href="/produtos" className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold border border-blue-400 text-blue-300 hover:bg-blue-950/40 transition-colors">
                            Ver sistemas e módulos
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

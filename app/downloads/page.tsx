import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Downloads | RDS SISTEMAS',
    description: 'Baixe grátis o RDS Diagnóstico: ferramenta da RDS SISTEMAS que faz o diagnóstico completo e imparcial da saúde do computador, corrige o que é seguro, otimiza o Windows, testa a rede e gera relatório em PDF.',
};

const DOWNLOAD_EXE = 'https://downloads.187-77-40-91.sslip.io/RDS-Diagnostico.exe';
const DOWNLOAD_DISTANT = 'https://downloads.187-77-40-91.sslip.io/distant-desktop.exe';
const DIGISAT_INSTALADOR = 'https://downloads.digisat.com.br/downloads/2.0.26348.4/DigisatInstalador.exe';
const EXEMPLO_PDF = 'https://downloads.187-77-40-91.sslip.io/Exemplo-Relatorio-RDS-Diagnostico.pdf';
const WHATSAPP = 'https://wa.me/5521996737924';
const EMAIL = 'rdsinformatica.rj@gmail.com';

const recursos = [
    {
        titulo: 'Diagnóstico completo e imparcial',
        texto: 'Nota de saúde do computador e todos os problemas registrados pelo próprio Windows: desligamentos, travamentos, disco, memória, processador e atualizações — com datas, horários e quantidades.',
    },
    {
        titulo: 'Encontra, corrige e mostra o que falta',
        texto: 'O relatório separa com clareza: o que foi encontrado, o que o programa já corrigiu na hora e o que ainda falta fazer, em linguagem simples, sem termos técnicos.',
    },
    {
        titulo: 'Manutenção e otimização seguras',
        texto: 'Com uma autorização só, cria ponto de restauração e roda a manutenção do Windows: reparo de arquivos, limpeza, firewall e a otimização que deixa a máquina mais leve — tudo registrado e reversível.',
    },
    {
        titulo: 'Teste de rede completo',
        texto: 'Mede a velocidade da conexão, a estabilidade (atraso, oscilação e perda de pacotes), quedas do link e erros da placa de rede — e oferece a limpeza e o reset da rede quando precisa.',
    },
    {
        titulo: 'Segurança e vírus',
        texto: 'Confere antivírus, firewall e proteções do Windows e, se você marcar a opção, roda uma verificação rápida de vírus com a proteção do próprio Windows.',
    },
    {
        titulo: 'Relatório em PDF e veredito de upgrade',
        texto: 'No final, gera um relatório profissional em PDF e diz, com justificativa, se a máquina ainda vale um upgrade (memória, SSD) ou se já está no limite e compensa trocar.',
    },
];

const passos = [
    {
        numero: '1',
        titulo: 'Baixe o programa',
        texto: 'Clique no botão de download aqui nesta página. É um arquivo único, sem instalação: baixou, é só abrir.',
    },
    {
        numero: '2',
        titulo: 'Rode no computador',
        texto: 'Abra o programa no computador que você quer examinar, informe o nome da empresa (opcional) e inicie o diagnóstico. Ele mostra o progresso em linguagem simples.',
    },
    {
        numero: '3',
        titulo: 'Receba o relatório',
        texto: 'Veja a nota de saúde, autorize as correções seguras e gere o PDF. Se quiser, envie o relatório para a RDS no WhatsApp (21) 99673-7924.',
    },
];

const faq = [
    {
        pergunta: 'O RDS Diagnóstico é grátis?',
        resposta: 'Sim. O download e o uso são gratuitos, para clientes e para qualquer pessoa que queira conhecer a saúde do próprio computador.',
    },
    {
        pergunta: 'Precisa instalar alguma coisa?',
        resposta: 'Não. É um programa único que roda direto, sem instalação. Ele pede permissão de administrador apenas para as verificações e correções que precisam dela, explicando na tela.',
    },
    {
        pergunta: 'Meus dados saem do computador?',
        resposta: 'Não. O diagnóstico roda todo na sua máquina e o relatório é gerado localmente, em PDF. Nenhum arquivo pessoal é lido nem enviado para lugar nenhum.',
    },
    {
        pergunta: 'Ele corrige os problemas sozinho?',
        resposta: 'Ele corrige, com a sua autorização, apenas o que é seguro e reversível (sempre com ponto de restauração antes): reparo de arquivos do Windows, limpeza, firewall, proteção do sistema e otimização. O que depende de peça ou de decisão — memória, disco, troca de equipamento — ele aponta no relatório com a recomendação.',
    },
];

export default function Downloads() {
    return (
        <main className="w-full pt-20 md:pt-1 bg-[#020617]">
            {/* Hero */}
            <section className="bg-[#021526] py-16 md:py-24 border-b border-[#1f2937]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Downloads</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-6">Ferramentas gratuitas da RDS</h1>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        Programas desenvolvidos pela RDS Sistemas e Automação Comercial para ajudar você a cuidar
                        dos computadores da sua empresa — começando pelo RDS Diagnóstico.
                    </p>
                </div>
            </section>

            {/* Ferramenta em destaque */}
            <section className="py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-blue-900/60 bg-gradient-to-b from-[#032038] to-[#021526] p-6 sm:p-10 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
                        <div className="flex flex-col lg:flex-row lg:items-start gap-10">
                            <div className="flex-1">
                                <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">Grátis</span>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">RDS Diagnóstico</h2>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    O computador da sua loja está lento, travando ou desligando sozinho — e ninguém sabe
                                    dizer o porquê? O RDS Diagnóstico examina a máquina inteira e mostra, com provas do
                                    próprio Windows, exatamente o que aconteceu: o que está errado, o que ele já corrigiu
                                    na hora e o que ainda precisa ser feito.
                                </p>
                                <p className="text-gray-300 leading-relaxed mb-8">
                                    É um diagnóstico <strong className="text-white">imparcial</strong>: ele não defende nem
                                    acusa nenhum programa — só mostra a saúde do computador, com datas, horários e
                                    quantidades, e gera um relatório profissional em PDF.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a
                                        href={DOWNLOAD_EXE}
                                        className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_22px_rgba(37,99,235,0.7)] hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] transition-all"
                                    >
                                        ⬇ Baixar grátis para Windows
                                    </a>
                                    <a
                                        href={EXEMPLO_PDF}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold border border-blue-400 text-blue-300 hover:bg-blue-950/40 transition-colors"
                                    >
                                        Ver exemplo de relatório (PDF)
                                    </a>
                                </div>
                                <p className="text-sm text-gray-400 mt-5">
                                    Versão 2.0 · 69 MB · Windows 10/11 · Sem instalação · Desenvolvido por RDS Sistemas e Automação Comercial
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
                            {recursos.map((recurso) => (
                                <div key={recurso.titulo} className="rounded-2xl border border-[#1f2937] bg-[#020617]/60 p-5">
                                    <h3 className="text-white font-semibold mb-2">{recurso.titulo}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">{recurso.texto}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* Suporte remoto */}
            <section className="pb-16 md:pb-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-blue-900/60 bg-gradient-to-b from-[#032038] to-[#021526] p-6 sm:p-10 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
                        <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Para atendimento</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-2">Suporte Remoto RDS</h2>
                        <p className="text-sm text-blue-300 font-semibold mb-4">Distant Desktop — acesso remoto para atendimento</p>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Vai receber suporte remoto da RDS e não tem nenhum programa de acesso instalado? Baixe o
                            programa aqui, abra o arquivo — <strong className="text-white">não precisa instalar nada</strong> —
                            e ele mostra um código na tela. Passe esse código para o Roberto pelo WhatsApp e,{' '}
                            <strong className="text-white">com a sua permissão</strong>, ele acessa o seu computador para
                            resolver o problema na hora, enquanto você acompanha tudo.
                        </p>
                        <p className="text-gray-300 leading-relaxed mb-8">
                            É o programa Distant Desktop, uma ferramenta de acesso remoto usada pela RDS nos
                            atendimentos. O acesso só acontece quando você abre o programa e informa o código — fechou
                            o programa, o acesso termina.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                            <div className="rounded-2xl border border-[#1f2937] bg-[#020617]/60 p-5">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold mb-3">1</span>
                                <h3 className="text-white font-semibold mb-2">Baixe e abra</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">Clique no botão de download e abra o arquivo. Não precisa instalar: ele abre direto.</p>
                            </div>
                            <div className="rounded-2xl border border-[#1f2937] bg-[#020617]/60 p-5">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold mb-3">2</span>
                                <h3 className="text-white font-semibold mb-2">Veja o seu código</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">O programa mostra um código/ID na tela. É ele que libera o acesso ao seu computador.</p>
                            </div>
                            <div className="rounded-2xl border border-[#1f2937] bg-[#020617]/60 p-5">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold mb-3">3</span>
                                <h3 className="text-white font-semibold mb-2">Passe no WhatsApp</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">Envie o código para a RDS no WhatsApp (21) 99673-7924 e acompanhe o atendimento ao vivo.</p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href={DOWNLOAD_DISTANT}
                                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_22px_rgba(37,99,235,0.7)] hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] transition-all"
                            >
                                ⬇ Baixar o programa de suporte
                            </a>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold border border-emerald-400 text-emerald-300 hover:bg-emerald-950/40 transition-colors"
                            >
                                Enviar o código no WhatsApp
                            </a>
                        </div>
                        <p className="text-sm text-gray-400 mt-5">
                            Distant Desktop versão 4.3 · 16 MB · Windows · Sem instalação · Baixe sempre desta página oficial da RDS
                        </p>
                    </div>
                </div>
            </section>

            {/* Instalador DigiSat */}
            <section className="pb-16 md:pb-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-blue-900/60 bg-gradient-to-b from-[#032038] to-[#021526] p-6 sm:p-10 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
                        <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Para clientes RDS</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-2">Instalador DigiSat</h2>
                        <p className="text-sm text-blue-300 font-semibold mb-4">Sistema Administrador DigiSat — instalador oficial</p>
                        <p className="text-gray-300 leading-relaxed mb-8">
                            Precisa instalar ou reinstalar o seu sistema DigiSat? Baixe o instalador oficial direto
                            da DigiSat pelo botão abaixo. A RDS é revenda autorizada DigiSat: fazemos a implantação,
                            a configuração, o treinamento e o suporte do sistema na sua empresa. Se precisar de ajuda
                            com a instalação, fale com a gente no WhatsApp <strong className="text-white">(21) 99673-7924</strong>.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href={DIGISAT_INSTALADOR}
                                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_22px_rgba(37,99,235,0.7)] hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] transition-all"
                            >
                                ⬇ Baixar o instalador DigiSat
                            </a>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold border border-emerald-400 text-emerald-300 hover:bg-emerald-950/40 transition-colors"
                            >
                                Pedir ajuda na instalação
                            </a>
                        </div>
                        <p className="text-sm text-gray-400 mt-5">
                            Instalador oficial DigiSat · Versão 2.0.26348.4 · Windows · Hospedado pela DigiSat
                        </p>
                    </div>
                </div>
            </section>

            {/* Como funciona */}
            <section className="py-6 md:py-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">Como funciona</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {passos.map((passo) => (
                            <div key={passo.numero} className="rounded-2xl border border-[#1f2937] bg-[#021526] p-6">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg mb-4">
                                    {passo.numero}
                                </span>
                                <h3 className="text-white font-semibold mb-2">{passo.titulo}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{passo.texto}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 mt-10">
                        <h3 className="text-amber-300 font-semibold mb-2">Ao abrir, o Windows mostrou um aviso azul?</h3>
                        <p className="text-sm text-amber-100/80 leading-relaxed">
                            É normal: como o programa é novo, o Windows pode exibir a tela do SmartScreen dizendo que o
                            editor é desconhecido. Clique em <strong className="text-amber-200">“Mais informações”</strong> e
                            depois em <strong className="text-amber-200">“Executar assim mesmo”</strong>. Baixe sempre desta
                            página oficial da RDS — assim você tem certeza de que o arquivo é o original.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-14 md:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">Perguntas frequentes</h2>
                    <div className="space-y-4">
                        {faq.map((item) => (
                            <div key={item.pergunta} className="rounded-2xl border border-[#1f2937] bg-[#021526] p-6">
                                <h3 className="text-white font-semibold mb-2">{item.pergunta}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{item.resposta}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Próximas ferramentas + contato */}
            <section className="pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="rounded-3xl border border-[#1f2937] bg-[#021526] p-8 sm:p-10">
                        <h2 className="text-2xl font-bold text-white mb-4">Mais ferramentas a caminho</h2>
                        <p className="text-gray-300 leading-relaxed mb-8">
                            Esta área reúne as ferramentas da RDS e vai receber as próximas. Precisa de algum arquivo, instalador ou
                            atualização do seu sistema agora? Fale com a RDS no WhatsApp{' '}
                            <strong className="text-white">(21) 99673-7924</strong> ou pelo e-mail{' '}
                            <a href={`mailto:${EMAIL}`} className="text-blue-300 hover:text-blue-200">
                                {EMAIL}
                            </a>{' '}
                            que enviamos para você.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                            >
                                Falar com a RDS no WhatsApp
                            </a>
                            <Link
                                href="/produtos"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold border border-blue-400 text-blue-300 hover:bg-blue-950/40 transition-colors"
                            >
                                Ver sistemas e módulos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

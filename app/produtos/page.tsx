import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'Sistemas DigiSat, Módulos e Equipamentos | RDS SISTEMAS',
    description:
        'Catálogo completo da RDS SISTEMAS, revenda autorizada DigiSat: Sistema Administrador, Gerencial, Comercial, MEI, DigiSatWeb, Conecta, Pedir Menu, Autoatendimento, DePagar, B.I., WD Connect e o aplicativo Salão Sync.',
};

const WHATSAPP = 'https://wa.me/5521996737924';
const CANAL_DIGISAT = 'https://www.youtube.com/channel/UCbJpuj1Py8zFuN-neT6STOA';

type Item = {
    titulo: string;
    resumo: string;
    bullets: string[];
    imagem?: string;
    link?: string;
    linkLabel?: string;
    video?: string;
    destaque?: boolean;
};

const sistemas: Item[] = [
    {
        titulo: 'Sistema Administrador DigiSat',
        resumo:
            'O sistema mais completo da linha DigiSat: vendas, estoque, financeiro, fiscal, fluxo de caixa e balancete, com controle de matriz e filiais. Para empresas de todos os portes que querem crescer sem trocar de sistema.',
        bullets: [
            'Emite NF-e, NFC-e, NFS-e, CT-e e MDF-e',
            'PDV completo e aplicativos mobile integrados',
            'Matriz e filiais com visão consolidada',
            'Módulos de farmácia, posto, restaurante, hotel e pet shop',
        ],
        imagem: '/images/produtos/administrador.webp',
        link: '/produtos/digisat-administrador',
        video: 'https://www.youtube.com/watch?v=63TkgJt0axU',
        destaque: true,
    },
    {
        titulo: 'Administrador Industrial DigiSat',
        resumo:
            'Tudo do Administrador, mais o controle da produção: ordens de produção, custeio e rastreabilidade para quem industrializa.',
        bullets: [
            'Ordens de produção e programação',
            'Custos diretos e indiretos',
            'Rastreabilidade de matérias-primas e produtos',
            'Integração com estoque, financeiro e vendas',
        ],
        imagem: '/images/produtos/industrial.webp',
        link: '/produtos/digisat-administrador-industrial',
    },
    {
        titulo: 'Sistema Gerencial DigiSat',
        resumo:
            'Para o comércio em crescimento: trabalho em rede, aplicativos móveis e módulos de farmácia, posto e restaurante.',
        bullets: [
            'Tudo do Comercial, com trabalho em rede',
            'Integração com PDV e aplicativos mobile',
            'Verticais de farmácia, posto e restaurante',
            'Relatórios gerenciais para decidir rápido',
        ],
        imagem: '/images/produtos/gerencial.webp',
        link: '/produtos/digisat-gerencial',
    },
    {
        titulo: 'Sistema Comercial DigiSat',
        resumo:
            'Para o pequeno comércio vender, controlar o estoque e emitir nota sem complicação.',
        bullets: [
            'Vendas, estoque e PDV',
            'Centro de custos',
            'Emite cupom fiscal, NFC-e, SAT e NF-e',
            'Geração de SPED, Sintegra e EFD',
        ],
        imagem: '/images/produtos/comercial.webp',
        link: '/produtos/digisat-comercial',
    },
    {
        titulo: 'Sistema MEI DigiSat',
        resumo:
            'Pensado para o microempreendedor individual organizar a operação e acompanhar o faturamento do ano.',
        bullets: [
            'Cadastros de clientes, fornecedores e produtos',
            'Contas a pagar e a receber',
            'Compras e vendas com emissão de NF-e',
            'Acompanhamento do faturamento anual do MEI',
        ],
        imagem: '/images/produtos/mei.webp',
        link: '/produtos/digisat-mei',
    },
    {
        titulo: 'DigiSatWeb',
        resumo:
            'Gestão em nuvem, com dashboard e Portal do Contador. O PDV continua vendendo sem internet e sincroniza quando a conexão volta.',
        bullets: [
            'Acesso de qualquer lugar, pelo navegador',
            'PDV offline que sincroniza depois',
            'SPED, Sintegra, EFD e inventário em segundo plano',
            'NF-e de entrada importada por XML ou chave de acesso',
        ],
        imagem: '/images/produtos/digisatweb.webp',
        link: '/produtos/digisatweb',
        video: 'https://www.instagram.com/reel/DcMiqJYvLf5/',
    },
    {
        titulo: 'Conecta DigiSat',
        resumo:
            'Site institucional e loja virtual integrados ao sistema de gestão, para apresentar a empresa e vender online.',
        bullets: [
            'Catálogo de produtos e loja virtual',
            'Pix, cartão e boleto',
            'Entregas por Jadlog, Correios e Melhor Envio',
            'Integrado ao sistema de gestão DigiSat',
        ],
        imagem: '/images/produtos/conecta.webp',
        link: '/produtos/conecta',
        video: 'https://www.instagram.com/reel/Dfp6tJ6v3B1/',
    },
];

const ecossistema: Item[] = [
    {
        titulo: 'Pedir Menu',
        resumo:
            'Cardápio digital e delivery com robô no WhatsApp, integração com iFood e painel da cozinha. Na versão integrada, os pedidos entram direto no Administrador.',
        bullets: ['Para restaurantes, mercados e conveniências', 'Pedidos pelo WhatsApp e iFood', 'Painel da cozinha em tempo real'],
        imagem: '/images/produtos/pedir-menu.webp',
    },
    {
        titulo: 'Módulo Menus',
        resumo:
            'Configura as etapas de montagem, combos e adicionais dentro do sistema, alimentando o cardápio e o autoatendimento.',
        bullets: ['Montagem passo a passo do produto', 'Combos e adicionais organizados', 'Integrado ao restaurante e ao delivery'],
        imagem: '/images/produtos/modulo-menus.webp',
    },
    {
        titulo: 'Autoatendimento',
        resumo:
            'Totem de autoatendimento Android que reduz filas: lê código de barras, aceita pagamento por QR Code, emite nota e recibo e mostra promoções.',
        bullets: ['Menos fila no caixa', 'Pagamento por QR Code', 'Nota fiscal e recibo no totem'],
        imagem: '/images/produtos/autoatendimento.webp',
    },
    {
        titulo: 'WD Connect',
        resumo:
            'Automação de WhatsApp da DigiSat: responde conforme horário e fluxos, consulta dados do sistema pelo WhatsApp e envia NF-e, lembretes de pagamento e relatórios agendados.',
        bullets: ['Conexão por QR Code', 'Relatórios de vendas, estoque e financeiro no WhatsApp', 'Lembretes e confirmações automáticas'],
        imagem: '/images/produtos/wd-connect.webp',
        video: 'https://www.instagram.com/reel/De-QEL2PUzG/',
    },
    {
        titulo: 'DePagar',
        resumo:
            'Plataforma de pagamentos da DigiSat: boletos e cobranças Pix com acompanhamento de emitido, recebido, vencido e baixado em um painel.',
        bullets: ['Boletos e Pix em um só lugar', 'Baixa acompanhada no painel', 'Principais bancos e fintechs integrados'],
        imagem: '/images/produtos/depagar.webp',
        video: 'https://www.instagram.com/reel/DdjanDqRSMB/',
    },
    {
        titulo: 'Túnel DigiSat',
        resumo:
            'VPN ponto a ponto que conecta matriz e filiais e permite acesso remoto sem IP fixo, com até 10 máquinas Windows ao mesmo tempo.',
        bullets: ['Matriz e filiais conectadas', 'Acesso remoto sem IP fixo', 'Base para o suporte remoto da RDS'],
        imagem: '/images/produtos/tunel.webp',
    },
    {
        titulo: 'B.I. DigiSat',
        resumo:
            'Transforma os dados do sistema em gráficos, dashboards personalizados e relatórios avançados com filtros dinâmicos.',
        bullets: ['Dashboards personalizados', 'Filtros dinâmicos por período e segmento', 'Integrado ao DigiSat Desktop'],
        imagem: '/images/produtos/bi.webp',
        video: 'https://www.instagram.com/reel/Dgigujtv7Ld/',
    },
    {
        titulo: 'PDV Mobile',
        resumo:
            'Frente de caixa no celular ou tablet, integrada ao sistema — inclusive na versão para posto de combustível, atendendo o cliente na pista.',
        bullets: ['Venda fora do caixa fixo', 'Integrado ao estoque e ao financeiro', 'Versões para comércio e posto'],
        imagem: '/images/produtos/pdv-mobile.webp',
    },
    {
        titulo: 'Portal do Contador',
        resumo:
            'Portal web para o contador acessar documentos e arquivos fiscais da empresa, como NF-e e SPED, sem pedir arquivo por arquivo.',
        bullets: ['Documentos fiscais sempre à mão', 'Menos troca de arquivos por e-mail', 'Fechamento do mês mais rápido'],
        imagem: '/images/produtos/portal-contador.webp',
    },
];

const setoriais = [
    { nome: 'Farmácia', texto: 'Cadastro de medicamentos, pacientes, farmacêuticos e prescritores.', imagem: '/images/produtos/farmacia.webp' },
    { nome: 'Posto de combustível', texto: 'Combustíveis e derivados, frentistas, abastecimentos do concentrador em tempo real e App Posto Mobile.', imagem: '/images/produtos/posto.webp' },
    { nome: 'Restaurante', texto: 'Mesas, conta cliente, cardápio, delivery, integração iFood, App Restaurante Mobile e Módulo Menus.', imagem: '/images/produtos/restaurante.webp' },
    { nome: 'Hotel', texto: 'Reservas, status e limpeza dos quartos, manutenção e produtos consumidos, com App Serviços de Quartos.', imagem: '/images/produtos/hotel.webp' },
    { nome: 'Pet shop', texto: 'Módulo próprio para a rotina de pet shops dentro do Administrador.', imagem: '/images/produtos/petshop.webp' },
];

function Card({ item }: { item: Item }) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
            {item.imagem ? (
                <div className="w-full bg-slate-100 dark:bg-gray-900">
                    <Image src={item.imagem} alt={item.titulo} width={400} height={250} className="w-full h-44 object-cover" />
                </div>
            ) : (
                <div className="w-full h-44 bg-gradient-to-br from-blue-700 to-[#021526] flex items-center justify-center px-6">
                    <span className="text-white text-xl font-bold text-center">{item.titulo}</span>
                </div>
            )}
            <div className="p-6 flex flex-col flex-grow">
                {item.destaque && (
                    <span className="self-start bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                        O mais completo da linha
                    </span>
                )}
                <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-3">{item.titulo}</h3>
                <p className="text-gray-700 dark:text-gray-400 mb-4 leading-relaxed">{item.resumo}</p>
                <ul className="space-y-2 mb-4">
                    {item.bullets.map((b) => (
                        <li key={b} className="flex items-start text-gray-700 dark:text-gray-400 text-sm">
                            <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-auto flex flex-col gap-2">
                    {item.link && (
                        <Link href={item.link} className="bg-blue-600 dark:bg-blue-700 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
                            {item.linkLabel ?? 'Saiba mais'}
                        </Link>
                    )}
                    {item.video && (
                        <a href={item.video} target="_blank" rel="noopener noreferrer" className="text-center px-6 py-2 rounded-lg font-semibold border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors">
                            ▶ Vídeo oficial DigiSat
                        </a>
                    )}
                    {!item.link && (
                        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-blue-600 dark:bg-blue-700 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
                            Pedir demonstração
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Produtos() {
    return (
        <main className="w-full bg-white text-slate-700">
            {/* ============ HERÓI ============ */}
            <section className="relative w-full overflow-hidden bg-[#0b2239]">
                <Image
                    src="/images/produtos/heroi-pdv-varejo.webp"
                    alt="Balcão de varejo brasileiro com frente de caixa (PDV) em operação"
                    width={2048}
                    height={896}
                    priority
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#081c30]/95 via-[#081c30]/80 to-[#081c30]/20" />
                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                    <div className="max-w-2xl">
                        <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-sky-200 mb-4">
                            Revenda autorizada DigiSat
                        </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Sistemas DigiSat e soluções RDS para o seu negócio
                        </h1>
                        <p className="text-lg md:text-xl text-slate-100 mb-8 leading-relaxed">
                            A RDS SISTEMAS é revenda autorizada DigiSat: implantamos, configuramos,
                            treinamos sua equipe e damos suporte técnico remoto. A linha é cumulativa —
                            cada sistema tem tudo do anterior e acrescenta o que o seu porte de empresa
                            passa a precisar: MEI, Comercial, Gerencial, Administrador e Industrial.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base md:text-lg font-semibold text-white bg-green-600 hover:bg-green-500 transition-colors"
                            >
                                Falar no WhatsApp
                            </a>
                            <a
                                href="#sistemas"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base md:text-lg font-semibold border border-white/70 text-white hover:bg-white/10 transition-colors"
                            >
                                Ver os sistemas
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section id="sistemas" className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Sistemas de gestão DigiSat</h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl">
                        Do microempreendedor à rede de lojas com matriz e filiais, há um sistema
                        DigiSat para cada momento da sua empresa — e você sobe de degrau sem trocar
                        de plataforma.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">
                        {sistemas.map((s) => (
                            <Card key={s.titulo} item={s} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Ecossistema DigiSat: módulos e ferramentas</h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl">
                        Ferramentas que se conectam ao sistema de gestão e agregam vendas, atendimento
                        e controle ao seu dia a dia. Vídeos oficiais da DigiSat nos cards, e mais no{' '}
                        <a href={CANAL_DIGISAT} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold underline">
                            canal da DigiSat no YouTube
                        </a>
                        .
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">
                        {ecossistema.map((s) => (
                            <Card key={s.titulo} item={s} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Módulos por segmento</h2>
                    <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl mb-10">
                        Farmácia, posto e restaurante a partir do Gerencial; hotel e pet shop no
                        Administrador.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {setoriais.map((s) => (
                            <div key={s.nome} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                                <Image src={s.imagem} alt={s.nome} width={400} height={250} className="w-full h-44 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">{s.nome}</h3>
                                    <p className="text-gray-700 dark:text-gray-400 leading-relaxed">{s.texto}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-[#021526]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">Aplicativo próprio RDS</span>
                    <h2 className="text-4xl font-bold text-white mt-4 mb-4">Salão Sync</h2>
                    <Image src="/images/produtos/salao-sync.webp" alt="Salão Sync" width={1200} height={400} className="w-full h-56 md:h-72 object-cover rounded-lg mb-8" />
                    <p className="text-lg text-gray-300 max-w-3xl leading-relaxed mb-6">
                        O aplicativo da RDS para salões de beleza e profissionais da beleza: agenda,
                        clientes, serviços, caixa e comissões, com lembretes automáticos e bot de
                        WhatsApp do próprio salão. Comece grátis, sem cartão; o Premium custa
                        R$ 29,99/mês, com 15 dias de degustação.
                    </p>
                    <ul className="space-y-2 mb-8">
                        {[
                            'Plano grátis para sempre: 1 profissional, agenda e cadastro de clientes',
                            'Premium com lembretes automáticos e bot de agendamento no WhatsApp',
                            'Caixa, comissões e histórico do salão em um só lugar',
                        ].map((b) => (
                            <li key={b} className="flex items-start text-gray-300">
                                <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                    <a href="https://go.salaosync.cloud" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-400 transition-colors">
                        Conhecer o Salão Sync
                    </a>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-white dark:bg-gray-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Equipamentos e suprimentos de automação</h2>
                    <Image src="/images/produtos/equipamentos.webp" alt="Equipamentos e suprimentos de automação" width={1200} height={400} className="w-full h-56 md:h-72 object-cover rounded-lg mb-8" />
                    <p className="text-lg text-gray-700 dark:text-gray-400 mb-6">
                        Além dos sistemas, a RDS vende os equipamentos e suprimentos do ponto de venda,
                        com compatibilidade garantida com o seu sistema DigiSat.
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 ml-4">
                        {[
                            'Computadores, monitores e terminais de atendimento',
                            'Impressoras fiscais e não fiscais',
                            'Leitores de código de barras',
                            'Balanças e gavetas de dinheiro',
                            'Checkouts e gôndolas',
                            'Teclados, mouses e periféricos',
                            'Bobinas e etiquetas',
                            'Equipamentos de rede',
                        ].map((item) => (
                            <li key={item} className="flex items-start text-gray-700 dark:text-gray-400 text-base">
                                <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-1.5 flex-shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 bg-slate-50 dark:bg-gray-900 rounded-lg p-8 text-center">
                        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                            Não sabe qual sistema é o ideal para o seu negócio? Fale com a RDS no
                            WhatsApp <strong>(21) 99673-7924</strong> e peça uma demonstração — a proposta
                            é personalizada para o seu segmento.
                        </p>
                        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-500 transition-colors">
                            Falar com a RDS no WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}

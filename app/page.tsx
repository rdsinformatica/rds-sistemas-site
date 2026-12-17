import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'RDS SISTEMAS - Automação Comercial, Software PDV e Equipamentos',
  description:
    'Automação comercial completa: software PDV, emissão fiscal (NFC-e, NFe, SAT) e equipamentos para supermercados, lojas, farmácias e outros comércios. RDS SISTEMAS do Rio de Janeiro para todo o Brasil.',
  keywords:
    'automação comercial, PDV, NFC-e, NFe, SAT, software, equipamentos, RDS Sistemas',
};

const WHATSAPP = 'https://wa.me/5521996737924';

function whatsappConsulta(produto: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(
    `Olá! Quero consultar o produto: ${produto}. Pode me passar mais informações?`
  )}`;
}

const equipamentos = [
  {
    nome: 'Totem de autoatendimento Elgin',
    modelo: 'Kiosk MK 11',
    imagem: '/images/home/equipamentos/totem-elgin.webp',
    alt: 'Totem de autoatendimento Elgin Kiosk MK 11',
    descricao:
      'Totem para o cliente fazer o próprio pedido e pagamento, sem fila no caixa. Tela touch, leitor de código de barras e impressora de cupom integrados.',
  },
  {
    nome: 'Terminal PDV All in One Elgin',
    modelo: 'SB1015 touch 15,6"',
    imagem: '/images/home/equipamentos/terminal-pdv-elgin.webp',
    alt: 'Terminal PDV All in One Elgin SB1015 com tela touch',
    descricao:
      'PDV completo em uma tela só: computador touch all in one para a frente de caixa, sem torre ocupando o balcão.',
  },
  {
    nome: 'Impressora térmica Elgin',
    modelo: 'i8 — NFC-e / SAT',
    imagem: '/images/home/equipamentos/impressora-elgin.webp',
    alt: 'Impressora térmica de cupom Elgin i8',
    descricao:
      'Impressora de cupom rápida e robusta para o PDV, pronta para NFC-e e SAT, com guilhotina automática e conexão de rede.',
  },
  {
    nome: 'Balança comercial Elgin',
    modelo: 'DP30-T — 30 kg',
    imagem: '/images/home/equipamentos/balanca-elgin.webp',
    alt: 'Balança computadora Elgin DP30-T',
    descricao:
      'Balança computadora para pesar e precificar no balcão, com bateria interna e comunicação com o sistema e a impressora de etiquetas.',
  },
  {
    nome: 'Leitor de código de barras Elgin',
    modelo: 'BR-520 1D/2D',
    imagem: '/images/home/equipamentos/leitor-elgin.webp',
    alt: 'Leitor de código de barras Elgin BR-520',
    descricao:
      'Leitor de mão 1D/2D para o caixa: lê código de barras e QR Code com agilidade, plug & play no PDV.',
  },
  {
    nome: 'Notebook Dell',
    modelo: 'Linha empresarial Pro',
    imagem: '/images/home/equipamentos/notebook-dell.webp',
    alt: 'Notebook Dell da linha empresarial Pro',
    descricao:
      'Notebooks Dell da linha empresarial para a retaguarda e a gerência da loja: desempenho e durabilidade para rodar o sistema o dia todo.',
  },
  {
    nome: 'Notebook Lenovo ThinkPad',
    modelo: 'Linha empresarial',
    imagem: '/images/home/equipamentos/notebook-lenovo.webp',
    alt: 'Notebook Lenovo ThinkPad da linha empresarial',
    descricao:
      'Notebooks Lenovo ThinkPad, a linha empresarial reconhecida pela resistência, para o escritório e a retaguarda do comércio.',
  },
];

export default function Home() {
  return (
    <main className="w-full bg-white text-slate-700">
      {/* ============ HERÓI ============ */}
      <section className="relative w-full overflow-hidden bg-[#0b2239]">
        <Image
          src="/images/home/heroi-loja-construcao.webp"
          alt="Loja de materiais de construção ampla e organizada atendida pela RDS Sistemas"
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
              Automação comercial completa para a sua loja
            </h1>
            <p className="text-lg md:text-xl text-slate-100 mb-8 leading-relaxed">
              Sistemas de gestão DigiSat com implantação, configuração,
              treinamento e suporte técnico remoto — e os equipamentos e
              suprimentos do ponto de venda, em um só lugar. A RDS SISTEMAS
              atende do Rio de Janeiro para todo o Brasil.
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
              <Link
                href="/produtos"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base md:text-lg font-semibold border border-white/70 text-white hover:bg-white/10 transition-colors"
              >
                Conhecer os produtos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAIXA DE SEGMENTOS ============ */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-base md:text-lg text-slate-600 text-center leading-relaxed">
            <span className="font-semibold text-[#0b2239]">Soluções para o seu segmento:</span>{' '}
            supermercados, materiais de construção, farmácias, lojas de roupa,
            autopeças, autocenters e oficinas mecânicas.
          </p>
        </div>
      </section>

      {/* ============ SEÇÃO 1: SOLUÇÕES EM AUTOMAÇÃO ============ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b2239] mb-4">
              Soluções completas em automação comercial
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl">
              A RDS SISTEMAS integra sistemas, equipamentos e processos para que
              o seu comércio trabalhe com mais agilidade, segurança fiscal e
              controle de gestão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-7 rounded-xl border border-slate-200 shadow-sm hover:border-[#0b2239]/40 hover:shadow transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Frente de Caixa (PDV) para o seu segmento
              </h3>
              <p className="text-slate-600">
                PDV ágil e intuitivo, com emissão de cupons fiscais, integração
                com leitores de código de barras, balanças, gavetas de dinheiro
                e demais equipamentos de automação.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 shadow-sm hover:border-[#0b2239]/40 hover:shadow transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Emissão Fiscal: NFC-e, NFe e SAT
              </h3>
              <p className="text-slate-600">
                Implementamos e mantemos toda a infraestrutura fiscal do seu
                negócio, incluindo NFC-e, NFe, SAT e integração com TEF, sempre
                em conformidade com a legislação.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 shadow-sm hover:border-[#0b2239]/40 hover:shadow transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Gestão de Estoque, Vendas e Financeiro
              </h3>
              <p className="text-slate-600">
                Soluções para controle de estoque, cadastro de produtos, vendas,
                contas a pagar/receber e relatórios gerenciais para apoiar a
                tomada de decisão.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 shadow-sm hover:border-[#0b2239]/40 hover:shadow transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Automação para diferentes tipos de comércio
              </h3>
              <p className="text-slate-600">
                Supermercados, farmácias, materiais de construção, lojas de
                roupa, autopeças, autocenters e oficinas mecânicas: adaptamos o
                sistema à realidade do seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 2: EQUIPAMENTOS E SUPRIMENTOS (VITRINE) ============ */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b2239] mb-4">
              Equipamentos e suprimentos
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl">
              Além do software, a RDS vende os equipamentos de automação do
              ponto de venda — totem de autoatendimento, balanças, impressoras,
              leitores, terminais e notebooks empresariais Dell e Lenovo — com
              compatibilidade garantida com o seu sistema. Venda sob consulta
              e sob encomenda, sem preço de vitrine: cada loja recebe a
              configuração certa para o seu balcão.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {equipamentos.map((item) => (
              <div
                key={item.nome}
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow transition-shadow"
              >
                <div className="h-44 flex items-center justify-center bg-white p-4 border-b border-slate-100">
                  <Image
                    src={item.imagem}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#0b2239] leading-snug">
                    {item.nome}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">
                    {item.modelo}
                  </p>
                  <p className="text-sm text-slate-600 mb-4 flex-1">
                    {item.descricao}
                  </p>
                  <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-3 py-1 mb-4">
                    Sob consulta / sob encomenda
                  </span>
                  <a
                    href={whatsappConsulta(`${item.nome} (${item.modelo})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-green-600 hover:bg-green-500 transition-colors"
                  >
                    Consultar no WhatsApp
                  </a>
                </div>
              </div>
            ))}

            {/* Card de suprimentos (sem foto) */}
            <div className="bg-[#0b2239] rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-white leading-snug">
                  Suprimentos: bobinas e etiquetas
                </h3>
                <p className="text-sm font-medium text-sky-200 mb-2">
                  Para impressoras e balanças
                </p>
                <p className="text-sm text-slate-200 mb-4 flex-1">
                  Bobinas térmicas para impressora de cupom e etiquetas para
                  balança e gôndola, nos tamanhos que o seu equipamento usa —
                  reposição contínua para o seu PDV não parar.
                </p>
                <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide bg-white/10 text-amber-200 border border-amber-200/40 rounded-full px-3 py-1 mb-4">
                  Sob consulta / sob encomenda
                </span>
                <a
                  href={whatsappConsulta('Suprimentos: bobinas e etiquetas')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-green-600 hover:bg-green-500 transition-colors"
                >
                  Consultar no WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/produtos"
              className="inline-block border-2 border-[#0b2239] text-[#0b2239] px-8 py-3 rounded-full font-semibold hover:bg-[#0b2239] hover:text-white transition-colors"
            >
              Ver todos os equipamentos em Produtos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 3: ECOSSISTEMA E APLICATIVOS ============ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b2239] mb-4">
              Ecossistema DigiSat e aplicativo próprio
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl">
              Além dos sistemas de gestão, o ecossistema DigiSat tem ferramentas
              que agregam vendas e atendimento: Pedir Menu, Autoatendimento,
              DePagar, B.I., WD Connect e Túnel DigiSat. E para salões de
              beleza, a RDS desenvolveu o Salão Sync, aplicativo próprio de
              agenda, caixa e comissões com plano grátis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-slate-50 p-7 rounded-xl border border-slate-200 hover:border-[#0b2239]/40 transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Pedir Menu e Autoatendimento
              </h3>
              <p className="text-slate-600">
                Cardápio digital com robô no WhatsApp, integração iFood e totem de autoatendimento que reduz filas.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-xl border border-slate-200 hover:border-[#0b2239]/40 transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                DePagar, B.I. e WD Connect
              </h3>
              <p className="text-slate-600">
                Boletos e Pix acompanhados em painel, dashboards de gestão e automação de WhatsApp integrada ao sistema.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-xl border border-slate-200 hover:border-[#0b2239]/40 transition-all">
              <h3 className="text-xl font-bold text-[#0b2239] mb-3">
                Salão Sync, da RDS
              </h3>
              <p className="text-slate-600">
                Aplicativo para salões de beleza: agenda, clientes, caixa, comissões e lembretes automáticos. Comece grátis em go.salaosync.cloud.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/produtos"
              className="inline-block bg-[#0b2239] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#12365a] transition-colors"
            >
              Ver sistemas e módulos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 4: SOBRE RDS ============ */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b2239] mb-8">
            RDS SISTEMAS: automação comercial do Rio de Janeiro para todo o
            Brasil
          </h2>

          <div className="max-w-3xl">
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A RDS SISTEMAS é uma empresa de automação comercial e
              desenvolvimento de software com sede no Rio de Janeiro/RJ e
              atendimento em todo o Brasil. Atendemos supermercados, materiais
              de construção, farmácias, lojas de roupa, autopeças, autocenters,
              oficinas mecânicas e diversos outros tipos de comércio, oferecendo
              soluções completas em sistemas, equipamentos e suporte.
            </p>

            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Unimos conhecimento técnico, experiência em legislação fiscal e
              foco no resultado do cliente para construir parcerias de longo
              prazo.
            </p>

            <Link
              href="/empresa"
              className="inline-block bg-[#0b2239] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#12365a] transition-colors"
            >
              Conheça nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 5: POR QUE ESCOLHER ============ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b2239] mb-12">
            Por que escolher a RDS SISTEMAS?
          </h2>

          <div className="max-w-3xl">
            <ul className="space-y-5">
              {[
                'Experiência em automação comercial para diferentes segmentos de comércio',
                'Domínio de PDV, NFC-e, NFe, SAT e integrações fiscais',
                'Soluções completas: software, equipamentos e suporte',
                'Atendimento remoto para todo o Brasil',
                'Foco em desempenho, estabilidade e conformidade fiscal',
              ].map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-[#0b2239] text-white font-bold flex-shrink-0 text-sm">
                    ✓
                  </div>
                  <span className="text-lg text-slate-600 pt-0.5">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 6: CTA FINAL ============ */}
      <section className="py-16 md:py-20 bg-[#0b2239] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Pronto para levar a automação do seu comércio a outro nível?
          </h2>

          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Entre em contato com a RDS SISTEMAS e receba uma avaliação das
            necessidades do seu negócio, com uma proposta personalizada para o
            seu segmento.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-green-500 transition-colors"
            >
              Falar no WhatsApp
            </a>
            <Link
              href="/contato"
              className="inline-block bg-white text-[#0b2239] px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-colors"
            >
              Falar com a RDS SISTEMAS
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

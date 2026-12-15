import { Metadata } from 'next';
import Link from 'next/link';
import BannerCarousel from './components/BannerCarousel';

export const metadata: Metadata = {
  title: 'RDS SISTEMAS - Automação Comercial, Software PDV e Equipamentos',
  description:
    'Automação comercial completa: software PDV, emissão fiscal (NFC-e, NFe, SAT) e equipamentos para supermercados, lojas, farmácias e outros comércios. RDS SISTEMAS do Rio de Janeiro para todo o Brasil.',
  keywords:
    'automação comercial, PDV, NFC-e, NFe, SAT, software, equipamentos, RDS Sistemas',
};

export default function Home() {
  const bannerImages = [
    '/banners/home/banner1.png',
    '/banners/home/banner2.png',
    '/banners/home/banner3.png',
    '/banners/home/banner4.png',
  ];

  return (
    <main className="w-full pt-8 md:pt-1 bg-[#020617]">
      {/* ============ BANNER CAROUSEL (FULL WIDTH) ============ */}
      <section className="w-screen">
        <BannerCarousel images={bannerImages} />
      </section>

      {/* ============ SEÇÃO 1: HERO ============ */}
      <section className="bg-[#021526] py-16 md:py-20 border-b border-[#1f2937]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Automação comercial e software para o comércio em todo o Brasil
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              A RDS SISTEMAS é revenda autorizada DigiSat, do Rio de Janeiro para
              todo o Brasil: implantação, configuração, treinamento e suporte
              técnico remoto dos sistemas DigiSat, além da venda de equipamentos
              de automação e do nosso aplicativo Salão Sync.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/contato"
                className="
                  inline-flex items-center justify-center
                  px-8 py-3 rounded-full
                  text-base md:text-lg font-semibold
                  text-white
                  bg-blue-600
                  shadow-[0_0_18px_rgba(37,99,235,0.8)]
                  hover:bg-blue-500
                  hover:shadow-[0_0_26px_rgba(59,130,246,1)]
                  transition-all
                "
              >
                Falar com um especialista
              </Link>

              <Link
                href="/servicos"
                className="
                  inline-flex items-center justify-center
                  px-8 py-3 rounded-full
                  text-base md:text-lg font-semibold
                  border border-blue-400
                  text-blue-300
                  bg-transparent
                  hover:bg-blue-950/40
                  hover:border-blue-300
                  transition-all
                "
              >
                Conhecer nossos serviços
              </Link>
            </div>

            <p className="text-base md:text-lg text-gray-400 font-medium">
              Supermercados, materiais de construção, farmácias, lojas de
              roupa, autopeças, autocenters e oficinas mecânicas: temos soluções
              pensadas para o dia a dia do seu comércio.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 2: SOLUÇÕES EM AUTOMAÇÃO ============ */}
      <section className="py-16 md:py-20 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Soluções completas em automação comercial
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl">
              A RDS SISTEMAS integra sistemas, equipamentos e processos para que
              o seu comércio trabalhe com mais agilidade, segurança fiscal e
              controle de gestão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-[#0f172a] p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Frente de Caixa (PDV) para o seu segmento
              </h3>
              <p className="text-gray-300">
                PDV ágil e intuitivo, com emissão de cupons fiscais, integração
                com leitores de código de barras, balanças, gavetas de dinheiro
                e demais equipamentos de automação.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0f172a] p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Emissão Fiscal: NFC-e, NFe e SAT
              </h3>
              <p className="text-gray-300">
                Implementamos e mantemos toda a infraestrutura fiscal do seu
                negócio, incluindo NFC-e, NFe, SAT e integração com TEF, sempre
                em conformidade com a legislação.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0f172a] p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Gestão de Estoque, Vendas e Financeiro
              </h3>
              <p className="text-gray-300">
                Soluções para controle de estoque, cadastro de produtos, vendas,
                contas a pagar/receber e relatórios gerenciais para apoiar a
                tomada de decisão.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#0f172a] p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Automação para diferentes tipos de comércio
              </h3>
              <p className="text-gray-300">
                Supermercados, farmácias, materiais de construção, lojas de
                roupa, autopeças, autocenters e oficinas mecânicas: adaptamos o
                sistema à realidade do seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 3: EQUIPAMENTOS ============ */}
      <section className="py-16 md:py-20 bg-[#0f172a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Equipamentos de automação e informática para o seu PDV
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl">
              Além do software, a RDS SISTEMAS oferece a venda de equipamentos
              de automação comercial e informática, garantindo compatibilidade e
              desempenho no ponto de venda.
            </p>
          </div>

          <div className="bg-[#020617] rounded-xl p-8 md:p-12 border border-[#1f2937] mb-10">
            <h3 className="text-2xl font-bold text-white mb-8">Categorias</h3>
            <ul className="space-y-3">
              {[
                'Impressoras fiscais e não-fiscais',
                'Leitores de código de barras',
                'Gavetas de dinheiro',
                'Computadores, monitores e terminais de atendimento',
                'Equipamentos de rede e periféricos em geral',
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start text-gray-300"
                >
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <Link
              href="/produtos"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-500 transition-colors shadow-[0_0_18px_rgba(37,99,235,0.6)]"
            >
              Ver nossos equipamentos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 4: APLICATIVOS WEB ============ */}
      <section className="py-16 md:py-20 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ecossistema DigiSat e aplicativo próprio
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl">
              Além dos sistemas de gestão, o ecossistema DigiSat tem ferramentas
              que agregam vendas e atendimento: Pedir Menu, Autoatendimento,
              DePagar, B.I., WD Connect e Túnel DigiSat. E para salões de
              beleza, a RDS desenvolveu o Salão Sync, aplicativo próprio de
              agenda, caixa e comissões com plano grátis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Pedir Menu e Autoatendimento
              </h3>
              <p className="text-gray-300">
                Cardápio digital com robô no WhatsApp, integração iFood e totem de autoatendimento que reduz filas.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                DePagar, B.I. e WD Connect
              </h3>
              <p className="text-gray-300">
                Boletos e Pix acompanhados em painel, dashboards de gestão e automação de WhatsApp integrada ao sistema.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-xl border border-[#1f2937] hover:border-blue-500/70 hover:shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all">
              <h3 className="text-xl font-bold text-white mb-4">
                Salão Sync, da RDS
              </h3>
              <p className="text-gray-300">
                Aplicativo para salões de beleza: agenda, clientes, caixa, comissões e lembretes automáticos. Comece grátis em go.salaosync.cloud.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/produtos"
              className="inline-block border-2 border-blue-500 text-blue-300 px-8 py-3 rounded-full font-semibold hover:bg-blue-950/40 hover:border-blue-300 transition-colors"
            >
              Ver sistemas e módulos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 5: SOBRE RDS ============ */}
      <section className="py-16 md:py-20 bg-[#0f172a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            RDS SISTEMAS: automação comercial do Rio de Janeiro para todo o
            Brasil
          </h2>

          <div className="max-w-3xl mb-10">
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              A RDS SISTEMAS é uma empresa de automação comercial e
              desenvolvimento de software com sede no Rio de Janeiro/RJ e
              atendimento em todo o Brasil. Atendemos supermercados, materiais
              de construção, farmácias, lojas de roupa, autopeças, autocenters,
              oficinas mecânicas e diversos outros tipos de comércio, oferecendo
              soluções completas em sistemas, equipamentos e suporte.
            </p>

            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              Unimos conhecimento técnico, experiência em legislação fiscal e
              foco no resultado do cliente para construir parcerias de longo
              prazo.
            </p>

            <Link
              href="/empresa"
              className="inline-block bg-[#111827] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1f2937] transition-colors"
            >
              Conheça nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 6: POR QUE ESCOLHER ============ */}
      <section className="py-16 md:py-20 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12">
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
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 text-white font-bold flex-shrink-0 text-sm">
                    ✓
                  </div>
                  <span className="text-lg text-gray-300 pt-0.5">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 7: CTA FINAL ============ */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto para levar a automação do seu comércio a outro nível?
          </h2>

          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Entre em contato com a RDS SISTEMAS e receba uma avaliação das
            necessidades do seu negócio, com uma proposta personalizada para o
            seu segmento.
          </p>

          <Link
            href="/contato"
            className="inline-block bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            Falar com a RDS SISTEMAS
          </Link>
        </div>
      </section>
    </main>
  );
}
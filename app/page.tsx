import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'RDS SISTEMAS - Automação Comercial e Software PDV',
  description: 'Soluções completas em automação comercial, PDV, NFC-e/NFe/SAT e equipamentos para supermercados, farmácias, materiais de construção e muito mais. Atendimento em todo o Brasil.',
  keywords: 'automação comercial, PDV, NFC-e, NFe, SAT, software, equipamentos, RDS Sistemas',
};

export default function Home() {
  return (
    <main className="w-full">
      {/* ============ SEÇÃO 1: HERO ============ */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Automação comercial e software para o comércio em todo o Brasil
            </h1>

            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              A RDS SISTEMAS, do Rio de Janeiro para todo o Brasil, oferece soluções completas em automação comercial, PDV, emissão de NFC-e/NFe/SAT, além da venda de equipamentos e desenvolvimento de sistemas sob medida para o seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/contato"
                className="inline-block bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-center"
              >
                Falar com um especialista
              </Link>
              <Link
                href="/servicos"
                className="inline-block border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors text-center"
              >
                Conhecer nossos serviços
              </Link>
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-400 font-semibold">
              Supermercados, materiais de construção, farmácias, lojas de roupa, autopeças, autocenters e oficinas mecânicas: temos soluções pensadas para o dia a dia do seu comércio.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 2: SOLUÇÕES EM AUTOMAÇÃO ============ */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Soluções completas em automação comercial
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl">
              A RDS SISTEMAS integra sistemas, equipamentos e processos para que o seu comércio trabalhe com mais agilidade, segurança fiscal e controle de gestão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-50 dark:bg-gray-900 p-8 rounded-lg border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Frente de Caixa (PDV) para o seu segmento
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                PDV ágil e intuitivo, com emissão de cupons fiscais, integração com leitores de código de barras, balanças, gavetas de dinheiro e demais equipamentos de automação.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 dark:bg-gray-900 p-8 rounded-lg border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Emissão Fiscal: NFC-e, NFe e SAT
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Implementamos e mantemos toda a infraestrutura fiscal do seu negócio, incluindo NFC-e, NFe, SAT e integração com TEF, sempre em conformidade com a legislação.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 dark:bg-gray-900 p-8 rounded-lg border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Gestão de Estoque, Vendas e Financeiro
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Soluções para controle de estoque, cadastro de produtos, vendas, contas a pagar/receber e relatórios gerenciais para apoiar a tomada de decisão.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 dark:bg-gray-900 p-8 rounded-lg border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Automação para diferentes tipos de comércio
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Supermercados, farmácias, materiais de construção, lojas de roupa, autopeças, autocenters e oficinas mecânicas: adaptamos o sistema à realidade do seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 3: EQUIPAMENTOS ============ */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Equipamentos de automação e informática para o seu PDV
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl">
              Além do software, a RDS SISTEMAS oferece a venda de equipamentos de automação comercial e informática, garantindo compatibilidade e desempenho no ponto de venda.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 rounded-lg p-8 md:p-12 border border-gray-200 dark:border-gray-800 mb-10">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Categorias
            </h3>
            <ul className="space-y-3">
              {[
                'Impressoras fiscais e não-fiscais',
                'Leitores de código de barras',
                'Gavetas de dinheiro',
                'Computadores, monitores e terminais de atendimento',
                'Equipamentos de rede e periféricos em geral',
              ].map((item, index) => (
                <li key={index} className="flex items-start text-gray-700 dark:text-gray-300">
                  <span className="inline-block w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <Link
              href="/produtos"
              className="inline-block bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
            >
              Ver nossos equipamentos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 4: APLICATIVOS WEB ============ */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Aplicativos web e sistemas sob medida
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl">
              Desenvolvemos aplicativos web e sistemas personalizados para o seu negócio, integrando o PDV com gestão, relatórios, portais e outras ferramentas em nuvem. No futuro, você encontrará aqui nossa loja de aplicativos para contratação e download.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-lg border border-blue-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Aplicativos web para gestão
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Sistemas em nuvem para acompanhar vendas, estoque, financeiro e indicadores em tempo real.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-lg border border-blue-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Integração com sistemas existentes
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Integrações entre seu PDV, ERP, e-commerce e outros sistemas de terceiros.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-lg border border-blue-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Desenvolvimento sob medida
              </h3>
              <p className="text-gray-700 dark:text-gray-400">
                Projetos personalizados para necessidades específicas do seu segmento ou operação.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/servicos"
              className="inline-block border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
            >
              Ver soluções em software
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 5: SOBRE RDS ============ */}
      <section className="py-20 md:py-28 bg-slate-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            RDS SISTEMAS: automação comercial do Rio de Janeiro para todo o Brasil
          </h2>

          <div className="max-w-3xl mb-10">
            <p className="text-lg text-gray-700 dark:text-gray-400 mb-6 leading-relaxed">
              A RDS SISTEMAS é uma empresa de automação comercial e desenvolvimento de software com sede no Rio de Janeiro/RJ e atendimento em todo o Brasil. Atendemos supermercados, materiais de construção, farmácias, lojas de roupa, autopeças, autocenters, oficinas mecânicas e diversos outros tipos de comércio, oferecendo soluções completas em sistemas, equipamentos e suporte.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-400 mb-10 leading-relaxed">
              Unimos conhecimento técnico, experiência em legislação fiscal e foco no resultado do cliente para construir parcerias de longo prazo.
            </p>

            <Link
              href="/empresa"
              className="inline-block bg-slate-800 dark:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-900 dark:hover:bg-gray-600 transition-colors"
            >
              Conheça nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 6: POR QUE ESCOLHER ============ */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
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
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white font-bold flex-shrink-0 text-sm">
                    ✓
                  </div>
                  <span className="text-lg text-gray-700 dark:text-gray-300 pt-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ SEÇÃO 7: CTA FINAL ============ */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto para levar a automação do seu comércio a outro nível?
          </h2>

          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Entre em contato com a RDS SISTEMAS e receba uma avaliação das necessidades do seu negócio, com uma proposta personalizada para o seu segmento.
          </p>

          <Link
            href="/contato"
            className="inline-block bg-white text-blue-600 dark:bg-gray-100 dark:text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 dark:hover:bg-gray-200 transition-colors"
          >
            Falar com a RDS SISTEMAS
          </Link>
        </div>
      </section>
    </main>
  );
}

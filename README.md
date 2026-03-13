# RDS Sistemas – Site Institucional

Site institucional da **RDS Sistemas**, empresa especializada em automação comercial e soluções em software para o comércio e diversos segmentos em todo o Brasil.

Este repositório contém o código-fonte do site, desenvolvido em **Next.js** e publicado em produção na **Vercel**, utilizando o domínio:

- https://rdssistemas.com  
- https://www.rdssistemas.com  

---

## 📌 Visão Geral

- **Tipo de projeto:** Site institucional
- **Objetivo principal:**
  - Apresentar a empresa RDS Sistemas
  - Divulgar serviços e produtos (sistemas/softwares)
  - Facilitar contato comercial (formulário e WhatsApp)
  - Oferecer área de suporte/downloads para clientes

- **Público-alvo:**
  - Pequenas e médias empresas
  - Comércio em geral
  - Clínicas, oficinas, e outros negócios que precisam de sistemas de gestão e automação.

---

## 🧱 Stack Tecnológica

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Linguagem:** TypeScript
- **Front-end:** React + Next.js
- **Hospedagem:** [Vercel](https://vercel.com/)
- **Controle de versão:** Git (GitHub)
- **DNS / Domínio:** Squarespace (gestão de DNS) + Vercel (hosting)

---

## 🌐 Domínios e Ambientes

### Produção

- **Domínio principal:**  
  - `https://rdssistemas.com`
- **Alias:**  
  - `https://www.rdssistemas.com`
- **Domínio da Vercel:**  
  - `https://rds-sistemas-site.vercel.app`

Todos estes domínios estão configurados na Vercel como **Produção**.

### Configuração na Vercel

No projeto `rds-sistemas-site`, em **Settings → Domains**, estão cadastrados:

- `rdssistemas.com` → Produção
- `www.rdssistemas.com` → Produção
- `rds-sistemas-site.vercel.app` → Produção

---

## 🗺️ Arquitetura de Informação (Sitemap)

Navegação principal:

1. `/` – **Início**
2. `/empresa` – **Empresa**
3. `/servicos` – **Serviços**
4. `/produtos` – **Produtos**
5. `/downloads` – **Downloads**
6. `/contato` – **Contato**

Todas as rotas são implementadas usando o **App Router** do Next.js, dentro da pasta `app/`.

### Objetivo de cada página

#### `/` – Início

- Apresentação da RDS Sistemas.
- Destaque dos principais benefícios e diferenciais.
- Chamadas para:
  - Conhecer serviços e produtos
  - Entrar em contato (WhatsApp / formulário)

#### `/empresa` – Empresa

- História/resumo da empresa.
- Posicionamento: automação comercial e software para o comércio em todo o Brasil.
- Diferenciais (experiência, suporte, representação de sistemas consolidados).

#### `/servicos` – Serviços

- Lista dos serviços oferecidos, por exemplo:
  - Implantação de sistemas
  - Treinamento
  - Suporte técnico
  - Consultoria em automação comercial
- Foco em benefícios práticos para o cliente.

#### `/produtos` – Produtos

- Catálogo de sistemas e softwares representados/fornecidos pela RDS, por exemplo:
  - Sistemas para clínicas (SoftClínica)
  - Sistemas para oficinas (Conecta, etc.)
  - Automação comercial (DigiSat, etc.)
- Para cada produto:
  - Nome
  - Descrição curta
  - Segmento de atuação
- CTAs para contato / demonstração.

#### `/downloads` – Downloads

- Área de suporte com:
  - Instaladores
  - Drivers
  - Manuais
  - Ferramentas relacionadas aos sistemas comercializados
- Organização por categoria / produto (pode ser expandida com o tempo).

#### `/contato` – Contato

- Formulário de contato:
  - Nome
  - E-mail
  - Telefone
  - Mensagem
- Dados de contato:
  - WhatsApp principal
  - E-mail de atendimento
  - Endereço e horário de atendimento (se aplicável)
- Link/botão para abrir conversa no WhatsApp.

---

## 🗂️ Estrutura do Projeto

Estrutura básica (padrão Next.js App Router):

```bash
rds-sistemas-site/
├─ app/
│  ├─ page.tsx            # Home (/)
│  ├─ empresa/
│  │  └─ page.tsx         # /empresa
│  ├─ servicos/
│  │  └─ page.tsx         # /servicos
│  ├─ produtos/
│  │  └─ page.tsx         # /produtos
│  ├─ downloads/
│  │  └─ page.tsx         # /downloads
│  ├─ contato/
│  │  └─ page.tsx         # /contato
│  └─ layout.tsx          # Layout raiz (menu, footer, etc.)
├─ public/
│  ├─ logo-rds.png        # Logotipo da RDS Sistemas
│  └─ ...                 # Demais imagens/arquivos estáticos
├─ package.json
├─ tsconfig.json
├─ next.config.mjs ou next.config.js
└─ README.md              # Este arquivo
```

> Observação: os nomes exatos dos arquivos podem variar, mas a estrutura lógica segue o App Router do Next.js, com uma pasta por rota.

---

## 💻 Como Rodar o Projeto Localmente

### Pré-requisitos

- Node.js instalado (versão LTS recomendada)
- npm ou yarn
- Git

### Passos

1. **Clonar o repositório**

```bash
git clone https://github.com/rdsinformatica/rds-sistemas-site.git
cd rds-sistemas-site
```

2. **Instalar dependências**

```bash
npm install
# ou
yarn
```

3. **Rodar o servidor de desenvolvimento**

```bash
npm run dev
# ou
yarn dev
```

4. **Acessar no navegador**

- http://localhost:3000

---

## 🚀 Deploy e Atualizações (Fluxo de Trabalho)

O deploy é feito automaticamente pela **Vercel** a partir da branch `main`.

### Fluxo padrão para atualizar o site

1. Fazer alterações localmente no código.
2. Testar localmente com `npm run dev`.
3. Commitar as alterações:

```bash
git add .
git commit -m "Descrição das alterações"
git push origin main
```

4. A Vercel detecta o push na branch `main`, executa:
   - instalação de dependências
   - `next build`
   - e gera um novo deploy de produção.

5. O site é atualizado automaticamente em:
   - https://rdssistemas.com
   - https://www.rdssistemas.com
   - https://rds-sistemas-site.vercel.app

---

## 🌍 DNS e Domínio (Squarespace + Vercel)

O domínio `rdssistemas.com` é gerenciado pela **Squarespace**, mas aponta para o hosting da **Vercel**.

### Registros DNS importantes

No painel de DNS do domínio `rdssistemas.com` (Squarespace) foram configurados:

1. **Domínio raiz (`rdssistemas.com`)**

- Tipo: `A`  
- Host / Name: `@`  
- Valor / IP: `216.198.79.1`  
- Finalidade: apontar o domínio principal para a Vercel.

2. **Subdomínio `www` (`www.rdssistemas.com`)**

- Tipo: `CNAME`  
- Host / Name: `www`  
- Valor / Target: `8a0a401a6f3e7727.vercel-dns-017.com`  
- Finalidade: apontar `www.rdssistemas.com` para a infraestrutura da Vercel.

3. **Outros registros mantidos (não relacionados ao site)**

- Registros TXT e MX para e-mail (Google Workspace), por exemplo:
  - `google._domainkey` (TXT – DKIM)
  - `@` (TXT – SPF)
  - `@` (MX – servidor de e-mail)
- CNAME `_domainconnect` → `_domainconnect.domains.squarespace.com`

Esses registros não devem ser removidos se o e-mail do domínio estiver em uso.

---

## ✍️ Diretrizes de Conteúdo e SEO

- Texto focado em **benefícios para o cliente**, não só detalhes técnicos.
- Uso de headings semânticos (`<h1>`, `<h2>`, `<h3>`) por seção.
- Palavras-chave principais por página, por exemplo:
  - Home:
    - automação comercial, software de gestão, sistemas para comércio, RDS Sistemas
  - Serviços:
    - implantação de sistemas, suporte técnico, automação comercial
  - Produtos:
    - sistema para clínicas, sistema para oficinas, ERP para comércio, DigiSat, SoftClínica, Conecta, etc.
  - Downloads:
    - downloads, instaladores, drivers, suporte
  - Contato:
    - contato RDS Sistemas, suporte, WhatsApp

- CTAs claros:
  - “Fale com um especialista”
  - “Solicite uma demonstração”
  - “Entre em contato pelo WhatsApp”

---

## 🔧 Como Criar Novas Páginas

Seguir o padrão do App Router:

1. Criar uma nova pasta em `app` com o nome da rota:
   - Ex.: `app/nome-da-pagina/page.tsx`
2. Implementar o componente da página.
3. Se necessário, adicionar link no menu de navegação (layout raiz ou componente de header).
4. Commitar e dar push na `main` → Vercel faz deploy.

Exemplo mínima de nova página:

```tsx
// app/exemplo/page.tsx
export default function ExemploPage() {
  return (
    <main>
      <h1>Página de Exemplo</h1>
      <p>Conteúdo da nova página.</p>
    </main>
  );
}
```

Acessível em: `/exemplo`

---

## 📎 Observações Importantes

- Não alterar os registros DNS principais sem saber o impacto:
  - `@` (A → 216.198.79.1)
  - `www` (CNAME → 8a0a401a6f3e7727.vercel-dns-017.com)
- Não remover os registros de e-mail se houver e-mail corporativo configurado.
- Qualquer mudança de layout/conteúdo deve ser testada localmente antes do push.

---

## 👤 Contato (lado técnico)

Este README foi estruturado para facilitar o trabalho de:

- outros desenvolvedores,
- analistas,
- ou inteligências artificiais (como MAIA ou similares)

que precisem dar continuidade ao projeto, seja:

- evoluindo o layout,
- ajustando conteúdo,
- criando novas páginas,
- ou migrando o projeto para outra infraestrutura.

Qualquer alteração de infraestrutura (mudança de domínio, DNS, ou migração de hosting) deve respeitar:

- a arquitetura atual (Next.js),
- a dependência do deploy automatizado via Vercel,
- e os registros DNS configurados na Squarespace.
# Sua Empresa - Website Moderno

Um projeto Next.js 14 moderno, responsivo e pronto para produção com TypeScript, Tailwind CSS e estrutura completa.

## 🎯 Características

- ✨ **Next.js 14** com App Router
- 🎨 **TypeScript** para segurança de tipos
- 🌈 **Tailwind CSS** para estilização responsiva
- 📱 **Mobile-first** design
- 🔍 **SEO otimizado** com Open Graph e meta tags
- 🌙 **Dark mode** suportado nativamente
- ⚡ **Turbopack** para builds rápidos
- 📦 **Componentes reutilizáveis** (Header, Footer)
- 🚀 **Pronto para Vercel** deployment

## 📂 Estrutura do Projeto

```
app/
├── components/          # Componentes reutilizáveis
│   ├── Header.tsx      # Navegação principal
│   └── Footer.tsx      # Rodapé com links
├── layout.tsx          # Layout raiz com SEO
├── page.tsx            # Página inicial (/)
├── globals.css         # Estilos globais
├── empresa/            # Rota: /empresa
│   └── page.tsx
├── servicos/           # Rota: /servicos
│   └── page.tsx
├── produtos/           # Rota: /produtos
│   └── page.tsx
├── downloads/          # Rota: /downloads
│   └── page.tsx
└── contato/            # Rota: /contato
    └── page.tsx
```

## 🚀 Começando

### Pré-requisitos
- Node.js 18.17 ou superior
- npm ou yarn

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver seu site.

### Build para Produção

```bash
npm run build
npm run start
```

## 📄 Páginas Disponíveis

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial com hero section e destaques |
| `/empresa` | Informações sobre a empresa, missão e valores |
| `/servicos` | Catálogo de serviços profissionais |
| `/produtos` | Linha de produtos com planos |
| `/downloads` | Recursos, documentações e tutoriais |
| `/contato` | Formulário de contato e informações |

## 🎨 Personalização

### Atualizar Informações da Empresa

1. **Layout Principal** (`app/layout.tsx`):
   - Atualize `title`, `description` nas meta tags
   - Modifique `openGraph` para suas imagens de compartilhamento

2. **Header e Footer** (`app/components/`):
   - Substitua "Logo" pelo nome da sua empresa
   - Atualize links de redes sociais
   - Modifique cores e branding

3. **Cores e Tema**:
   - Edite `app/globals.css` para cores customizadas
   - Use as classes Tailwind para padding, margins e fontes

### Adicionar Novas Páginas

1. Crie um novo diretório em `app/`:
   ```bash
   mkdir app/novapagina
   ```

2. Crie `page.tsx` dentro:
   ```tsx
   import { Metadata } from 'next';

   export const metadata: Metadata = {
     title: 'Nova Página - Sua Empresa',
     description: 'Descrição da página',
   };

   export default function NovaPage() {
     return (
       <div className="min-h-[calc(100vh-400px)]">
         {/* Seu conteúdo aqui */}
       </div>
     );
   }
   ```

3. Adicione o link no `Header.tsx`

## 🔍 SEO e Meta Tags

O projeto inclui:
- Meta tags de descrição
- Open Graph (OG) para redes sociais
- Twitter Card
- Canonical URLs
- Suporte a múltiplos idiomas (pt-BR)

## 🌙 Dark Mode

O design suporta dark mode automaticamente. Classes Tailwind para dark mode:
```tsx
<div className="text-black dark:text-white">
  Texto que muda com o tema
</div>
```

## 🚀 Deploy na Vercel

### Opção 1: Via GitHub
1. Faça push do código para GitHub
2. Conecte o repositório na [Vercel Dashboard](https://vercel.com)
3. Vercel detectará automaticamente que é um Next.js project

### Opção 2: Deploy Manual
```bash
npm i -g vercel
vercel
```

## 📦 Dependências Principais

- **next@16.1.6**: Framework React
- **react@19.x**: Biblioteca UI
- **typescript**: Segurança de tipos
- **tailwindcss**: Utilidades de CSS
- **eslint**: Linting de código

## 🛠️ Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run start    # Inicia servidor de produção
npm run lint     # Verifica código com ESLint
```

## 📱 Responsividade

O projeto usa Tailwind CSS com breakpoints responsive.

## 💡 Dicas Úteis

1. **Next Image**: Use `<Image>` em vez de `<img>` para otimização
2. **Next Link**: Use `<Link>` para navegação interna
3. **Imports com alias**: Use `@/` em vez de caminhos relativos

## 📚 Recursos Úteis

- [Documentação Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vercel Deployment](https://vercel.com/docs)

---

**Pronto para ir ao ar? Deploy na Vercel em 3 cliques!** 🚀

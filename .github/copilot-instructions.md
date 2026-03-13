# Instruções do Copilot para Sua Empresa Website

Este é um projeto Next.js 14 com TypeScript, Tailwind CSS e estrutura completa para uso corporativo.

## Visão Geral do Projeto

- **Framework**: Next.js 14 com App Router
- **Linguagem**: TypeScript
- **Estilos**: Tailwind CSS com suporte a Dark Mode
- **Deploy**: Pronto para Vercel
- **Estrutura**: Componentes reutilizáveis, layout responsivo, SEO otimizado

## Estrutura Padrão de Páginas

Cada página deve seguir este padrão:

```tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Título da Página - Sua Empresa',
  description: 'Descrição breve da página',
};

export default function PageName() {
  return (
    <div className="min-h-[calc(100vh-400px)]">
      {/* Seções com className padrão */}
    </div>
  );
}
```

## Classes CSS Padrão

- Hero Section: `bg-gradient-to-r from-[cor] to-[cor] text-white py-16`
- Container: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`
- Card: `bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8`
- Botão: `bg-[cor] text-white px-4 py-2 rounded-lg hover:bg-[cor-escura]`

## Componentes Disponíveis

### Header (app/components/Header.tsx)
- Logo/Branding
- Menu de navegação
- Responsivo com menu mobile

### Footer (app/components/Footer.tsx)
- Links de navegação
- Informações de contato
- Redes sociais
- Copyright

## Diretrizes de Desenvolvimento

1. **Nomeação**: Use nomes descritivos em português ou inglês (padrão do projeto)
2. **Componentes**: Mantenha componentes pequenos e reutilizáveis
3. **Estilos**: Use Tailwind CSS, evite CSS personalizado quando possível
4. **Tipagem**: Sempre use tipos TypeScript corretos
5. **SEO**: Adicione metadata em cada página

## Rota para Deployment

1. Fazer push para GitHub
2. Conectar à Vercel
3. Ajustar variáveis de ambiente se necessário
4. Deploy automático em push para main

## Comandos Úteis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Rodar produção localmente
npm run lint     # Verificar código
```

## Próximos Passos Típicos

1. Atualizar informações da empresa em `layout.tsx`
2. Customizar cores no `globals.css`
3. Adicionar imagens em `public/`
4. Criar formulários funcionais (backend necessário)
5. Integrar banco de dados se necessário
6. Setup de domínio customizado na Vercel

## Contato e Suporte

Consulte README.md para mais informações e recursos úteis.

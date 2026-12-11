# Crocá

Loja online da Crocá, com catálogo de produtos, montagem de kits, carrinho e checkout com Pix ou cartão.

## Desenvolvimento

Instale o Bun, baixe as dependências e inicie o ambiente local:

```sh
bun install
bun run dev
```

## Testes

```sh
bunx vitest run
```

## Estrutura

- `src/routes`: páginas da loja, checkout e endpoints do servidor.
- `src/components`: componentes de interface.
- `src/lib`: catálogo, regras do carrinho e integrações.
- `src/site`: páginas institucionais e página inicial.
- `public/croca`: estilos, imagens e módulos da experiência de compra.
- `public/cart`: regras e interface do carrinho.

## Tecnologias

- TanStack Start
- TypeScript
- React
- Tailwind CSS

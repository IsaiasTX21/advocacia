# Site de advocacia (Next.js)

Next.js 15 (App Router) + React 19. Sem bibliotecas extras.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Personalizar

- `lib/site.js`: nome, contatos, WhatsApp, números, áreas e etapas.
- `public/hero.jpg`: foto do topo (troque pela foto real do cliente).
- `app/globals.css`: cores nas variáveis `:root` (inclui modo escuro).
- `components/ContactForm.js`: conecte o envio real (API route, Resend, Formspree).

## Publicar

Suba o repositório na Vercel (recomendado) ou use `npm run build && npm start` em qualquer servidor Node.

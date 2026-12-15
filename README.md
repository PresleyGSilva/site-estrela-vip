# Estrela VIP Celulares — página de apresentação

Página única, rápida e responsiva da assistência técnica em Bom Jesus da Lapa – BA.

## Arquivos

- `index.html` — a página completa (HTML + CSS inline, sem dependências)
- `video-loja.mp4` — vídeo da loja (do Google Drive, roda sozinho na página)
- `video-loja-reel.mp4` — backup do reel do Instagram
- `server.py` — servidor local com suporte a vídeo no iPhone

## Como ver local

O servidor já está rodando nesta máquina. Abra no navegador:

**http://127.0.0.1:8901/**

Se precisar ligar de novo:

```bash
cd ~/site-estrela-vip && python3 server.py
```

## Como publicar

Qualquer hospedagem de site estático serve. Opções gratuitas:

1. **Netlify** — arraste a pasta `site-estrela-vip` para app.netlify.com/drop
2. **Vercel** — `npx vercel` dentro da pasta, ou importe pelo painel
3. **GitHub Pages** — suba o `index.html` para um repositório e ative Pages
4. **Hostinger/qualquer hospedagem** — envie o `index.html` para a `public_html`

Depois de publicar com domínio próprio, vale adicionar no `index.html`:
`og:url`, `og:image` (foto da loja) e o `canonical` com o endereço final.

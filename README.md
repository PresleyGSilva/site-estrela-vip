# Estrela VIP Celulares — site em React

Site da assistência técnica em Bom Jesus da Lapa – BA, feito em **React + Vite**.

## Pastas e arquivos

- `src/` — código React (`App.jsx`, `components/LojaVideo.jsx`,
  `components/Depoimentos.jsx`, `data.js`, `index.css`)
- `public/` — arquivos servidos na raiz:
  - `logo-estrela-vip.png` — logo oficial **sem fundo** (do Google Drive)
  - `logo-star.png` — estrela dourada recortada (header + favicon)
  - `video-loja.mp4` — vídeo da loja (toca do início, com som; termina com
    cartão da logo + Instagram)
  - `video-loja-reel.mp4` — backup do reel do Instagram
- `index-antigo.html` — página antiga guardada como backup
- `server.py` — servidor local: vídeo no iPhone (Range) + API de depoimentos
- `depoimentos.json` — depoimentos salvos pela API

## Como ver local

```bash
cd ~/site-estrela-vip
npm install   # só na primeira vez
npm run build # gera a pasta dist/
python3 server.py
```

Abra no navegador: **http://127.0.0.1:8901/**

Desenvolvimento com recarregamento automático: `npm run dev` (porta 5173).

## Comportamentos

- **Vídeo**: tenta começar do início **com som** em toda visita. Chrome/Safari
  podem bloquear som antes do primeiro toque — nesse caso aparece o botão
  "Toque para ouvir com som" e o som ativa sozinho no primeiro toque.
- **Sem zoom**: viewport travado + bloqueio de gesto de pinça; rolagem livre.
- **Responsivo**: layout mobile-first com quebras em 760px e 1020px.
- **Depoimentos**: cliente escreve nome, nota e mensagem; carrossel com
  troca automática, setas e arrasto no dedo. Salvo no servidor via
  `POST /api/depoimentos` (vale para todos os visitantes); em hospedagem
  estática sem API, salva no aparelho do visitante.

## Como publicar

Publique o conteúdo da pasta `dist/` (após `npm run build`) em qualquer
hospedagem estática: Netlify, Vercel, GitHub Pages ou `public_html`.

## SEO

- `public/robots.txt` — libera o site para o Google.
- `public/sitemap.xml` — mapa com a página inicial para o Search Console.
- ⚠️ Depois de publicar, troque `https://www.estrelavipcelulares.com.br`
  pelo domínio real nesses dois arquivos e rode `npm run build` de novo.

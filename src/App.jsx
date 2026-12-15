import { useEffect } from "react";
import LojaVideo from "./components/LojaVideo.jsx";
import Depoimentos from "./components/Depoimentos.jsx";
import {
  DIFERENCIAIS,
  INSTAGRAM,
  MAPS,
  SERVICOS,
  WA_ORCAMENTO,
  waLink,
} from "./data.js";

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IgIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function App() {
  // Site travado sem zoom (pinch/duplo-toque), mas com rolagem livre.
  useEffect(() => {
    const travaGesto = (e) => e.preventDefault();
    const travaWheel = (e) => {
      if (e.ctrlKey) e.preventDefault();
    };
    document.addEventListener("gesturestart", travaGesto);
    document.addEventListener("wheel", travaWheel, { passive: false });
    return () => {
      document.removeEventListener("gesturestart", travaGesto);
      document.removeEventListener("wheel", travaWheel);
    };
  }, []);

  const ano = new Date().getFullYear();

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="container header-in">
          <a className="brand" href="#inicio" aria-label="Estrela VIP Celulares - início">
            <img
              className="brand-logo"
              src="/logo-star.png"
              alt="Estrela dourada Estrela VIP"
              width="690"
              height="572"
            />
            <span className="brand-name">
              ESTRELA VIP<small>CELULARES</small>
            </span>
          </a>
          <nav className="nav" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#video">Vídeo</a>
            <a href="#onde-estamos">Onde estamos</a>
          </nav>
          <a
            className="btn btn-yellow btn-sm"
            href={WA_ORCAMENTO}
            target="_blank"
            rel="noopener"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-top">
              <p className="overline">
                <span className="st">★</span>Assistência técnica — Bom Jesus da Lapa/BA
              </p>
              <h1>
                Celular quebrou? <span className="yl">A gente resolve.</span>
              </h1>
            </div>
            <aside id="video" className="hero-media" aria-label="Vídeo de apresentação da loja">
              <LojaVideo />
            </aside>
            <div className="hero-bottom">
              <p className="lead">
                Troca de tela, bateria, conector de carga e reparo em placa para{" "}
                <strong>Android e iPhone</strong>. E celulares novos com{" "}
                <strong>boleto em até 24x</strong>. Chama no WhatsApp e peça seu
                orçamento.
              </p>
              <div className="cta-row">
                <a
                  className="btn btn-yellow"
                  href={WA_ORCAMENTO}
                  target="_blank"
                  rel="noopener"
                >
                  Pedir orçamento <span className="arw">→</span>
                </a>
                <a
                  className="btn btn-ghost"
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener"
                >
                  Instagram
                </a>
              </div>
              <p className="addr-line">
                <PinIcon />
                Av. Manoel Novais, 17 — Centro
              </p>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>
              Troca de tela ★ Bateria ★ Conector de carga ★ Reparo em placa ★
              Android e iPhone ★ Boleto em até 24x ★&nbsp;
            </span>
            <span>
              Troca de tela ★ Bateria ★ Conector de carga ★ Reparo em placa ★
              Android e iPhone ★ Boleto em até 24x ★&nbsp;
            </span>
          </div>
        </div>

        <section className="block" id="servicos">
          <div className="container">
            <div className="sec-head">
              <h2>
                O que a gente <span className="yl">conserta</span>
              </h2>
              <p className="sec-count">/ 07</p>
            </div>
            <p className="sec-sub">
              Precisa de <strong>troca de tela em Bom Jesus da Lapa</strong> ou
              conserto de celular com diagnóstico especializado? Toque no serviço
              e chame direto no WhatsApp.
            </p>
            <div className="svc-list">
              {SERVICOS.map((s) => (
                <a
                  key={s.n}
                  className="svc"
                  href={waLink(`Olá! ${s.msg.replace(/^Olá! /, "")}`)}
                  target="_blank"
                  rel="noopener"
                >
                  <span className="i">/{s.n}</span>
                  <span>
                    <h3>{s.titulo}</h3>
                    <p>{s.desc}</p>
                  </span>
                  <span className="go">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className="hazard" aria-hidden="true"></div>

        <section className="band block" id="diferenciais">
          <div className="container">
            <h2>Por que a Estrela VIP</h2>
            <p className="sec-sub">
              Assistência técnica de celular em Bom Jesus da Lapa com atendimento
              direto e orçamento transparente pelo WhatsApp.
            </p>
            <div className="diff-grid">
              {DIFERENCIAIS.map((d) => (
                <div key={d.n} className="diff">
                  <span className="dn">{d.n}</span>
                  <div>
                    <b>{d.titulo}</b>
                    <span>{d.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="block" id="depoimentos">
          <div className="container">
            <div className="sec-head">
              <h2>
                Quem passou <span className="yl">por aqui</span>
              </h2>
            </div>
            <p className="sec-sub">
              Depoimentos de clientes da Estrela VIP. Fez um serviço com a
              gente? Conte sua experiência abaixo.
            </p>
            <Depoimentos />
          </div>
        </section>

        <div className="hazard" aria-hidden="true"></div>

        <section className="block" id="onde-estamos">
          <div className="container visit-grid">
            <div>
              <h2>
                Passe <span className="yl">na loja</span>
              </h2>
              <p className="addr-big">
                Avenida Manoel Novais, nº 17 — Centro
                <br />
                <span className="city">Bom Jesus da Lapa — BA</span>
              </p>
              <div className="cta-row">
                <a
                  className="btn btn-yellow"
                  href={MAPS}
                  target="_blank"
                  rel="noopener"
                >
                  Abrir no mapa <span className="arw">→</span>
                </a>
              </div>
              <div className="contact-lines">
                <a href={WA_ORCAMENTO} target="_blank" rel="noopener">
                  <WaIcon />
                  (77) 99801-9815
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener">
                  <IgIcon />
                  @estrelavipoficial
                </a>
              </div>
            </div>
            <figure className="logo-card">
              <img
                src="/logo-estrela-vip.png"
                alt="Logotipo Estrela VIP Celulares — Assistência Técnica Especializada"
                width="900"
                height="855"
                loading="lazy"
              />
              <figcaption>Assistência técnica especializada</figcaption>
            </figure>
          </div>
        </section>

        <div className="hazard" aria-hidden="true"></div>

        <section className="cta-final">
          <div className="container">
            <h2>
              Bora deixar seu celular <span className="yl">novo de novo?</span>
            </h2>
            <p>
              Chama no WhatsApp agora e peça seu orçamento. Atendimento direto
              com a equipe da Estrela VIP.
            </p>
            <a
              className="btn btn-yellow"
              href={WA_ORCAMENTO}
              target="_blank"
              rel="noopener"
            >
              Chamar no WhatsApp <span className="arw">→</span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="foot-grid">
            <div>
              <h4>Estrela VIP Celulares</h4>
              <p>
                Assistência técnica de celular em Bom Jesus da Lapa – BA.
                Celulares novos com boleto em até 24x.
              </p>
            </div>
            <div>
              <h4>Fale com a loja</h4>
              <p>
                <a href={WA_ORCAMENTO} target="_blank" rel="noopener">
                  WhatsApp (77) 99801-9815
                </a>
                <br />
                <a href={INSTAGRAM} target="_blank" rel="noopener">
                  @estrelavipoficial no Instagram
                </a>
              </p>
            </div>
            <div>
              <h4>Endereço</h4>
              <p>
                Av. Manoel Novais, 17 — Centro
                <br />
                Bom Jesus da Lapa — BA
              </p>
            </div>
          </div>
          <div className="copy">
            <span>© {ano} Estrela VIP Celulares.</span>
            <span>Feito para atendimento local em Bom Jesus da Lapa – BA.</span>
          </div>
        </div>
      </footer>

      <a
        className="float-wa"
        href={WA_ORCAMENTO}
        target="_blank"
        rel="noopener"
        aria-label="Pedir orçamento no WhatsApp"
      >
        <WaIcon />
        <span>Orçamento</span>
      </a>
    </>
  );
}

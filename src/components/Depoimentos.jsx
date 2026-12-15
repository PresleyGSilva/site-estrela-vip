import { useCallback, useEffect, useRef, useState } from "react";
import "./Depoimentos.css";

const LS_KEY = "evip-depoimentos-locais";
const TROCA_MS = 6000;

function carregarLocal() {
  try {
    const v = JSON.parse(localStorage.getItem(LS_KEY));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function salvarLocal(lista) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(lista));
  } catch {
    /* armazenamento indisponível: segue sem salvar */
  }
}

function formatarData(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

function Estrelas({ valor }) {
  return (
    <span className="dep-estrelas" aria-label={`${valor} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true" className={i <= valor ? "on" : "off"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function Depoimentos() {
  const [lista, setLista] = useState([]);
  const [indice, setIndice] = useState(0);
  const [modo, setModo] = useState("servidor"); // servidor | local
  const [carregando, setCarregando] = useState(true);
  const [nome, setNome] = useState("");
  const [texto, setTexto] = useState("");
  const [estrelas, setEstrelas] = useState(5);
  const [aviso, setAviso] = useState(null); // {tipo: "ok"|"erro", msg}
  const [enviando, setEnviando] = useState(false);
  const pausa = useRef(false);
  const toqueX = useRef(null);

  // Carrega: tenta o servidor; sem API (hospedagem estática), usa este aparelho.
  useEffect(() => {
    let ativo = true;
    fetch("/api/depoimentos", { headers: { Accept: "application/json" } })
      .then((r) => {
        if (!r.ok) throw new Error("sem api");
        return r.json();
      })
      .then((dados) => {
        if (!ativo) return;
        setLista(Array.isArray(dados) ? dados : []);
        setModo("servidor");
      })
      .catch(() => {
        if (!ativo) return;
        setLista(carregarLocal());
        setModo("local");
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  // Carrossel automático (para com 0-1 itens ou enquanto o dedo/mouse segura).
  useEffect(() => {
    if (lista.length < 2) return;
    const t = setInterval(() => {
      if (!pausa.current) setIndice((i) => (i + 1) % lista.length);
    }, TROCA_MS);
    return () => clearInterval(t);
  }, [lista.length]);

  const irPara = useCallback(
    (i) => setIndice(((i % lista.length) + lista.length) % lista.length),
    [lista.length]
  );

  const aoTocar = (e) => {
    toqueX.current = e.touches[0].clientX;
    pausa.current = true;
  };
  const aoSoltar = (e) => {
    const x0 = toqueX.current;
    pausa.current = false;
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) irPara(indice + (dx < 0 ? 1 : -1));
    toqueX.current = null;
  };

  const enviar = async (e) => {
    e.preventDefault();
    const n = nome.trim();
    const t = texto.trim();
    if (n.length < 2) {
      setAviso({ tipo: "erro", msg: "Escreva seu nome." });
      return;
    }
    if (t.length < 4) {
      setAviso({ tipo: "erro", msg: "Escreva seu depoimento (mínimo 4 letras)." });
      return;
    }
    if (t.length > 500) {
      setAviso({ tipo: "erro", msg: "Depoimento muito longo (máximo 500 letras)." });
      return;
    }
    setEnviando(true);
    setAviso(null);
    const novo = { nome: n, texto: t, estrelas };

    // 1) tenta salvar no servidor (vale para todos os visitantes)
    try {
      const r = await fetch("/api/depoimentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novo),
      });
      if (!r.ok) throw new Error(`http ${r.status}`);
      const salvo = await r.json();
      setLista((l) => [...l, salvo]);
      setIndice(lista.length); // mostra o depoimento novo
      setModo("servidor");
      setNome("");
      setTexto("");
      setEstrelas(5);
      setAviso({ tipo: "ok", msg: "Depoimento publicado. Obrigado!" });
      return;
    } catch {
      /* sem API: salva neste aparelho */
    } finally {
      setEnviando(false);
    }

    // 2) fallback: guarda neste aparelho/navegador
    const local = {
      ...novo,
      id: Date.now(),
      criado_em: new Date().toISOString(),
    };
    const novaLista = [...lista, local];
    setLista(novaLista);
    salvarLocal(novaLista);
    setIndice(novaLista.length - 1);
    setModo("local");
    setNome("");
    setTexto("");
    setEstrelas(5);
    setAviso({ tipo: "ok", msg: "Depoimento salvo neste aparelho." });
  };

  const atual = lista[indice];

  return (
    <div className="dep-grid">
      <div className="dep-carrossel">
        {carregando ? (
          <p className="dep-vazio">Carregando depoimentos…</p>
        ) : lista.length === 0 ? (
          <div className="dep-card dep-vazio-card">
            <Estrelas valor={5} />
            <p>
              Ainda não há depoimentos por aqui.
              <br />
              Seja o primeiro a contar sua experiência! 👇
            </p>
          </div>
        ) : (
          <>
            <div
              className="dep-stage"
              onTouchStart={aoTocar}
              onTouchEnd={aoSoltar}
              onMouseEnter={() => (pausa.current = true)}
              onMouseLeave={() => (pausa.current = false)}
            >
              <figure className="dep-card" key={atual.id ?? indice} aria-live="polite">
                <Estrelas valor={atual.estrelas} />
                <blockquote>“{atual.texto}”</blockquote>
                <figcaption>
                  <strong>{atual.nome}</strong>
                  {atual.criado_em && <span> · {formatarData(atual.criado_em)}</span>}
                </figcaption>
              </figure>
            </div>
            {lista.length > 1 && (
              <div className="dep-nav">
                <button
                  type="button"
                  className="dep-seta"
                  onClick={() => irPara(indice - 1)}
                  aria-label="Depoimento anterior"
                >
                  ←
                </button>
                <div className="dep-dots" role="tablist" aria-label="Escolher depoimento">
                  {lista.map((d, i) => (
                    <button
                      key={d.id ?? i}
                      type="button"
                      role="tab"
                      aria-selected={i === indice}
                      aria-label={`Depoimento ${i + 1}`}
                      className={i === indice ? "dot on" : "dot"}
                      onClick={() => irPara(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="dep-seta"
                  onClick={() => irPara(indice + 1)}
                  aria-label="Próximo depoimento"
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
        {modo === "local" && (
          <p className="dep-modo">💾 Neste aparelho: depoimentos salvos localmente.</p>
        )}
      </div>

      <form className="dep-form" onSubmit={enviar}>
        <h3>Deixe seu depoimento</h3>
        <label>
          Seu nome
          <input
            id="dep-nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            maxLength={60}
            placeholder="Ex.: Maria Silva"
            autoComplete="name"
          />
        </label>
        <fieldset className="dep-nota">
          <legend>Sua nota</legend>
          <div className="dep-nota-btns" role="radiogroup" aria-label="Nota de 1 a 5">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={estrelas === i}
                aria-label={`${i} estrela${i > 1 ? "s" : ""}`}
                className={i <= estrelas ? "nota on" : "nota"}
                onClick={() => setEstrelas(i)}
              >
                ★
              </button>
            ))}
          </div>
        </fieldset>
        <label>
          Seu depoimento
          <textarea
            id="dep-texto"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={500}
            rows={4}
            placeholder="Conte como foi o atendimento…"
          />
        </label>
        {aviso && <p className={aviso.tipo === "ok" ? "dep-ok" : "dep-erro"}>{aviso.msg}</p>}
        <button id="dep-enviar" className="btn btn-yellow" type="submit" disabled={enviando}>
          {enviando ? "Enviando…" : "Publicar depoimento"}
        </button>
      </form>
    </div>
  );
}

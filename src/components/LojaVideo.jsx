import { useCallback, useEffect, useRef, useState } from "react";
import { REEL } from "../data.js";

/**
 * Vídeo da loja: em toda visita/recarregamento tenta começar
 * do início E com som. Se o navegador bloquear o som antes do
 * primeiro toque (regra do Chrome/Safari), mostra prévia muda
 * e ativa o som do início no primeiro toque em qualquer lugar.
 */
export default function LojaVideo() {
  const ref = useRef(null);
  const [comSom, setComSom] = useState(false);
  const [precisaToque, setPrecisaToque] = useState(false);

  const tocarComSomDoInicio = useCallback(async () => {
    const v = ref.current;
    if (!v) return false;
    try {
      try {
        v.currentTime = 0;
      } catch {
        /* metadados ainda não carregaram; o play resolve */
      }
      v.muted = false;
      v.volume = 1;
      await v.play();
      setComSom(true);
      setPrecisaToque(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let cancelado = false;

    tocarComSomDoInicio().then((ok) => {
      if (cancelado || ok) return;
      // Som bloqueado: roda prévia muda até o primeiro toque.
      v.muted = true;
      v.play().catch(() => {});
      setPrecisaToque(true);
    });

    const aoInteragir = () => {
      const el = ref.current;
      if (el && el.muted) void tocarComSomDoInicio();
    };
    window.addEventListener("pointerdown", aoInteragir, { once: true });
    window.addEventListener("keydown", aoInteragir, { once: true });
    return () => {
      cancelado = true;
      window.removeEventListener("pointerdown", aoInteragir);
      window.removeEventListener("keydown", aoInteragir);
    };
  }, [tocarComSomDoInicio]);

  const alternarSom = () => {
    const v = ref.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {});
      setComSom(true);
      setPrecisaToque(false);
    } else {
      v.muted = true;
      setComSom(false);
    }
  };

  return (
    <div className="video-wrap">
      <p className="video-tag">▶ A loja por dentro</p>
      <div className="video-frame">
        <div className="video-stage">
          <video
            ref={ref}
            src="/video-loja.mp4"
            loop
            playsInline
            preload="auto"
            aria-label="Vídeo de apresentação da Estrela VIP Celulares"
          />
          {precisaToque && !comSom && (
            <button
              type="button"
              className="video-tap"
              onClick={tocarComSomDoInicio}
            >
              <span className="video-tap-ico" aria-hidden="true">
                🔊
              </span>
              Toque para ouvir com som
            </button>
          )}
        </div>
        <button
          className="snd-btn"
          type="button"
          onClick={alternarSom}
          aria-pressed={comSom}
        >
          {comSom ? "🔊 Mutar" : "🔇 Ativar som"}
        </button>
        <p className="video-cap">
          <a href={REEL} target="_blank" rel="noopener">
            ver no Instagram
          </a>
        </p>
      </div>
    </div>
  );
}

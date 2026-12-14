import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const GRAUS_POR_PIXEL = 0.35; // quanto a órbita gira por pixel arrastado
const LIMITE_ARRASTO = 6; // acima disso (px) é arrasto, não clique
const FRENTE = 0.85; // depth mínimo para o card contar como "na frente"
const TODOS = "Todos";

// Leva um ângulo qualquer para o intervalo [-180, 180]
const normalizar = (graus) => ((((graus + 180) % 360) + 360) % 360) - 180;

const lerp = (de, ate, t) => de + (ate - de) * t;

// Tamanhos que dependem da largura do palco (mobile x desktop)
const medidas = (largura) => {
  const mobile = largura < 640;
  return {
    cardLargura: mobile ? 210 : 300,
    raioX: mobile ? Math.max(largura * 0.3, 60) : Math.min(largura * 0.34, 380),
    palcoAltura: mobile ? 340 : 400,
  };
};

const prefereMenosMovimento = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Carrossel orbital 3D.
 * @param {object[]} projects  projetos ({ slug, titulo, categoria, imagem, imagemAlt, tecnologias })
 * @param {(projeto: object) => void} onSelectProject  chamado ao clicar no card que já está na frente
 * @param {number} [autoPlaySpeed=12]  velocidade da rotação automática, em graus por segundo
 * @param {boolean} [pausar=false]  pausa de fora (ex.: modal aberto)
 */
const OrbitalCarousel = ({ projects, onSelectProject, autoPlaySpeed = 12, pausar = false }) => {
  const [filtro, setFiltro] = useState(TODOS);
  const [rotacao, setRotacao] = useState(0);
  const [pausadoPeloUsuario, setPausadoPeloUsuario] = useState(() => prefereMenosMovimento());
  const [suavizar, setSuavizar] = useState(false); // transição CSS só ao trocar de filtro
  const [largura, setLargura] = useState(1024);

  const palco = useRef(null);
  const rotacaoRef = useRef(0);
  const alvoRef = useRef(null); // ângulo para onde a órbita está indo (null = livre)
  const sobreRef = useRef(false);
  const foco = useRef(false);
  const arrasto = useRef({ ativo: false, x: 0, distancia: 0, capturado: false });
  const pausaRef = useRef(false);
  const timerSuavizar = useRef(null);

  const categorias = useMemo(
    () => [TODOS, ...new Set(projects.map((p) => p.categoria).filter(Boolean))],
    [projects],
  );
  const itens = useMemo(
    () => (filtro === TODOS ? projects : projects.filter((p) => p.categoria === filtro)),
    [projects, filtro],
  );
  const total = itens.length;
  const passo = total > 0 ? 360 / total : 360;
  const orbita = total > 1; // com 1 item não há o que girar

  // O loop de animação lê a pausa por ref (não recria o loop a cada clique)
  useEffect(() => {
    pausaRef.current = pausadoPeloUsuario || pausar;
  }, [pausadoPeloUsuario, pausar]);

  // Largura do palco → raio e tamanho dos cards
  useEffect(() => {
    const elemento = palco.current;
    if (!elemento) return undefined;
    const atualizar = () => setLargura(elemento.clientWidth);
    atualizar();
    const observador = new ResizeObserver(atualizar);
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  // Ao trocar o filtro, volta ao início e anima o reposicionamento por 0,7s
  const trocarFiltro = (categoria) => {
    if (categoria === filtro) return;
    rotacaoRef.current = 0;
    alvoRef.current = null;
    setRotacao(0);
    setFiltro(categoria);
    setSuavizar(true);
    clearTimeout(timerSuavizar.current);
    timerSuavizar.current = setTimeout(() => setSuavizar(false), 700);
  };

  useEffect(() => () => clearTimeout(timerSuavizar.current), []);

  // Loop de rotação: deltaTime mantém a velocidade igual em qualquer taxa de quadros
  useEffect(() => {
    if (!orbita) return undefined;
    let quadro;
    let anterior = performance.now();

    const passoDoLoop = (agora) => {
      const dt = Math.min((agora - anterior) / 1000, 0.1);
      anterior = agora;
      let atual = rotacaoRef.current;

      if (alvoRef.current !== null) {
        if (prefereMenosMovimento()) {
          atual = alvoRef.current;
          alvoRef.current = null;
        } else {
          const falta = alvoRef.current - atual;
          atual += falta * (1 - Math.exp(-dt * 7)); // chega suave, sem solavanco
          if (Math.abs(alvoRef.current - atual) < 0.05) {
            atual = alvoRef.current;
            alvoRef.current = null;
          }
        }
      } else if (
        !pausaRef.current &&
        !sobreRef.current &&
        !foco.current &&
        !arrasto.current.ativo
      ) {
        atual += autoPlaySpeed * dt;
      }

      if (atual !== rotacaoRef.current) {
        rotacaoRef.current = atual;
        setRotacao(atual);
      }
      quadro = requestAnimationFrame(passoDoLoop);
    };

    quadro = requestAnimationFrame(passoDoLoop);
    return () => cancelAnimationFrame(quadro);
  }, [orbita, autoPlaySpeed]);

  const { cardLargura, raioX, palcoAltura } = medidas(largura);

  // Posição de cada card na órbita
  const cards = itens.map((projeto, i) => {
    const anguloRad = (((i * passo + rotacao) % 360) * Math.PI) / 180;
    const depth = (Math.cos(anguloRad) + 1) / 2; // 0 = fundo, 1 = frente
    return {
      projeto,
      i,
      x: Math.sin(anguloRad) * raioX,
      y: Math.cos(anguloRad) * -14,
      depth,
      scale: lerp(0.68, 1.05, depth),
      opacity: lerp(0.32, 1, depth),
      zIndex: Math.round(depth * 30),
    };
  });

  const ativo = cards.reduce((melhor, c) => (c.depth > melhor.depth ? c : melhor), cards[0]);
  const indiceAtivo = ativo ? ativo.i : 0;

  // Gira pelo caminho mais curto até deixar o card `i` exatamente na frente
  const trazerParaFrente = useCallback(
    (i) => {
      const atual = rotacaoRef.current;
      alvoRef.current = atual + normalizar(-(i * passo) - atual);
    },
    [passo],
  );

  const irPara = (deslocamento) => {
    if (!orbita) return;
    // Alinha primeiro no card ativo e só então anda um passo, para parar sempre no centro
    const alinhado = rotacaoRef.current + normalizar(-(indiceAtivo * passo) - rotacaoRef.current);
    alvoRef.current = alinhado - deslocamento * passo;
  };

  const aoCliqueCard = (card) => {
    if (arrasto.current.distancia > LIMITE_ARRASTO) return; // foi arrasto
    if (card.depth < FRENTE) trazerParaFrente(card.i);
    else onSelectProject(card.projeto);
  };

  // Arrasto com mouse e toque
  const aoPressionar = (evento) => {
    if (!orbita || (evento.pointerType === "mouse" && evento.button !== 0)) return;
    arrasto.current = { ativo: true, x: evento.clientX, distancia: 0, capturado: false };
    alvoRef.current = null;
  };

  const aoMover = (evento) => {
    const a = arrasto.current;
    if (!a.ativo) return;
    const dx = evento.clientX - a.x;
    a.x = evento.clientX;
    a.distancia += Math.abs(dx);
    if (a.distancia > LIMITE_ARRASTO && !a.capturado) {
      // Só captura o ponteiro quando vira arrasto de verdade; clique simples segue normal
      a.capturado = true;
      evento.currentTarget.setPointerCapture?.(evento.pointerId);
    }
    if (a.distancia > LIMITE_ARRASTO) {
      rotacaoRef.current += dx * GRAUS_POR_PIXEL;
      setRotacao(rotacaoRef.current);
    }
  };

  const aoSoltar = (evento) => {
    const a = arrasto.current;
    a.ativo = false;
    if (a.capturado) evento.currentTarget.releasePointerCapture?.(evento.pointerId);
  };

  const aoTeclar = (evento) => {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      irPara(1);
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      irPara(-1);
    }
  };

  const estiloBotao =
    "grid size-11 place-items-center rounded-full border border-zinc-300 text-grafite transition-colors hover:border-bordo hover:text-bordo motion-reduce:transition-none disabled:opacity-40 dark:border-zinc-700 dark:text-off dark:hover:border-dourado-claro dark:hover:text-dourado-claro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro";

  return (
    <div className="flex flex-col gap-6">
      {/* Abas de filtro */}
      <div role="group" aria-label="Filtrar projetos por categoria" className="flex flex-wrap gap-2">
        {categorias.map((categoria) => {
          const selecionada = categoria === filtro;
          return (
            <button
              key={categoria}
              type="button"
              aria-pressed={selecionada}
              onClick={() => trocarFiltro(categoria)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro ${
                selecionada
                  ? "border-bordo bg-bordo text-white dark:border-off dark:bg-off dark:text-bordo"
                  : "border-zinc-300 text-grafite hover:border-bordo dark:border-zinc-700 dark:text-off dark:hover:border-dourado-claro"
              }`}
            >
              {categoria}
            </button>
          );
        })}
      </div>

      {/* Palco da órbita */}
      <div
        ref={palco}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Projetos em destaque"
        tabIndex={0}
        style={{ height: palcoAltura, touchAction: "pan-y", perspective: 1200 }}
        className="relative cursor-grab select-none overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 active:cursor-grabbing dark:border-zinc-800 dark:bg-zinc-900/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro"
        onPointerDown={aoPressionar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") sobreRef.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") sobreRef.current = false;
        }}
        onFocus={() => {
          foco.current = true;
        }}
        onBlur={() => {
          foco.current = false;
        }}
        onKeyDown={aoTeclar}
      >
        <AnimatePresence>
          {cards.map((card) => {
            const { projeto, depth } = card;
            const naFrente = depth >= FRENTE;
            return (
              <div
                key={projeto.slug}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: cardLargura,
                  zIndex: card.zIndex,
                  opacity: card.opacity,
                  transform: `translate(-50%, -50%) translate(${card.x}px, ${card.y}px) scale(${card.scale})`,
                  transition: suavizar ? "transform 0.7s ease, opacity 0.7s ease" : "none",
                  // Cards do fundo não bloqueiam os da frente
                  pointerEvents: depth < 0.2 ? "none" : "auto",
                }}
              >
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => aoCliqueCard(card)}
                  aria-label={
                    naFrente
                      ? `Ver detalhes do projeto ${projeto.titulo}`
                      : `Trazer o projeto ${projeto.titulo} para a frente`
                  }
                  className={`block w-full overflow-hidden rounded-2xl border bg-off text-left text-grafite shadow-xl dark:bg-grafite dark:text-off focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro ${
                    naFrente
                      ? "border-bordo dark:border-dourado-claro"
                      : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  {projeto.imagem && (
                    <img
                      src={projeto.imagem}
                      alt={naFrente ? projeto.imagemAlt : ""}
                      width="960"
                      height="600"
                      loading="lazy"
                      draggable="false"
                      className="aspect-[16/10] w-full border-b border-zinc-200 object-cover object-top dark:border-zinc-800"
                    />
                  )}
                  <div className="flex flex-col gap-2 p-4">
                    <span className="text-xs font-semibold uppercase tracking-wide text-bordo dark:text-dourado-claro">
                      {projeto.categoria}
                    </span>
                    <span className="font-display text-3xl leading-none">{projeto.titulo}</span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      {projeto.tecnologias.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Controles */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => irPara(-1)}
          disabled={!orbita}
          aria-label="Projeto anterior"
          className={estiloBotao}
        >
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button
          type="button"
          onClick={() => setPausadoPeloUsuario((p) => !p)}
          disabled={!orbita}
          aria-label={pausadoPeloUsuario ? "Retomar rotação automática" : "Pausar rotação automática"}
          aria-pressed={pausadoPeloUsuario}
          className={estiloBotao}
        >
          {pausadoPeloUsuario ? (
            <Play aria-hidden="true" size={20} />
          ) : (
            <Pause aria-hidden="true" size={20} />
          )}
        </button>
        <button
          type="button"
          onClick={() => irPara(1)}
          disabled={!orbita}
          aria-label="Próximo projeto"
          className={estiloBotao}
        >
          <ChevronRight aria-hidden="true" size={22} />
        </button>

        <p aria-live="polite" className="min-w-40 text-center text-sm text-zinc-600 dark:text-zinc-400">
          {ativo && (
            <>
              <span className="font-semibold text-grafite dark:text-off">{ativo.projeto.titulo}</span>
              {" · "}
              {indiceAtivo + 1} de {total}
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default OrbitalCarousel;

// Ondas decorativas animadas só com CSS (sem biblioteca), no estilo do Linktree.
// `posicao="topo"`: coladas na borda de cima, com a borda de baixo ondulada.
// `posicao="rodape"`: logo acima da borda de cima do pai (bottom-full), viradas para cima.
// O pai precisa ser `relative`; no topo ele também precisa de `overflow-hidden`.
// A altura e o encaixe vêm de `className`. Cada onda aparece duas vezes no SVG.
// No rodapé as camadas são opacas e a da frente é bordô escuro, igual ao fundo do
// rodapé: assim não há emenda e o texto fica sobre uma cor fixa (contraste previsível).
// A repetição (viewBox 2400) faz o loop emendar sem salto.
const camadas = [
  {
    classe: "onda-lenta fill-bordo-escuro opacity-45",
    d: "M0,60 C150,120 300,0 450,60 C600,120 750,0 900,60 C1050,120 1100,30 1200,60 L1200,150 L0,150 Z",
  },
  {
    classe: "onda-media fill-bordo opacity-70",
    d: "M0,80 C120,30 280,130 420,80 C560,30 700,130 840,80 C980,30 1100,120 1200,80 L1200,150 L0,150 Z",
  },
  {
    classe: "onda-rapida fill-dourado opacity-35",
    d: "M0,105 C200,70 400,140 600,105 C800,70 1000,140 1200,105 L1200,150 L0,150 Z",
  },
];

// Ordem de desenho: a última fica na frente. As da frente são mais baixas (propriedade
// `scale`, que não conflita com o transform da animação) para as três camadas aparecerem
const camadasRodape = [
  { classe: "onda-rapida fill-dourado", d: camadas[2].d },
  { classe: "onda-media fill-bordo origin-bottom scale-y-[0.8]", d: camadas[1].d },
  { classe: "onda-lenta fill-bordo-escuro origin-bottom scale-y-[0.6]", d: camadas[0].d },
];

const Ondas = ({ posicao = "topo", className = "" }) => {
  const lista = posicao === "topo" ? camadas : camadasRodape;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${
        posicao === "topo" ? "top-0 scale-y-[-1]" : "bottom-full"
      } ${className}`}
    >
      {lista.map(({ classe, d }) => (
        <svg
          key={classe}
          className={`absolute top-0 left-0 h-full w-[200%] ${classe}`}
          viewBox="0 0 2400 150"
          preserveAspectRatio="none"
        >
          <path d={d} />
          <path d={d} transform="translate(1200)" />
        </svg>
      ))}
    </div>
  );
};

export default Ondas;

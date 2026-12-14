import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

// Link só aparece se for uma URL de verdade (campos "TODO: ..." não viram link falso)
const ehUrl = (valor) => typeof valor === "string" && valor.startsWith("http");

const estiloLink =
  "inline-flex items-center gap-2 rounded-full border border-bordo px-4 py-2 font-semibold text-bordo transition-colors hover:bg-bordo hover:text-white motion-reduce:transition-none dark:border-dourado-claro dark:text-dourado-claro dark:hover:bg-dourado-claro dark:hover:text-bordo-escuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro";

// Janela com os detalhes do projeto. `projeto` null = fechada.
const ProjetoModal = ({ projeto, onClose }) => {
  const botaoFechar = useRef(null);
  const abertoPor = useRef(null);

  useEffect(() => {
    if (!projeto) return undefined;

    // Guarda quem abriu para devolver o foco ao fechar
    abertoPor.current = document.activeElement;
    // Pequeno atraso: deixa terminar o clique que abriu a janela antes de mover o foco
    const timerFoco = setTimeout(() => botaoFechar.current?.focus(), 50);

    const aoTeclar = (evento) => {
      if (evento.key === "Escape") onClose();
    };
    document.addEventListener("keydown", aoTeclar);

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(timerFoco);
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
      abertoPor.current?.focus?.();
    };
  }, [projeto, onClose]);

  return (
    <AnimatePresence>
      {projeto && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="projeto-modal-titulo"
            className="relative max-h-full w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-off text-grafite shadow-2xl dark:border-zinc-800 dark:bg-grafite dark:text-off"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              ref={botaoFechar}
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-grafite/80 text-off hover:bg-grafite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-claro"
            >
              <X aria-hidden="true" size={20} />
            </button>

            {projeto.imagem && (
              <img
                src={projeto.imagem}
                alt={projeto.imagemAlt}
                width="960"
                height="600"
                className="aspect-[16/10] w-full rounded-t-2xl object-cover object-top"
              />
            )}

            <div className="flex flex-col gap-4 p-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-bordo dark:text-dourado-claro">
                {projeto.categoria}
              </span>
              <h3 id="projeto-modal-titulo" className="font-display text-4xl">
                {projeto.titulo}
              </h3>
              <p className="text-zinc-700 dark:text-zinc-300">{projeto.descricao}</p>

              <ul className="flex flex-wrap gap-2">
                {projeto.tecnologias.map((tec) => (
                  <li
                    key={tec}
                    className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                  >
                    {tec}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                {ehUrl(projeto.repo) && (
                  <a href={projeto.repo} target="_blank" rel="noopener noreferrer" className={estiloLink}>
                    <FaGithub aria-hidden="true" size={18} />
                    Código
                  </a>
                )}
                {ehUrl(projeto.demo) && (
                  <a href={projeto.demo} target="_blank" rel="noopener noreferrer" className={estiloLink}>
                    <ExternalLink aria-hidden="true" size={18} />
                    Ver online
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjetoModal;

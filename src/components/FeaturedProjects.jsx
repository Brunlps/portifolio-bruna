import { useCallback, useState } from "react";
import { featuredProjects, projetosIntro } from "../data/portfolio";
import OrbitalCarousel from "./OrbitalCarousel";
import ProjetoModal from "./ProjetoModal";

const FeaturedProjects = () => {
  const [selecionado, setSelecionado] = useState(null);
  const fechar = useCallback(() => setSelecionado(null), []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-5xl sm:text-6xl">Projetos</h2>
        <p className="text-zinc-600 dark:text-zinc-400">{projetosIntro}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Arraste para girar e clique no projeto da frente para ver os detalhes.
        </p>
      </div>

      {/* Rotação pausa sozinha enquanto os detalhes estão abertos */}
      <OrbitalCarousel
        projects={featuredProjects}
        onSelectProject={setSelecionado}
        pausar={selecionado !== null}
      />
      <ProjetoModal projeto={selecionado} onClose={fechar} />
    </div>
  );
};

export default FeaturedProjects;

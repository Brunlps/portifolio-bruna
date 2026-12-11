import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { featuredProjects, projetosIntro } from "../data/portfolio";

// Link só aparece se for uma URL de verdade (campos "TODO: ..." não viram link falso)
const ehUrl = (valor) => typeof valor === "string" && valor.startsWith("http");

const estiloLink =
  "inline-flex items-center gap-1 font-semibold text-bordo hover:underline motion-reduce:transition-none dark:text-dourado-claro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro";

const FeaturedProjects = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-5xl sm:text-6xl">Projetos</h2>
      <p className="text-zinc-600 dark:text-zinc-400">{projetosIntro}</p>
    </div>

    {/* 1 coluna no mobile, 2 em md e 3 em lg */}
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* key = slug: identificador único de cada projeto */}
      {featuredProjects.map(
        ({ slug, titulo, descricao, tecnologias, repo, demo, imagem, imagemAlt }, index) => (
          <li
            key={slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 transition-colors hover:border-bordo motion-reduce:transition-none dark:border-zinc-800 dark:hover:border-dourado-claro"
          >
            {/* Print do projeto no topo do card; lazy para não pesar a abertura da página */}
            {imagem && (
              <img
                src={imagem}
                alt={imagemAlt}
                width="960"
                height="600"
                loading="lazy"
                className="aspect-[16/10] w-full border-b border-zinc-200 object-cover object-top dark:border-zinc-800"
              />
            )}
            <div className="flex flex-1 flex-col gap-4 p-6">
              {/* index começa em 0: soma 1 e completa com zero à esquerda (01, 02...) */}
              <span className="font-display text-2xl text-bordo dark:text-dourado-claro">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-4xl">{titulo}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{descricao}</p>

              <ul className="flex flex-wrap gap-2">
                {tecnologias.map((tec) => (
                  <li
                    key={tec}
                    className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                  >
                    {tec}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-4 pt-2">
                {ehUrl(repo) && (
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={estiloLink}
                  >
                    <FaGithub aria-hidden="true" size={18} />
                    Código
                  </a>
                )}
                {ehUrl(demo) && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={estiloLink}
                  >
                    <FiExternalLink aria-hidden="true" size={18} />
                    Ver online
                  </a>
                )}
              </div>
            </div>
          </li>
        ),
      )}
    </ul>
  </div>
);

export default FeaturedProjects;

import { FiArrowUp } from "react-icons/fi";
import { profile, socials } from "../data/portfolio";
import Ondas from "./Ondas";

// O fundo do rodapé é sempre bordô escuro (nos dois temas), então o foco é sempre dourado claro
const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-claro";

// lg:pb-28 deixa espaço para o DockNav (fixo embaixo da tela) não cobrir o rodapé
const Footer = () => (
  <footer className="relative mt-16 lg:mt-20 bg-bordo-escuro text-off lg:pb-28">
    {/* Ondas viradas para cima, logo acima do rodapé; não bloqueiam cliques */}
    <Ondas posicao="rodape" className="h-14 lg:h-20" />
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-8 sm:flex-row sm:justify-between">
      {/* O ano vem da data do navegador, então se atualiza sozinho */}
      <p className="text-sm text-off/80">
        © {new Date().getFullYear()} {profile.nome}
      </p>

      <ul className="flex flex-wrap justify-center gap-4">
        {socials.map(({ nome, url, icone: Icone }) => (
          <li key={nome}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-sm text-off transition-colors hover:text-dourado-claro motion-reduce:transition-none ${foco}`}
            >
              <Icone aria-hidden="true" size={20} />
              {nome}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#inicio"
        className={`inline-flex items-center gap-2 text-sm text-off transition-colors hover:text-dourado-claro motion-reduce:transition-none ${foco}`}
      >
        Voltar ao topo
        <FiArrowUp aria-hidden="true" size={18} />
      </a>
    </div>
  </footer>
);

export default Footer;

import { profile, socials } from "../data/portfolio";

// Classes de foco e destaque repetidas nos links e no botão
const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo dark:focus-visible:outline-dourado-claro";

const Hero = () => (
  // Mobile: 1 coluna (texto e depois imagem). lg: 12 colunas, texto em 7 e imagem em 5
  <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 lg:grid-cols-12 lg:gap-12">
    <div className="flex flex-col items-start gap-6 lg:col-span-7">
      {/* Foto de perfil redonda, só no mobile */}
      {/* A borda em degradê (dourado para bordô) é o fundo do div de fora; o p-[3px] deixa só o anel à mostra */}
      <div className="size-32 self-center rounded-full bg-linear-[145deg] from-dourado to-bordo p-[3px] sm:size-36 lg:hidden">
        <div className="size-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <img
            src="/avatar.webp"
            alt={`Ilustração de ${profile.nome} tirando uma selfie no espelho`}
            width="144"
            height="144"
            className="h-full w-full scale-125 object-cover object-[center_20%]"
          />
        </div>
      </div>

      <h1 className="font-display text-6xl leading-none sm:text-7xl lg:text-8xl">
        <span className="block">Olá, eu sou</span>
        <span className="block animate-pulse text-bordo motion-reduce:animate-none dark:text-dourado-claro">
          {profile.nome}
        </span>
      </h1>

      <div className="flex flex-col gap-2">
        <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {profile.cargo}
        </p>
        <p className="max-w-xl text-zinc-600 dark:text-zinc-400">
          {profile.bio}
        </p>
      </div>

      <ul className="flex flex-wrap gap-4">
        {socials.map(({ nome, url, icone: Icone }) => (
          <li key={nome}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-bordo motion-reduce:transition-none dark:text-zinc-300 dark:hover:text-dourado-claro ${foco}`}
            >
              <Icone aria-hidden="true" size={20} />
              {nome}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contato"
        className={`btn-dourado rounded-full bg-bordo px-6 py-3 font-semibold text-white dark:bg-off dark:text-bordo ${foco}`}
      >
        Vamos conversar
      </a>
    </div>

    <div className="hidden justify-center lg:col-span-5 lg:flex">
      {/* width/height reservam o espaço da imagem antes de ela carregar (evita salto de layout) */}
      <img
        src="/avatar.webp"
        alt={`Ilustração de ${profile.nome} tirando uma selfie no espelho`}
        width="432"
        height="577"
        className="h-auto w-full max-w-sm rounded-2xl"
      />
    </div>
  </div>
);

export default Hero;

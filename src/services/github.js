import axios from "axios";

// API pública do GitHub: não precisa de token (limite de 60 chamadas por hora por IP)
const URL_REPOS =
  "https://api.github.com/users/Brunlps/repos?per_page=100&sort=updated";
const TOPIC = "portfolio";

// Busca os repositórios do perfil e devolve só os que têm o topic "portfolio".
// `signal` vem de um AbortController: quem chama pode cancelar a requisição
// (por exemplo, quando o componente sai da tela antes da resposta chegar).
export const getPortfolioRepos = async (signal) => {
  // 1) Uma única chamada: a lista já traz o campo `topics` de cada repositório
  const { data } = await axios.get(URL_REPOS, { signal });

  if (!Array.isArray(data)) return [];

  const httpsUrl = (value) => {
    if (typeof value !== "string") return null;
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  };

  return (
    data
      // 2) Fica só com o que não é fork e tem o topic "portfolio"
      .filter(
        (repo) =>
          repo &&
          !repo.fork &&
          Array.isArray(repo.topics) &&
          repo.topics.includes(TOPIC) &&
          typeof repo.name === "string" &&
          httpsUrl(repo.html_url),
      )
      // 3) Devolve apenas os campos que a tela usa
      .map(
        ({
          name,
          description,
          language,
          stargazers_count,
          updated_at,
          html_url,
        }) => ({
          name,
          description: typeof description === "string" ? description : "",
          language: typeof language === "string" ? language : "",
          stargazers_count:
            Number.isSafeInteger(stargazers_count) && stargazers_count >= 0
              ? stargazers_count
              : 0,
          updated_at:
            typeof updated_at === "string" && !Number.isNaN(Date.parse(updated_at))
              ? updated_at
              : new Date(0).toISOString(),
          html_url: httpsUrl(html_url),
        }),
      )
  );
};

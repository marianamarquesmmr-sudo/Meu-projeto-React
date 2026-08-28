import { useEffect, useState } from "react";
import "./App.css";

export default function UserList() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [activeTab, setActiveTab] = useState("perfil");

  const username = "marianamarquesmmr-sudo";

  useEffect(() => {
    // 1. Busca dados do usuário
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => console.error("Erro ao buscar usuário:", error));

    // 2. Busca lista de repositórios reais do usuário
    fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
        setLoadingRepos(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar repositórios:", error);
        setLoadingRepos(false);
      });
  }, []);

  const formatDate = (isoString) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleDateString("pt-BR");
  };

  return (
    <div className="main-container">
      {/* Botões das Abas */}
      <div className="tab-buttons">
        <button
          className={activeTab === "perfil" ? "active" : ""}
          onClick={() => setActiveTab("perfil")}
        >
          Perfil GitHub
        </button>
        <button
          className={activeTab === "prints" ? "active" : ""}
          onClick={() => setActiveTab("prints")}
        >
          Prints & Informações
        </button>
      </div>

      {/* Aba 1: Perfil */}
      {activeTab === "perfil" && (
        <div className="card">
          <h2>Meu GitHub</h2>
          {user && (
            <div>
              <img
                src={user.avatar_url}
                alt={user.login}
                className="profile-img"
              />
              <h3>{user.name || user.login}</h3>
              <p className="date-text">
                Criado em: {formatDate(user.created_at)}
              </p>
              <p>Usuário: {user.login}</p>
              <p className="bio">
                {user.bio ? user.bio : "Nenhuma biografia informada."}
              </p>

              <div className="stats-container">
                <div className="stat-box">
                  <span>Seguidores</span>
                  <strong>{user.followers}</strong>
                </div>
                <div className="stat-box">
                  <span>Repositórios</span>
                  <strong>{user.public_repos}</strong>
                </div>
              </div>

              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn-github"
              >
                Ver meu GitHub
              </a>
            </div>
          )}
        </div>
      )}

      {/* Aba 2: Repositórios Reais da API */}
      {activeTab === "prints" && (
        <div className="card">
          <h2>Galeria e Informações</h2>
          <p>Confira abaixo o registro dos meus projetos:</p>

          {loadingRepos && <p>Carregando repositórios...</p>}

          {!loadingRepos && repos.length === 0 && (
            <p style={{ fontSize: "14px", color: "#9988aa", marginTop: "16px", fontStyle: "italic" }}>
              Não há projeto no momento
            </p>
          )}

          {!loadingRepos &&
            repos.map((repo) => {
              // Verifica se o repositório tem link de deploy no campo homepage
              const temProjetoPublicado = repo.homepage && repo.homepage.trim() !== "";

              return (
                <div key={repo.id} className="print-section">
                  <p className="print-caption">{repo.name}</p>

                  {repo.description && (
                    <p style={{ fontSize: "12px", color: "#666", marginBottom: "8px" }}>
                      {repo.description}
                    </p>
                  )}

                  {/* Exibe o botão se tiver link de projeto publicado; caso contrário, exibe a mensagem */}
                  {temProjetoPublicado ? (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-github"
                      style={{
                        marginTop: "8px",
                        fontSize: "12px",
                        padding: "8px 14px",
                        display: "inline-block"
                      }}
                    >
                      Acessar Projeto
                    </a>
                  ) : (
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#9988aa",
                        marginTop: "8px",
                        fontStyle: "italic"
                      }}
                    >
                      Não há projeto no momento
                    </p>
                  )}
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
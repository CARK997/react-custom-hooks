import "./Home.css";
import hooksData from "../../data/hooksData";

import Intro from "./components/Intro/Intro";
import Categories from "./components/Categories/Categories";
import HookCard from "./components/HookCard/HookCard";

export default function Home({ paginaAtiva }) {
  const hooksFiltrados = hooksData.filter(
    (hook) => hook.categoria === paginaAtiva,
  );
  return (
    <div className="home">
      {paginaAtiva === "overview" && (
        <>
          <Intro />
          <Categories />
          {hooksData.map((hook) => (
            <HookCard
              key={hook.id}
              nome={hook.nome}
              categoria={hook.categoria}
              descricao={hook.descricao}
            />
          ))}
        </>
      )}

      {paginaAtiva === "state" && (
        <>
          <h1>State Hooks</h1>
          <p>
            Explore os Hooks utilizados para criar e gerenciar estados no React.
          </p>
          {hooksFiltrados.map((hook) => (
            <HookCard
              key={hook.id}
              nome={hook.nome}
              categoria={hook.categoria}
              descricao={hook.descricao}
            />
          ))}
        </>
      )}

      {paginaAtiva === "effect" && (
        <>
          <h1>Effect Hooks</h1>
          <p>
            Explore os Hooks utilizados para gerenciar efeitos colaterais no
            React.
          </p>
          {hooksFiltrados.map((hook) => (
            <HookCard
              key={hook.id}
              nome={hook.nome}
              categoria={hook.categoria}
              descricao={hook.descricao}
            />
          ))}
        </>
      )}

      {paginaAtiva === "utility" && (
        <>
          <h1>Utility Hooks</h1>
          <p>
            Explore Hooks reutilizáveis para tarefas comuns no desenvolvimento.
          </p>
          {hooksFiltrados.map((hook) => (
            <HookCard
              key={hook.id}
              nome={hook.nome}
              categoria={hook.categoria}
              descricao={hook.descricao}
            />
          ))}
        </>
      )}
    </div>
  );
}

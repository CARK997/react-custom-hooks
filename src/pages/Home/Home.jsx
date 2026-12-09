import "./Home.css";

import Intro from "./components/Intro/Intro";
import Categories from "./components/Categories/Categories";
import HookCard from "./components/HookCard/HookCard";

export default function Home({ paginaAtiva }) {
  return (
    <div className="home">
      {paginaAtiva === "overview" && (
        <>
          <Intro />
          <Categories />
          <HookCard />
        </>
      )}

      {paginaAtiva === "state" && (
        <>
          <h1>State Hooks</h1>
          <p>
            Explore os Hooks utilizados para criar e gerenciar estados no React.
          </p>
          <HookCard />
        </>
      )}

      {paginaAtiva === "effect" && (
        <>
          <h1>Effect Hooks</h1>
          <p>
            Explore os Hooks utilizados para gerenciar efeitos colaterais no
            React.
            
          </p>
          <HookCard />
        </>
      )}

      {paginaAtiva === "utility" && (
        <>
          <h1>Utility Hooks</h1>
          <p>
            Explore Hooks reutilizáveis para tarefas comuns no desenvolvimento.
          </p>
          <HookCard />
        </>
      )}
    </div>
  );
}

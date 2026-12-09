import "./Sidebar.css";
import useToggle from "../../hooks/useToggle";
import {
  House,
  SlidersHorizontal,
  Lightning,
  Wrench,
} from "@phosphor-icons/react";

const menuItems = [
  { id: "overview", label: "Visão geral", icon: House },
  { id: "state", label: "State Hooks", icon: SlidersHorizontal },
  { id: "effect", label: "Effect Hooks", icon: Lightning },
  { id: "utility", label: "Utility Hooks", icon: Wrench },
];

export default function Sidebar({paginaAtiva, setPaginaAtiva}) {
  const [expandir, alterar] = useToggle(true);

  return (
    <aside className={`sidebar ${expandir ? "expandido" : "recolhido"}`}>
      <div className="sidebar-header">
        {expandir && <h2>Navegação</h2>}

        <button
          className="toggle-button"
          onClick={alterar}
          aria-label={expandir ? "Recolher menu" : "Expandir menu"}
          aria-expanded={expandir}
          title={expandir ? "Recolher menu" : "Expandir menu"}
        >
          {expandir ? "‹" : "›"}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.id}
                className={paginaAtiva === item.id ? "active" : ""}
                onClick={() => setPaginaAtiva(item.id)}
                title={!expandir ? item.label : ""}
              >
                <span className="sidebar-icon">
                  <Icon size={22} weight="fill" />
                </span>

                {expandir && (
                  <span className="sidebar-label">{item.label}</span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

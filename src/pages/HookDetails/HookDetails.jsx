import "./HookDetails.css";
import { ArrowUUpLeft } from "@phosphor-icons/react";

export default function HookDetails({ hook, onVoltar }) {
  return (
    <section className="hook-details">
      <button className="hook-details__back" onClick={onVoltar}>
        <ArrowUUpLeft size={18} />
        Voltar ao catálogo
      </button>

      <header className="hook-details__header">
        <span className="hook-details__category">{hook.categoria}</span>

        <h1>{hook.nome}</h1>

        <p>{hook.descricao}</p>
      </header>

      <div className="hook-details__content">
        <h2>Sobre este Hook</h2>
        <p>Conheça a finalidade e o funcionamento deste Custom Hook.</p>
      </div>
    </section>
  );
}

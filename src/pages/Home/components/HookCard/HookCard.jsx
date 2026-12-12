import "./HookCard.css";

export default function HookCard({ nome, categoria, descricao, onClick }) {
  return (
    <article className="hook-card">
      <div className="hook-card__header">
        <span className="hook-card__category">{categoria}</span>

        <h3>{nome}</h3>
      </div>

      <p>{descricao}</p>

      <div className="hook-card__footer">
        <button
         className="hook-card__button"
         onClick={onClick}>
          Ver documentação
        </button>
      </div>
    </article>
  );
}

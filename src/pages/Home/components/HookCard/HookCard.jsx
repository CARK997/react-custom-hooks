import "./HookCard.css";

export default function HookCard() {
  return (
    <article className="hook-card">
      <div className="hook-card__header">
        <span className="hook-card__category">State Hooks</span>

        <h3>useToggle</h3>
      </div>

      <p>
        Hook personalizado que permite alternar facilmente entre dois estados,
        verdadeiro e falso.
      </p>

      <div className="hook-card__footer">
        <span>Ver documentação</span>
      </div>
    </article>
  );
}

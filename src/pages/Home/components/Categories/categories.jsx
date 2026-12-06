import './categories.css';

export default function Categories() {
    return(
     <section className="categories">
            <div className="categories__header">
                <h2>Explore por categoria</h2>
                <p>
                    Encontre hooks organizados por sua funcionalidade.
                    
                </p>
            </div>


            <div className="categories__list">
                <article className="categories__card">
                    <h3>State Hooks</h3>
                    <p>
                        Hooks utilizados para criar e gerenciar estados 
                        nos componentes React.
                    </p>
                
                </article>

            <article className="categories__card">
                <h3>Effect Hooks</h3>
                <p>
                    Hooks reutilizados para executar efeitos colaterais 
                    e sincronizar componentes con sistemas externos.
            
                </p>
            </article>

            <article className="categories__card">
                <h3>Utility Hooks</h3>
                <p>
                    Hooks reutilizados que facilitam tarefas
                    comuns durante o desenvolvimento 
                </p>
            </article>
        </div>
        </section>
    );
}
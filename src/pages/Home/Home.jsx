import './Home.css'

export default function Home() {
    return (
        <main className="home">
            <section className="home__intro">   
            <h1>Bem-vindo à nossa biblioteca de Custom Hooks!</h1>

            <p>Explore os diferentes tipos de Custom Hooks disponíveis e aprenda a utilizá-los em seus projetos React.</p>
            </section>

            <section className="hooks-section">
                <h2>Comece a explorar!</h2>

                <p>Selecione um hook na barra lateral para ver sua documentação e exemplos de uso.</p>
            </section>
        </main>
    );
}
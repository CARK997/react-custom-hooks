import './Header.css'

export default function Header() {
    return (
        <header className="header">
            <div className="header_top">
                <h1>React Hooks</h1>
                <span className="header-label"> Documentação</span>
            </div>

            <div className="header_bottom">
                <p>Minha biblioteca de Custom Hooks</p>
                <span>Aprenda, explore e reutilize Hooks no React</span>
            </div>
        </header>
    );
}
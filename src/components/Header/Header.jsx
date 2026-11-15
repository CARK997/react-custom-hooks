import './Header.css'

export default function Header() {
    return (
        <header className="header">
            <div className="header__logo">
                <h1>React Hooks</h1>
                <span>Minha biblioteca de Custom Hooks</span>
            </div>

            <div className="header__info">
                <p>Informações sobre os Custom Hooks</p>
                <span>Aprenda a criar e utilizar Custom Hooks no React</span>
            </div>
        </header>
    );
}
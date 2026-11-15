import './Sidebar.css'

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar__logo">
                <h1>React Hooks</h1>
                <span>Minha biblioteca de Custom Hooks</span>
            </div>

            <nav>
                <ul>
                    <li>Visão geral</li>
                    <li>State Hooks</li>
                    <li>Effect Hooks</li>
                    <li>Utility Hooks</li>
                </ul>
            </nav>
        </aside>
    );
}
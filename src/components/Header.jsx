import React from 'react';

export default function Header({ setVista }) {
    return (
        <header className="header">
        <div className="header-container">
        <h1 className="logo-text" onClick={() => setVista('inicio')}>
            GESBOX
        </h1>
    </div>
        <nav className="nav">
        <ul className="nav-list">
            <li>
                <button className="nav-link" onClick={() => setVista('inicio')}>Inicio</button>
            </li>

            <li>
                <button className="nav-link" onClick={() => setVista('progreso')}>Progreso</button>
            </li>

            <li>
                <button className="nav-link" onClick={() => setVista('contacto')}>Contacto</button>
            </li>

        </ul>
    </nav>
    </header>
    );
    }
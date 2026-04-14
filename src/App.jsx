import { useState } from 'react';
import Header from "./components/Header"; //Importamos el componente Header
import Footer from "./components/Footer"; //Importamos el componente Footer

// Imágenes
import imgServicio1 from './assets/img/beneficio1.jpg';
import imgServicio2 from './assets/img/entrenamiento1.jpg';
import imgServicio3 from './assets/img/bienestar.jpg';
import imagenHero from './assets/img/hero.jpg';

function App() {
const [vista, setVista] = useState('inicio'); //creamos una variable de estado llamada vista, y la inicializamos en el valor 'inicio'

return (
    <div className="container-principal">
    <Header setVista={setVista} />

    <main>
        {/* --- Vista de Inicio */}
        {vista === 'inicio' && (
        <>
            {/* HERO */}
            <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${imagenHero})` }}>
            <div className="hero-content">
                <h1>Transforma tu cuerpo y mente en GESBOX</h1>
                <p>Descubre un nuevo nivel de fitness con nuestras clases innovadoras y entrenamiento personalizado.</p>
                <button className="btn-primary">Únete Ahora</button>
            </div>
            </section>

            {/* SERVICIOS */}
            <section className="services">
            <h2 className="section-title">Nuestros Servicios</h2>
            <div className="service-grid">
                <div className="service-card">
                <img src={imgServicio1} alt="Clases" />
                <div className="card-info">
                    <h3>Clases Grupales</h3>
                    <p>Sesiones dinámicas diseñadas para motivarte.</p>
                </div>
                </div>
                <div className="service-card">
                <img src={imgServicio2} alt="Entrenamiento" />
                <div className="card-info">
                    <h3>Entrenamiento Personalizado</h3>
                    <p>Planes a medida con expertos.</p>
                </div>
                </div>
                <div className="service-card">
                <img src={imgServicio3} alt="Bienestar" />
                <div className="card-info">
                    <h3>Recreación y Deporte</h3>
                    <p>Espacios dedicados al equilibrio físico.</p>
                </div>
                </div>
            </div>
            </section>

            {/* Beneficios y testimonios */}
            <section className="testimonials">
            <h2 className="section-title">Beneficios</h2>
            <div className="testimonial-grid">
                <div className="testimonial-card">
                <div className="testimonial-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" /><path d="M13 21l1 -9l7 -6" /><path d="M3 11h6l5 1" /><path d="M11.5 8.5l4.5 -3.5" /></svg>
                </div>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius excepturi aperiam sit, perferendis, minima veritatis minus vero.</p>
                <strong>- María García</strong>
                </div>

                <div className="testimonial-card">
                <div className="testimonial-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" /><path d="M3 14l4 1l.5 -.5" /><path d="M12 18v-3l-3 -2.923l.75 -5.077" /><path d="M6 10v-2l4 -1l2.5 2.5l2.5 .5" /><path d="M21 22a1 1 0 0 0 -1 -1h-16a1 1 0 0 0 -1 1" /><path d="M18 21l1 -11l2 -1" /></svg>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis autem in placeat consequuntur, odit hic enim?</p>
                <strong>- Carlos López</strong>
                </div>

                <div className="testimonial-card">
                <div className="testimonial-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 13h8a4 4 0 1 1 -8 0z" /></svg>
                </div>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum illo velit id consequatur quod! Accusantium ea neque.</p>
                <strong>- Ana Martínez</strong>
                </div>
            </div>
            </section>
        </>
        )}

        {/* --- Vista de Progreso --- */}
        {vista === 'progreso' && (
        <section className="internal-page">
            <h1 className="logo-vistas">Tu Progreso</h1>
            <p className="text-center">Tu progreso semanal se verá reflejado en este apartado, con un resumen de tus logros y desafíos.</p>
            <h1 className="logo-vistas">Tus logros</h1>
            <p className="text-center">Ver tus logros semanales</p>
            <h1 className="logo-vistas">Tus desafíos</h1>
            <p className="text-center">Ver tus desafíos semanales</p>
        </section>
        )}

        {/* --- Vista de Contacto --- */}
        {vista === 'contacto' && (
        <section className="contact-section">
            <div className="contact-container">
            <h2>Contáctanos</h2>
            <form className="form-contacto" onSubmit={(e) => e.preventDefault()}>
                <label>Nombre</label>
                <input type="text" placeholder="Tu nombre completo" />
                <label>Correo Electrónico</label>
                <input type="email" placeholder="Digita tu correo electrónico" />
                <label>Mensaje</label>
                <textarea rows="5" placeholder="Puedes escribir aquí tu sugerencia, queja o solicitud"></textarea>
                <button type="submit" className="btn-primary2">Enviar Mensaje</button>
            </form>
            </div>
        </section>
        )}
    </main>

    <Footer />
    </div>
);
}

export default App;
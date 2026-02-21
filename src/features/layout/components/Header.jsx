import React from 'react';
import { NavLink } from 'react-router-dom';

export const Header = () => {
  return (
    // El fondo negro (bg-dark) va aquí, en el nivel superior
    <header className="bg-dark text-white py-3 w-100">
      <div className="container"> 
      
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h1 className="m-0 h3">CARRITO DE COMPRAS</h1>
            <small className="text-secondary">Maquetación profesional en React</small>
            <div className="d-flex gap-2 mt-2">
               <input type="text" className="form-control form-control-sm" placeholder="Buscar..." />
               <button className="btn btn-primary btn-sm">Buscar</button>
            </div>
          </div>
          <nav>
            <ul className="nav">
              <li className="nav-item"><a href="/inicio" className="nav-link text-white">Inicio</a></li>
              <li className="nav-item"><a href="/articles" className="nav-link text-white">Article</a></li>
              <li className="nav-item"><a href="/props" className="nav-link text-white">Props</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
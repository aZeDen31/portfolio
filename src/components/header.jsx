import { useState } from 'react';
import "../CSS/style.css";
import cvPDF from '../assets/CV Lucas Gosselin.pdf';

function Header({ onNavigate }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLinkClick = (e, targetHash) => {
        setIsMenuOpen(false);
        if (onNavigate) {
            e.preventDefault();
            window.location.hash = targetHash;
            onNavigate(targetHash);
        }
    };

    return (
        <header>
            <nav className="navbar">
                <a href="#" className="nav-logo" onClick={(e) => handleLinkClick(e, '')}>&lt;Lucas Gosselin /&gt;</a>
                
                <button 
                    className="menu-burger" 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Ouvrir le menu"
                    aria-expanded={isMenuOpen}
                >
                    <i className={isMenuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                </button>

                <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <a href="#presentation" onClick={(e) => handleLinkClick(e, '#presentation')}>À propos</a>
                    <a href="#skills" onClick={(e) => handleLinkClick(e, '#skills')}>Compétences</a>
                    <a href="#projets" onClick={(e) => handleLinkClick(e, '#projets')}>Projets</a>
                    <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Contact</a>
                    <a href={cvPDF} className="btn-cv" target="_blank" rel="noopener noreferrer">Mon CV</a>
                </div>
            </nav>
        </header>
    );
}

export default Header;
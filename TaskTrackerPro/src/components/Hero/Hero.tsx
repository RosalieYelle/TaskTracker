import './Hero.css';
import { FaChevronDown } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="quote">Manage your daily project tasks efficiently</p>
        <p>Start Planing!</p>
        <div className="arrow-down">
          <a href="#about" className="arrow-down">
            <FaChevronDown />
          </a>
        </div>
      </div>
    </section>
  );
}
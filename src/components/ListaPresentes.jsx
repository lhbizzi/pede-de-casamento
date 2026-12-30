import { useState } from "react";
import "./ListaPresentes.css";
import { PRESENTES } from "../data/presentes";

const ITEMS_PER_PAGE = 20;

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function ListaPresentes({ onPresentear }) {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [presenteSelecionado, setPresenteSelecionado] = useState(null);

  const presentesVisiveis = PRESENTES.slice(0, visibleCount);
  const temMais = visibleCount < PRESENTES.length;

  const handleVerMais = () => {
    setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, PRESENTES.length));
  };

  const handleVerMenos = () => {
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handlePresentear = (presente) => {
    if (onPresentear) {
      onPresentear(presente);
      return;
    }
    setPresenteSelecionado(presente);
  };

  return (
    <section id="presentes" className="presentes-section">
      <div className="presentes-container">
        {/* Top Botanical Ornament */}
        <div className="presentes-ornament-wrapper">
          <svg
            className="presentes-botanical-ornament"
            viewBox="0 0 160 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M 12 30 C 45 22, 115 22, 148 30"
              stroke="#b37d68"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M 28 27 C 20 20, 17 25, 23 29 C 26 30, 28 28, 28 27 Z"
              fill="#b37d68"
              opacity="0.8"
            />
            <path
              d="M 40 25 C 34 16, 28 18, 33 24 C 36 26, 39 26, 40 25 Z"
              fill="#b37d68"
              opacity="0.85"
            />
            <path
              d="M 42 26 C 39 33, 46 34, 46 28 Z"
              fill="#b37d68"
              opacity="0.75"
            />
            <path
              d="M 54 24 C 50 14, 58 14, 57 22 C 56 25, 55 25, 54 24 Z"
              fill="#b37d68"
              opacity="0.9"
            />
            <path
              d="M 64 23 C 65 14, 73 15, 69 22 C 67 24, 65 24, 64 23 Z"
              fill="#b37d68"
              opacity="0.85"
            />
            <path
              d="M 58 25 C 57 32, 64 32, 62 26 Z"
              fill="#b37d68"
              opacity="0.75"
            />
            <path
              d="M 80 22 C 77 10, 83 10, 80 22 Z"
              fill="#b37d68"
              opacity="0.95"
            />
            <path
              d="M 96 23 C 95 14, 87 15, 91 22 C 93 24, 95 24, 96 23 Z"
              fill="#b37d68"
              opacity="0.85"
            />
            <path
              d="M 106 24 C 110 14, 102 14, 103 22 C 104 25, 105 25, 106 24 Z"
              fill="#b37d68"
              opacity="0.9"
            />
            <path
              d="M 98 25 C 96 32, 103 32, 102 26 Z"
              fill="#b37d68"
              opacity="0.75"
            />
            <path
              d="M 120 25 C 126 16, 132 18, 127 24 C 124 26, 121 26, 120 25 Z"
              fill="#b37d68"
              opacity="0.85"
            />
            <path
              d="M 118 26 C 121 33, 114 34, 114 28 Z"
              fill="#b37d68"
              opacity="0.75"
            />
            <path
              d="M 132 27 C 140 20, 143 25, 137 29 C 134 30, 132 28, 132 27 Z"
              fill="#b37d68"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Section Title */}
        <h2 className="presentes-title">LISTA DE PRESENTES</h2>

        <p className="presentes-intro">
          Sua presença é o nosso maior presente! Mas, se desejar nos mimar e
          participar do começo da nossa nova vida juntos, preparamos esta lista
          com muito carinho e bom humor.
        </p>

        {/* Grid of Gift Cards (3 per row) */}
        <div className="presentes-grid">
          {presentesVisiveis.map((presente) => (
            <article key={presente.id} className="presente-card">
              <div className="presente-image-wrapper">
                <img
                  src={presente.imagem}
                  alt={presente.titulo}
                  className="presente-image"
                  loading="lazy"
                />
              </div>

              <div className="presente-card-body">
                <h3 className="presente-titulo">{presente.titulo}</h3>
                <p className="presente-preco">{formatarPreco(presente.valor)}</p>
              </div>

              <button
                type="button"
                className="presente-btn"
                onClick={() => handlePresentear(presente)}
              >
                Presentear
              </button>
            </article>
          ))}
        </div>

        {/* Footer Pagination ("Ver Mais") */}
        <div className="presentes-footer">
          {temMais ? (
            <button
              type="button"
              className="presentes-ver-mais-btn"
              onClick={handleVerMais}
            >
              Ver Mais
            </button>
          ) : (
<button
              type="button"
              className="presentes-ver-mais-btn"
              onClick={handleVerMenos}
            >
              Ver Menos
            </button>
          )}
        </div>
      </div>

      {/* Confirmation Modal when clicking "Presentear" */}
      {presenteSelecionado && (
        <div
          className="presente-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="presente-modal-title"
          onClick={() => setPresenteSelecionado(null)}
        >
          <div
            className="presente-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="presente-modal-close"
              aria-label="Fechar"
              onClick={() => setPresenteSelecionado(null)}
            >
              ×
            </button>

            <div className="presente-modal-image-wrapper">
              <img
                src={presenteSelecionado.imagem}
                alt={presenteSelecionado.titulo}
                className="presente-modal-image"
              />
            </div>

            <span className="presente-modal-category">
              {presenteSelecionado.categoria}
            </span>
            <h3 id="presente-modal-title" className="presente-modal-title">
              {presenteSelecionado.titulo}
            </h3>
            <p className="presente-modal-price">
              {formatarPreco(presenteSelecionado.valor)}
            </p>
            <p className="presente-modal-note">
              Obrigado por celebrar esse momento especial com Maria Vitória e
              Frederico! Em breve disponibilizaremos o link de pagamento por
              aqui.
            </p>

            <button
              type="button"
              className="presente-btn presente-modal-confirm"
              onClick={() => setPresenteSelecionado(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

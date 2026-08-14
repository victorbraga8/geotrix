"use client";

import { type CSSProperties, type PointerEvent, useState } from "react";

const benefits = [
  ["01", "Menos posto.", "Até 8x mais economia por quilômetro."],
  ["02", "Mais caminho.", "Autonomia para a cidade inteira."],
  ["03", "Mais leve hoje.", "Silêncio, torque e zero emissão local."],
];

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -8,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 10,
    });
  }

  return (
    <main>
      <section
        className="hero"
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        onPointerMove={handlePointerMove}
      >
        <nav className="nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Gotrix São Gonçalo">
            GO<span>TRIX</span>
          </a>
          <div className="nav-links">
            <a href="#escolha">Modelos</a>
            <a href="#vantagens">Por que elétrica</a>
          </div>
          <a className="nav-cta" href="#contato">Agendar teste</a>
        </nav>

        <div className="hero-grid" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Mobilidade elétrica em São Gonçalo</p>
            <h1 aria-label="Mais caminho, mais leve hoje">
              <span>Mais caminho.</span>
              <span>Mais leve hoje.</span>
            </h1>
            <p className="intro">
              Escolha uma nova forma de se mover: elétrica, inteligente e pronta para o ritmo da sua cidade.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#escolha">Conheça os modelos <b>↗</b></a>
              <a className="text-link" href="#vantagens">Por que elétrica <span>↓</span></a>
            </div>
          </div>

          <div className="vehicle-stage" aria-label="Scooter elétrica em visualização tridimensional">
            <div className="stage-note">MOVA PARA EXPLORAR <span>✦</span></div>
            <div className="halo halo-one" />
            <div className="halo halo-two" />
            <div
              className="scooter-scene"
              style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            >
              <div className="scooter-shadow" />
              <div className="wheel rear-wheel"><i /></div>
              <div className="wheel front-wheel"><i /></div>
              <div className="scooter-body">
                <div className="body-glow" />
                <div className="seat" />
                <div className="tail" />
                <div className="front-frame" />
                <div className="headlight" />
                <div className="handlebars" />
                <div className="battery-mark">E</div>
              </div>
            </div>
            <div className="range-card">
              <span>Autonomia</span>
              <strong>80 <em>km</em></strong>
              <small>por carga*</small>
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#vantagens"><span>role para descobrir</span><i>↓</i></a>
      </section>

      <section className="benefits" id="vantagens">
        <div className="section-label"><span>01</span> O que muda na sua rota</div>
        <div className="benefit-list">
          {benefits.map(([number, title, description], index) => (
            <article className="benefit" key={title} style={{ "--delay": `${index * 80}ms` } as CSSProperties}>
              <span className="benefit-number">{number}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="benefit-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="models" id="escolha">
        <div>
          <p className="eyebrow"><span /> Escolha seu ritmo</p>
          <h2>Do bairro para<br />a cidade inteira.</h2>
        </div>
        <a className="button button-light" href="#contato">Ver todos os modelos <b>↗</b></a>
      </section>

      <section className="contact" id="contato">
        <p>Quer sentir a diferença?</p>
        <a href="https://wa.me/5521999999999" target="_blank" rel="noreferrer">Agende seu test ride <span>↗</span></a>
      </section>
    </main>
  );
}

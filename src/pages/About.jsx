
import "./About.css";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p>O UNIVERSO FEARUN</p>

        <h1>Muito além da moda.</h1>
        <h2>Uma expressão de arte.</h2>

        <span>
          Fearun Fashion é um espaço criativo onde moda,
          imaginação e identidade artística se encontram.
        </span>
      </section>

      <section className="about-philosophy">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200"
            alt="Composição artística editorial"
          />
        </div>

        <div className="about-text">
          <p>01 — FEARUN FASHION</p>
          <h2>Nossa Filosofia</h2>
          <span>
            Acreditamos que a moda é uma forma de arte.
            Cada imagem conta uma história, cada detalhe
            carrega significado e cada criação expressa
            individualidade.
          </span>
        </div>
      </section>

      <section className="about-vision">
        <p>02 — NOSSO PROPÓSITO</p>
        <h2>Nossa Visão</h2>
        <span>
          Criar um universo onde a criatividade não tenha
          limites e cada personagem tenha espaço para
          expressar sua identidade.
        </span>
      </section>

      <section className="about-closing">
        <h2>A MODA É UMA ARTE. A ARTE É FEARUN.</h2>
        <span>FEARUN FASHION — 2026</span>
      </section>

    </main>
  );
}

export default About;

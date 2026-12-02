
import "./Home.css";

function Home() {
  return (
    <main className="home">

      <section className="featured-edition">
        <div className="featured-content">
          <p className="edition-label">
            FEARUN FASHION — DEZEMBRO DE 2026
          </p>

          <h1>A MODA É UMA ARTE.</h1>

          <p className="featured-description">
            Descubra um mundo onde a moda se encontra com a arte,
            a imaginação e a identidade.
          </p>

          <a href="/editions" className="featured-button">
            DESCUBRA A EDIÇÃO ↗
          </a>
        </div>
      </section>

      <section className="latest-stories">
        <div className="stories-heading">
          <div>
            <p>EXPLORE FEARUN</p>
            <h2>Últimas Histórias</h2>
          </div>

          <a href="/editorials">VER TUDO ↗</a>
        </div>

        <div className="stories-grid">

          <article className="story-card">
            <div className="story-image story-one"></div>
            <p>MODA — 01</p>
            <h3>Filhos do Vermelho</h3>
          </article>

          <article className="story-card">
            <div className="story-image story-two"></div>
            <p>EDIÇÃO — 02</p>
            <h3>Entre Sabedoria e Clareza</h3>
          </article>

          <article className="story-card">
            <div className="story-image story-three"></div>
            <p>MODA — 03</p>
            <h3>Mil Faces de Estilo</h3>
          </article>

        </div>
      </section>

      <section className="home-manifesto">
        <p>A FILOSOFIA FEARUN</p>
        <h2>
          A moda não é sobre seguir o mundo.
          É sobre criar o seu próprio.
        </h2>
      </section>

    </main>
  );
}

export default Home;

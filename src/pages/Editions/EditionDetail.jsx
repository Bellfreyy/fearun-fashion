
import { useParams, Link } from "react-router-dom";
import { editions } from "./EditionsData";
import "./EditionDetail.css";

function EditionDetail() {
  const { slug } = useParams();

  const edition = editions.find((item) => item.slug === slug);

  if (!edition) {
    return (
      <main className="edition-detail">
        <h1>Edição não encontrada</h1>
        <Link to="/editions">Voltar para as edições</Link>
      </main>
    );
  }

  const article = edition.article;

  return (
    <main className="edition-detail">
      <section className="edition-hero">
        <div className="edition-hero-image">
          <img src={edition.cover} alt={`Capa da edição ${edition.title}`} />
        </div>

        <div className="edition-hero-content">
          <p>FEARUN FASHION — EDIÇÃO Nº {edition.id}</p>
          <h1>{edition.title}</h1>
          <span>{edition.date}</span>
          <p className="edition-description">{edition.description}</p>
        </div>
      </section>

      <article className="fashion-article">
        <header className="article-header">
          <p>{article.collection}</p>
          <h2>{article.title}</h2>
          <h3>{article.subtitle}</h3>
          <span>{article.category}</span>
        </header>

        <div className="article-lead">
          <p>{article.lead}</p>
        </div>

        <div className="article-image">
          <img src={article.image} alt={article.title} />
          <span>LUTHIEN & BELLMOON — OS ROSTOS DA COLEÇÃO</span>
        </div>

        <div className="article-body">
          {article.content.map((item, index) => (
            <div key={index}>
              {item.type === "heading" &&
                item.text === "Dois rostos, uma mesma narrativa" && (
                  <div className="article-gallery">
                    {article.gallery.map((photo, photoIndex) => (
                      <figure key={photoIndex}>
                        <img src={photo.image} alt={photo.caption} />
                        <figcaption>{photo.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}

              {item.type === "heading" && <h3>{item.text}</h3>}

              {item.type === "paragraph" && <p>{item.text}</p>}

              {item.type === "opening" && (
                <p className="article-opening">{item.text}</p>
              )}

              {item.type === "quote" && <blockquote>{item.text}</blockquote>}

              {item.type === "ending" && (
                <p className="article-ending">{item.text}</p>
              )}
            </div>
          ))}
        </div>

        <footer className="article-footer">
          <span>FEARUN FASHION</span>
          <p>EDIÇÃO Nº {edition.id} — {edition.title.toUpperCase()}</p>
        </footer>
      </article>

      {edition.slug === "filhos-do-vermelho" && (
        <section className="model-editorials">
          <div className="editorials-heading">
            <p>ROSTOS DA COLEÇÃO</p>
            <h2>Os protagonistas</h2>
            <span>
              Conheça aqueles que deram vida à coleção Asas e Sangue.
            </span>
          </div>

          <div className="models-grid">
            <article className="model-card">
              <Link
                to="/models/luthien"
                className="model-card-link"
              >
                <img
                  src="https://i.imgur.com/YQ6qRnq.jpeg"
                  alt="Luthien"
                />
                <div className="model-info">
                  <p>MODELO EM DESTAQUE · 01</p>
                  <h3>Luthien</h3>
                  <span>A beleza sob a luz da Lua Vermelha.</span>
                </div>
              </Link>
            </article>

            <article className="model-card">
              <Link
                to="/models/bellmoon"
                className="model-card-link"
              >
                <img
                  src="https://i.imgur.com/A1w8FEa.jpeg"
                  alt="Bellmoon"
                />
                <div className="model-info">
                  <p>MODELO EM DESTAQUE · 02</p>
                  <h3>Bellmoon</h3>
                  <span>A intensidade de quem carrega o vermelho.</span>
                </div>
              </Link>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}

export default EditionDetail;

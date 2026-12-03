
import { Link } from "react-router-dom";
import { models } from "./ModelsData";
import "./Models.css";

function Models() {
  return (
    <main className="models-page">

      <section className="models-intro">
        <p>OS ROSTOS DE FEARUN</p>
        <h1>Nossos Modelos</h1>
        <span>
          Conheça as personalidades por trás dos nossos editoriais.
        </span>
      </section>

      <section className="models-gallery">

        <div className="models-heading">
          <h2>CONHEÇA NOSSOS MODELOS</h2>
          <span>FEARUN FASHION — 2026</span>
        </div>

        <div className="models-grid">

          {models.map((model) => (
            <article className="model-card" key={model.id}>
              <Link to={`/models/${model.slug}`} className="model-card-link">

              <div className="model-photo">
                {model.image && (
                  <img
                    src={model.image}
                    alt={model.name}
                  />
                )}

                <span className="model-number">
                  {model.id}
                </span>
              </div>

              <div className="model-info">
                <div>
                  <p>{model.category}</p>
                  <h3>{model.name}</h3>
                  <span>{model.description}</span>
                </div>

                <span className="model-arrow">↗</span>
              </div>
              </Link>

            </article>
          ))}

        </div>

      </section>

    </main>
  );
}

export default Models;


import "./Models.css";

const modelImages = [
  "https://i.imgur.com/zc6MpVO.jpeg",
  "https://i.imgur.com/Ukj0RZB.jpeg",
  "",
];

const models = [
  {
    name: "Luthien",
    category: "MODELO DE MODA",
    description: "Elegância, beleza e expressão artística.",
  },
  {
    name: "Bellmoon",
    category: "MODELO EDITORIAL",
    description: "Mistério, força e individualidade.",
  },
  {
    name: "EM BREVE",
    category: "NOVO ROSTO",
    description: "Uma nova história está prestes a começar.",
  },
];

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

          {models.map((model, index) => (
            <article className="model-card" key={model.name}>

              <div className="model-photo">
                <img
                  src={modelImages[index]}
                  alt={model.name}
                />

                <span className="model-number">
                  0{index + 1}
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

            </article>
          ))}

        </div>

      </section>

    </main>
  );
}

export default Models;

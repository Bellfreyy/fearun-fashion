
import { Link } from "react-router-dom";
import "./Editions.css";

const covers = [
  {
    image: "https://i.imgur.com/DE2lz7J.png",
  },
  {
    image: "https://i.imgur.com/HC2VTRl.png",
  },
  {
    image: "https://i.imgur.com/rS7MUhH.png",
  },
];

const editions = [
  { number: "01", title: "Filhos do Vermelho", year: "2026" },
  { number: "02", title: "Entre Sabedoria e Clareza", year: "2026" },
  { number: "03", title: "Mil Faces de Estilo", year: "2026" },
];

function Editions() {
  return (
    <main className="editions-page">

      <section className="editions-intro">
        <p>O ARQUIVO FEARUN</p>
        <h1>Nossas Edições</h1>
        <span>Uma coleção de moda, arte e imaginação.</span>
      </section>

      <section className="editions-collection">

        <div className="collection-heading">
          <h2>ÚLTIMAS EDIÇÕES</h2>
          <span>2026 — 2026</span>
        </div>

        <div className="editions-grid">
          {editions.map((item, index) => (
            <article className="edition-card" key={item.number}>

              <Link
                to={
                  item.number === "01"
                    ? "/editions/filhos-do-vermelho"
                    : "/editions"
                }
                className="edition-cover"
              >
                <img
                  src={covers[index].image}
                  alt={item.title}
                />

                <span className="cover-logo">
                  FEARUN FASHION
                </span>

                <span className="cover-number">
                  Nº {item.number}
                </span>
              </Link>

              <div className="edition-info">
                <div>
                  <p>EDIÇÃO {item.number}</p>
                  <h3>{item.title}</h3>
                  <span>{item.year}</span>
                </div>

                <Link
                  to={
                    item.number === "01"
                      ? "/editions/filhos-do-vermelho"
                      : "/editions"
                  }
                >
                  ↗
                </Link>
              </div>

            </article>
          ))}
        </div>

      </section>

    </main>
  );
}

export default Editions;


import { Link } from "react-router-dom";
import { editions } from "./EditionsData";
import "./Editions.css";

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
          <span>
            {editions[editions.length - 1]?.year} — {editions[0]?.year}
          </span>
        </div>

        <div className="editions-grid">
          {editions.map((item) => (
            <article className="edition-card" key={item.id}>

              <Link
                to={`/editions/${item.slug}`}
                className="edition-cover"
              >
                <img
                  src={item.cover}
                  alt={item.title}
                />

                <span className="cover-logo">
                  FEARUN FASHION
                </span>

                <span className="cover-number">
                  Nº {item.id}
                </span>
              </Link>

              <div className="edition-info">
                <div>
                  <p>EDIÇÃO {item.id}</p>
                  <h3>{item.title}</h3>
                  <span>{item.year}</span>
                </div>

                <Link to={`/editions/${item.slug}`}>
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


import "./Editorials.css";

const editorialImages = [
  "https://i.imgur.com/m56eD34.jpeg",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200",
];

const editorials = [
  {
    category: "HISTÓRIA DE MODA",
    title: "Filhos do Vermelho",
    description: "Um estudo sobre identidade e beleza.",
  },
  {
    category: "ESTUDO DE PERSONAGEM",
    title: "Além do Comum",
    description: "Onde a imaginação encontra a moda.",
  },
  {
    category: "POESIA VISUAL",
    title: "Uma Perspectiva Diferente",
    description: "A beleza através de outra lente.",
  },
];

function Editorials() {
  return (
    <main className="editorials-page">

      <section className="editorials-intro">
        <p>A ARTE DE CONTAR HISTÓRIAS</p>
        <h1>Editoriais de Moda</h1>
        <span>
          Histórias contadas através da moda, fotografia e arte.
        </span>
      </section>

      <section className="editorials-gallery">

        <div className="editorials-heading">
          <h2>HISTÓRIAS EM DESTAQUE</h2>
          <span>FEARUN FASHION — 2026</span>
        </div>

        <div className="editorials-grid">

          {editorials.map((item, index) => (
            <article className="editorial-item" key={item.title}>

              <div className="editorial-photo">
                <img
                  src={editorialImages[index]}
                  alt={item.title}
                />

                <span>0{index + 1}</span>
              </div>

              <div className="editorial-details">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <span>{item.description}</span>
              </div>

            </article>
          ))}

        </div>

      </section>

    </main>
  );
}

export default Editorials;

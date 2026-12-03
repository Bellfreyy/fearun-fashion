
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { models } from "./ModelsData";
import "./ModelDetail.css";

const articles = {
  luthien: {
    category: "PERFIL · PERSONALIDADES",
    title: "Luthien: entre páginas, passarelas e uma história escrita por ela mesma",
    subtitle:
      "Da adoção por uma das figuras mais influentes da moda à consagração como escritora e modelo, Luthien construiu uma trajetória que ultrapassa os limites de qualquer passarela.",
    sections: [
      {
        title: "Uma história que começou de novo",
        paragraphs: [
          "Tendo perdido os pais ainda muito jovem, Luthien encontrou em Rubram Luna muito mais do que uma oportunidade de recomeçar. A magnata da moda a acolheu e, com o passar dos anos, tornou-se sua verdadeira mãe.",
          "Foi nesse ambiente, cercada por criatividade, arte e pelo universo da alta-costura, que duas paixões ganharam ainda mais espaço em sua vida: os livros e as passarelas.",
          "Rubram não apenas lhe apresentou um mundo de possibilidades, mas também a incentivou a construir o próprio caminho. E Luthien fez exatamente isso."
        ]
      },
      {
        title: "Uma mulher de muitas páginas",
        paragraphs: [
          "Muito antes de se consolidar como um dos rostos mais reconhecidos da moda, Luthien já encontrava nas palavras uma maneira de expressar aquilo que nem sempre cabia em uma fotografia.",
          "Hoje, é uma escritora renomada no Reino de Lumara. Suas obras conquistaram reconhecimento, fazendo com que seu nome ultrapassasse os círculos da moda.",
          "Para ela, escrever e desfilar nunca foram caminhos opostos: são duas formas diferentes de contar histórias."
        ]
      },
      {
        title: "Entre rumores e a realeza",
        paragraphs: [
          "Nos corredores da alta sociedade de Lumara, há quem especule sobre um possível envolvimento entre Luthien e a princesa do reino.",
          "Os rumores despertam curiosidade, embora a modelo mantenha sua vida pessoal longe de declarações definitivas. Afinal, nem toda história precisa ser contada ao público."
        ]
      },
      {
        title: "Uma declaração que marcou a passarela",
        paragraphs: [
          "Aos 22 anos, durante seu segundo desfile, Luthien protagonizou um dos momentos mais significativos de sua trajetória pública: assumiu sua bissexualidade.",
          "O gesto representou mais do que uma revelação pessoal. Sua atitude ganhou força e passou a inspirar pessoas da comunidade LGBTQIAPN+.",
          "Desde então, Luthien tornou-se um símbolo de representatividade, lembrando que não existe uma única maneira de ocupar espaços, amar ou construir a própria identidade."
        ]
      },
      {
        title: "Entre amizade e pequenas catástrofes",
        paragraphs: [
          "Se existe alguém que conhece os lados mais espontâneos de Luthien, esse alguém é Bellmoon.",
          "Os dois se tornaram amigos ainda muito jovens, construindo uma relação que atravessou diferentes fases de suas vidas. Para Luthien, Bellmoon é seu melhor amigo — mesmo que essa amizade exija uma dose considerável de paciência.",
          "Ela frequentemente se vê dividida entre o carinho que sente por ele e a vontade quase irresistível de fazê-lo reconsiderar algumas de suas decisões, geralmente bastante inconsequentes.",
          "É uma amizade feita de confiança, implicâncias e uma cumplicidade que dispensa grandes explicações. Embora nem sempre concorde com as escolhas do amigo, dificilmente deixaria de estar ao seu lado."
        ]
      }
    ],
    quote:
      "Talvez sua maior conquista seja ter transformado uma história que começou com perdas em uma trajetória que ela mesma tem o prazer de escrever.",
    closing:
      "Entre os livros que escreve, as coleções que veste e os caminhos que escolhe percorrer, Luthien construiu uma identidade que não depende de um único título. E, se depender dela, ainda existem muitas páginas pela frente."
  },

  bellmoon: {
    category: "PERFIL · PERSONALIDADES",
    title: "Bellmoon: do caos ao palco",
    subtitle:
      "Herdeiro de uma fortuna, figura recorrente em escândalos e agora um dos nomes da música e da moda de Neverwinter. Bellmoon passou boa parte da vida tentando encontrar seu próprio caminho — mesmo quando parecia fazer questão de se perder.",
    sections: [
      {
        title: "Uma infância entre dois mundos",
        paragraphs: [
          "A história de Bellmoon nunca foi exatamente convencional. Filho de duas figuras determinadas a construir seus próprios impérios, ele cresceu em meio a uma rotina marcada por ausências, viagens e compromissos empresariais.",
          "Sua mãe, Heleonor Galanodel, abriu mão de seu lugar na linha sucessória de Lumara. Princesa por nascimento, acreditava que sua irmã, Elana, seria uma rainha muito melhor do que ela jamais poderia ser.",
          "Foi assim que conheceu Serlo Frey, herdeiro de uma família tradicionalmente ligada à fabricação de armamentos militares. Serlo também decidiu seguir um caminho diferente: recusou-se a assumir os negócios da família e, ao lado de Heleonor, fundou uma empresa própria de desenvolvimento.",
          "O empreendimento prosperou, e os dois construíram uma fortuna considerável. Mas toda fortuna cobra seu preço. E, naquela família, quem acabou pagando parte dele foi Bellmoon.",
          "Enquanto os pais viajavam e expandiam seus negócios, o menino crescia sob os cuidados de sua avó Jacira, antiga rainha de Lumara. Foi ela quem esteve presente durante boa parte de sua infância e adolescência.",
          "Com seu avô, Lenos D. Caos, a história sempre foi outra. A relação entre os dois nunca foi fácil."
        ]
      },
      {
        title: "Quando o luto encontrou o caos",
        paragraphs: [
          "A morte de Jacira marcou uma mudança profunda em sua vida.",
          "Sem a presença da avó, Bellmoon pareceu perder também uma das poucas referências capazes de mantê-lo com os pés no chão. O que veio depois foi uma sequência de episódios controversos, envolvendo as cidades de Neverwinter e Lumara.",
          "Seu nome passou a circular com frequência em conversas pouco elogiosas. Entre uma polêmica e outra, conseguiu até mesmo ser expulso de um bar em Lindri após agredir Nostromo, professor de História da Magia, que estava apresentando os arredores à própria filha.",
          "Definitivamente, não era o tipo de manchete que uma família tradicional gostaria de ver associada ao seu herdeiro."
        ]
      },
      {
        title: "Amizades que mudaram o rumo",
        paragraphs: [
          "Por trás das controvérsias, entretanto, havia pessoas que ainda acreditavam que Bellmoon poderia encontrar um caminho diferente.",
          "Uma delas era Luthien. Amigos desde muito jovens, os dois desenvolveram uma relação que resistiu às fases mais turbulentas de suas vidas.",
          "Luthien tornou-se uma das pessoas mais importantes para Bellmoon, e talvez a única com disposição suficiente para confrontá-lo sempre que suas decisões ultrapassavam os limites do bom senso.",
          "Ela nunca teve muito receio de puxar sua orelha — e, aparentemente, continua não tendo.",
          "Outra figura importante nessa trajetória foi Lumos, seu antigo amigo. Sua morte em um acidente de carro deixou uma marca profunda em Bellmoon e representa uma das perdas mais dolorosas de sua história.",
          "Entre a influência de Luthien e as lembranças de Lumos, Bellmoon começou, finalmente, a reorganizar a própria vida."
        ]
      },
      {
        title: "O herdeiro que escolheu o palco",
        paragraphs: [
          "Hoje, Bellmoon ocupa um lugar muito diferente daquele que costumava protagonizar manchetes controversas.",
          "Além de herdeiro da família Frey, ele construiu uma carreira como modelo e músico. Atualmente, é vocalista da banda Os Corvos, vivendo uma rotina que se aproxima bastante daquilo que muitos chamariam de vida de rockstar.",
          "Shows, música, moda e uma personalidade que dificilmente passa despercebida. Bellmoon parece ter encontrado no palco um espaço onde sua intensidade finalmente pode ser transformada em algo produtivo.",
          "Isso não significa, naturalmente, que tenha se tornado uma pessoa completamente disciplinada. Luthien continua exercendo uma espécie de supervisão informal sobre suas escolhas — para o bem dele e, possivelmente, para a própria tranquilidade de todos ao redor."
        ]
      },
      {
        title: "Um legado além do sobrenome",
        paragraphs: [
          "Talvez a transformação mais interessante de Bellmoon não esteja em sua carreira artística, mas naquilo que decidiu construir para outras pessoas.",
          "Ao longo dos últimos anos, ele criou organizações de caridade dedicadas ao auxílio de crianças em situação de necessidade.",
          "Mais recentemente, fundou uma escola gratuita de arte em Neverwinter, oferecendo a jovens a oportunidade de desenvolver suas habilidades e encontrar na expressão artística novas possibilidades para o futuro.",
          "É uma iniciativa que revela um lado pouco explorado de sua personalidade: o desejo de proporcionar a outras crianças oportunidades que nem sempre estiveram disponíveis para ele."
        ]
      }
    ],
    quote:
      "Seu sobrenome pode ter escrito o início de sua história, mas é Bellmoon quem decide como ela continua.",
    closing:
      "Entre a herança dos Frey, as lembranças de Jacira, a amizade de Luthien, a ausência de Lumos e a vida que construiu sobre os palcos, Bellmoon parece finalmente compreender que seu sobrenome não precisa determinar o destino que irá seguir. E, considerando seu histórico, provavelmente ainda teremos muito o que comentar."
  }
};

function ModelDetail() {
  const { slug } = useParams();
  const [activeIndex, setActiveIndex] = useState(0);

  const model = models.find((item) => item.slug === slug);

  if (!model) {
    return (
      <main className="model-detail">
        <h1>Modelo não encontrado</h1>
        <Link to="/models">Voltar para os modelos</Link>
      </main>
    );
  }

  const gallery = model.gallery || [];
  const article = articles[slug];

  const previousImage = () => {
    setActiveIndex((current) =>
      current === 0 ? gallery.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveIndex((current) =>
      current === gallery.length - 1 ? 0 : current + 1
    );
  };

  return (
    <main className="model-detail">
      <section className="model-detail-hero">
        <div className="model-detail-image">
          {model.image && (
            <img src={model.image} alt={model.name} />
          )}
        </div>

        <div className="model-detail-content">
          <p>{model.category}</p>
          <h1>{model.name}</h1>
          <span>{model.description}</span>
        </div>
      </section>

      {article && (
        <section className="model-article">
          <header className="model-article-header">
            <p>{article.category}</p>
            <h2>{article.title}</h2>
            <span>{article.subtitle}</span>
          </header>

          <div className="model-article-body">
            {article.sections.map((section, index) => (
              <article
                className="model-article-section"
                key={section.title}
              >
                <span className="article-section-number">
                  0{index + 1}
                </span>

                <h3>{section.title}</h3>

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}

                {index === 1 && (
                  <blockquote className="model-article-quote">
                    “Escrever e desfilar nunca foram caminhos opostos:
                    são duas formas diferentes de contar histórias.”
                  </blockquote>
                )}
              </article>
            ))}

            <div className="model-article-ending">
              <blockquote>{article.quote}</blockquote>
              <p>{article.closing}</p>
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="model-carousel-section">
          <div className="model-carousel-heading">
            <p>PORTFÓLIO</p>
            <h2>Galeria Editorial</h2>
          </div>

          <div className="model-carousel">
            <button
              onClick={previousImage}
              aria-label="Foto anterior"
              type="button"
            >
              ←
            </button>

            <div className="model-carousel-window">
              <div
                className="model-carousel-track"
                style={{
                  transform: `translateX(-${activeIndex * 400}px)`,
                }}
              >
                {gallery.map((image, index) => (
                  <div
                    className={`carousel-image ${
                      index === activeIndex ? "active" : ""
                    }`}
                    key={index}
                  >
                    <img
                      src={image}
                      alt={`${model.name} - fotografia ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextImage}
              aria-label="Próxima foto"
              type="button"
            >
              →
            </button>
          </div>

          <div className="model-carousel-counter">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(gallery.length).padStart(2, "0")}
          </div>
        </section>
      )}
    </main>
  );
}

export default ModelDetail;

import { cafes } from "@/data/Produtos";
import "./Cards.css";

export default function Cards() {
  return (
    <section className="cards-section">
      <h1 className="cards-title">Nosso Café</h1>

      <div className="cards-container">
        {cafes.map((product, index) => (
          <article key={index} className="card">
            <div className="card-image-wrapper">
              <img
                className="card-image"
                src={product.image}
                alt={`Café ${product.title}`}
              />
            </div>

            <div className="card-content">
              <h3 className="card-title">{product.title}</h3>
              <p className="card-description">{product.description}</p>

              <button className="card-button">
                Comprar : {product.price}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

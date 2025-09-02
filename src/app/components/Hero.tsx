import "./Hero.css"

export default function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">Seja Bem-vindo à</h1>
                <h2 className="hero-subtitle">Quintiliano´s Coffee</h2>
                <h2 className="hero-phrase">
                    O aroma perfeito para começar bem o dia!
                </h2>
                <p className="hero-description">
                    Aqui você encontra cafés especiais, bebidas geladas,
                    salgados fresquinhos e doces irresistíveis.
                    Tudo preparado com carinho para tornar seu momento único.
                </p>
            </div>
        </section>
    );
}

import { Link } from "react-router";

function Home() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p className="eyebrow">WordPress Headless + React</p>

                <h1 className="page-title">Blog Headless</h1>

                <p className="page-text">
                    Frontend React che legge gli articoli da un sito WordPress
                    tramite REST API e li mostra con routing lato client.
                </p>

                <Link className="post-read-more" to="/blog">
                    Vai al blog →
                </Link>
            </div>
        </section>
    );
}

export default Home;
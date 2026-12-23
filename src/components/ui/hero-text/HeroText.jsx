import './HeroText.scss';

function HeroText({ header, tagline }) {
    // Create a simple hero text component
    return (
        <section className="hero-text">
            <h1 id="header">{header}</h1>
            <p id="tagline">{tagline}</p>
        </section>
    );
}

export default HeroText;
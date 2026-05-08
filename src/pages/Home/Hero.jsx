import "./Hero.css";

const Hero = () => {
    return (
        <div className="hero-container">
            <h2 className="heroTitle">Summer Collection 2026</h2>
            <p className="hero-subtitle">
                Discover the latest trends in fashion. Shop our exclusive collection with up to 50% off on selected items.
            </p>
            <div className="hero-buttons">
                <button className="hero-btn">Shop Now &rarr;</button>
                <button className="hero-btn">View Collections</button>
            </div>
        </div>
    );
}

export default Hero;
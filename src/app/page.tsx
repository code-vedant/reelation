import ArcGallery from "./components/ArcGallary"; // adjust path if needed

const features = [
  {
    title: "Discover creators",
    description: "Find people, ideas, and videos that match what you're into.",
  },
  {
    title: "Get closer",
    description:
      "Subscribe to your favorite creators and unlock what happens beyond the feed.",
  },
  {
    title: "Build your circle",
    description:
      "Create a community around your work, your interests, and your people.",
  },
];

const creatorCards = [
  { name: "The visual journal", category: "Art & design", tone: "sand" },
  { name: "Beyond the frame", category: "Photography", tone: "olive" },
  { name: "Sound & stories", category: "Music", tone: "clay" },
  { name: "Made of motion", category: "Creativity", tone: "cream" },
];

/*
 * Several DISTINCT sources so no two neighbouring cards look the same.
 * These are small, hotlink-friendly clips. For production, drop your own
 * short .mp4 files into /public/videos and use "/videos/clip-1.mp4" etc.
 */
const sampleVideos = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://media.w3.org/2010/05/sintel/trailer.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <div className="nav-links">
          <a href="#discover">Discover</a>
          <a href="#creators">Creators</a>
          <a href="#communities">Communities</a>
        </div>

        <a href="#" className="brand">
          circl<span>$</span>
        </a>

        <div className="nav-actions">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="/login" className="nav-cta">
            Get started <span>↗</span>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="discover">
        <div className="hero-copy">
          <h1>
            <span className="serif">Find your people.</span>
            <strong>Stay for the content.</strong>
          </h1>
          <p className="hero-description">
            Discover creators, unlock exclusive videos, and build communities
            around everything you love.
          </p>

          <div className="hero-actions">
            <a href="/signup" className="primary-button">
              Explore circl$ <span className="btn-arrow">↗</span>
            </a>
            <a href="#about" className="text-link">
              Discover how it works
            </a>
          </div>
        </div>

        <ArcGallery videos={sampleVideos} />

        <div className="feature-strip">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="manifesto" id="about">
        <h2>
          Your interests deserve <span>a place of their own.</span>
        </h2>
        <p>
          The internet introduced us to everyone. circl$ helps you find your
          people, support the creators you love, and make meaningful connections
          through content.
        </p>
      </section>

      {/* BENTO GRID */}
      <section className="creator-section" id="creators">
        <div className="creator-grid">
          <div className="creator-tile tile-large">
            <video src={sampleVideos[1]} autoPlay muted loop playsInline />
            <div className="tile-overlay" />
            <div className="tile-content">
              <h3>Find something worth following.</h3>
              <p>Explore creators and videos picked around your interests.</p>
            </div>
          </div>

          <div className="creator-tile tile-small">
            <div className="tile-content">
              <h3>Closer to the creators you love.</h3>
              <p>Subscribe to unlock exclusive videos.</p>
            </div>
          </div>

          <div className="creator-tile tile-medium">
            <div className="tile-content">
              <h3>Make it your circle.</h3>
              <p>Find a community that shares your interests.</p>
            </div>
          </div>

          <div className="creator-tile tile-wide">
            <div className="tile-content">
              <h3>Great communities make us stay.</h3>
              <p>Good content brings us together. Create, connect, belong.</p>
            </div>
            <div className="tile-media">
              <video src={sampleVideos[3]} autoPlay muted loop playsInline />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="creator-categories" id="communities">
        <div className="section-heading">
          <h2>Find your kind of circle.</h2>
        </div>

        <div className="category-grid">
          {creatorCards.map((card, index) => (
            <a
              href="/explore"
              className={`category-card ${card.tone}`}
              key={card.name}
            >
              <video
                src={sampleVideos[(index + 2) % sampleVideos.length]}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="category-overlay" />

              <span className="category-top">{card.category}</span>

              <div className="category-bottom">
                <h3>{card.name}</h3>
                <span className="category-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta" id="contact">
        <h2>
          Don't just scroll. <span>Find your people.</span>
        </h2>
        <a href="/signup" className="primary-button">
          Get started for free <span className="btn-arrow">↗</span>
        </a>
      </section>

      <footer className="footer">
        <a href="#" className="brand">
          circl<span>$</span>
        </a>
        <p>Made for creators. Built for connection.</p>
        <div>
          <a href="#about">About</a>
          <a href="#creators">Creators</a>
          <a href="#contact">Contact</a>
        </div>
        <span className="copyright">© 2026 circl$</span>
      </footer>
    </main>
  );
}
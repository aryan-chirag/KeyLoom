function App() {
  return (
    <main className="app">
      <header className="app-header">
        <a className="brand" href="/">
          keyloom<span>.</span>
        </a>

        <span className="header-label">TOUCH TYPING STUDIO</span>
      </header>

      <section className="hero">
        <span className="eyebrow">YOUR TYPING JOURNEY STARTS HERE</span>

        <h1>
          Learn.
          <br />
          Adapt.
          <br />
          <span>Master.</span>
        </h1>

        <p>
          Build proper typing technique, develop accuracy, and
          discover what your fingers are capable of.
        </p>

        <button className="start-button" type="button">
          Begin your journey <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer className="app-footer">
        <span>KEYLOOM</span>
        <span>BUILT FOR BETTER TYPING.</span>
      </footer>
    </main>
  );
}

export default App;
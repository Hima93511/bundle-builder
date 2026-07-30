import "./styles/globals.css";
import Builder from "./components/builder/Builder";
import ReviewPanel from "./components/review/ReviewPanel";

function App() {
  return (
    <div className="container">
      <header className="page-header">
        <div>
          <p className="eyebrow">Let's get started</p>
          <h1>Bundle Builder</h1>
        </div>
      </header>

      <main className="app-layout">
        <section className="builder-column">
          <Builder />
        </section>

        <aside className="review-column">
          <ReviewPanel />
        </aside>
      </main>
    </div>
  );
}

export default App;

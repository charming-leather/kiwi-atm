
import './App.css'

/**
 * Main application component.
 *
 * This is the entry point for the KIWI ATM user interface.
 * ATM components and banking features will be integrated here
 * as development progresses.
 */
function App() {
  return (
    <main className="app">
      <section className="welcome">
        <p className="welcome__eyebrow">INTERACTIVE BANKING SIMULATION</p>

        <h1>KIWI ATM</h1>

        <p className="welcome__description">
          Your banking experience is being prepared.
        </p>

        <span className="welcome__status">
          Application foundation ready
        </span>
      </section>
    </main>
  )
}

export default App

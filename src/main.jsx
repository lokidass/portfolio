import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Hero from './Hero'
import { Work, Panel } from './DeviceLab'
import '../style.css'

function Header() {
  return (
    <header>
      <nav>
        <a className="brand" href="#home" aria-label="Lokesh Chaudhary home">
          <b>LC</b>Lokesh Chaudhary
        </a>
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact ↗</a>
      </nav>
    </header>
  )
}

function About() {
  return (
    <>
      <section id="about">
        <div>
          <small>About me</small>
          <h2>Hi, I’m Lokesh.</h2>
        </div>
        <div>
          <p>
            I’m a backend developer who also works with embedded systems and
            IoT. I like building the connection between a physical device and
            the software that uses it.
          </p>
          <p>
            Take a temperature sensor. I’m interested in how it gets a reliable
            reading, how the backend handles missing data, and how an app knows
            when that reading is out of date.
          </p>
          <a className="cta" href="https://github.com/lokidass">
            Explore my GitHub ↗
          </a>
        </div>
      </section>
      <section id="contact">
        <h2>Let’s work together.</h2>
        <a href="mailto:chaudharylokesh53284@gmail.com">
          chaudharylokesh53284@gmail.com ↗
        </a>
      </section>
    </>
  )
}

function App() {
  const [panel, setPanel] = useState(null)
  const [device, setDevice] = useState({
    led: false,
    readings: [24.6],
    samples: 1,
  })

  return (
    <>
      <Header />
      <main id="home">
        <Hero open={setPanel} />
        <Work device={device} open={setPanel} />
        <About />
      </main>
      <footer>
        © Lokesh Chaudhary <a href="#home">Back to top ↑</a>
      </footer>
      {panel && (
        <Panel
          name={panel}
          open={setPanel}
          device={device}
          update={setDevice}
        />
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

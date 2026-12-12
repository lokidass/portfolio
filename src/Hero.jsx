import { useEffect, useRef } from 'react'

export default function Hero({ open }) {
  const art = useRef(null)
  const animation = useRef({ split: 50, target: 50, frame: 0, time: 0 })

  useEffect(() => () => cancelAnimationFrame(animation.current.frame), [])

  function setSplit(value) {
    const state = animation.current
    state.target = value
    if (state.frame) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    state.time = performance.now()
    function tick(time) {
      const elapsed = Math.max(0, time - state.time)
      state.time = time
      state.split +=
        (state.target - state.split) * (1 - Math.exp(-elapsed / 65))
      if (reduced || Math.abs(state.target - state.split) < 0.03)
        state.split = state.target
      art.current.style.setProperty('--split', state.split + '%')
      state.frame =
        state.split === state.target ? 0 : requestAnimationFrame(tick)
    }
    state.frame = requestAnimationFrame(tick)
  }

  function reveal(event) {
    const bounds = art.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    setSplit(x >= 0.99 ? 0 : x <= 0.01 ? 100 : 100 * (1 - x))
  }

  const reset = () => setSplit(50)
  return (
    <section className="hero" aria-labelledby="intro-title">
      <div className="intro">
        <div className="specialties">
          <button
            data-panel="backend"
            onClick={() => open('backend')}
            onPointerEnter={() => setSplit(100)}
            onPointerLeave={reset}
          >
            Backend developer
          </button>{' '}
          <span>/</span>{' '}
          <button
            data-panel="iot"
            onClick={() => open('iot')}
            onPointerEnter={() => setSplit(0)}
            onPointerLeave={reset}
          >
            Embedded &amp; IoT
          </button>
        </div>
        <h1 id="intro-title">
          Lokesh
          <br />
          Chaudhary<span>.</span>
        </h1>
        <p>
          I build APIs and backend services that connect physical devices to web
          applications.
        </p>
        <div className="actions">
          <a href="#work">View my work ↓</a>
          <a href="#contact">Get in touch ↗</a>
        </div>
      </div>
      <div
        className="art"
        ref={art}
        onPointerEnter={reveal}
        onPointerMove={reveal}
        onPointerLeave={reset}
        onPointerCancel={reset}
      >
        <img
          className="human"
          src="portrait.jpg"
          alt="Lokesh with backend servers on the left and robotic circuitry on the right"
        />
        <img className="servers" src="backend.png" alt="" />
        <img className="robot" src="cyborg.png" alt="" />
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'

const panels = {
  backend: [
    'Backend development',
    'I design APIs around the data an application needs. In this simulation, one endpoint returns the latest sensor reading and LED state together.',
    'Inspect the API',
    'api',
  ],
  iot: [
    'Embedded systems & IoT',
    'I work with digital outputs and sensor readings. Try changing a simulated GPIO pin and see how the device reports its state.',
    'Try the controller',
    'board',
  ],
  api: [
    'Device API',
    'Read the current state of the simulated device. Changes made in the other demos appear here.',
    'GET /api/devices/01',
  ],
  board: [
    'LED controller',
    'Set a simulated ESP32 output pin high or low. The LED and device API share the same state.',
    'Toggle LED',
  ],
  sensor: [
    'Sensor monitor',
    'Take a simulated temperature reading. The monitor keeps the last ten samples for this session.',
    'Read sensor',
  ],
}

function Board({ led }) {
  return (
    <g transform="rotate(-13 160 90)">
      <rect
        x="54"
        y="29"
        width="212"
        height="122"
        rx="9"
        fill="#0c242b"
        stroke="#69cab2"
      />
      {[41, 139].map((y) => (
        <g key={y}>
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} transform={`translate(${70 + i * 12} 0)`}>
              <circle cy={y} r="3" stroke="#f4c478" strokeWidth="2" />
              <path stroke="#29665f" d={`M0 ${y}V90`} />
            </g>
          ))}
        </g>
      ))}
      <rect x="44" y="69" width="42" height="42" fill="#ddd" />
      <rect x="135" y="53" width="84" height="74" fill="#b3c6c5" />
      <text x="147" y="96" fontFamily="monospace" fill="#32444b" fontSize="19">
        ESP32
      </text>
      <path
        stroke="#ecbf71"
        fill="none"
        strokeWidth="3"
        d="M224 63h26v9h-20v9h20v9h-20v9h20v9h-20v9h22"
      />
      <circle cx="108" cy="73" r="5" fill={led ? '#5affae' : '#614742'} />
      <rect x="99" y="94" width="19" height="19" fill="#677" />
    </g>
  )
}

export function Work({ device, open }) {
  const { readings } = device
  const line =
    readings.length === 1
      ? 'M0 66 L20 54 33 57 59 29 77 40 91 30 107 46 126 28 140 36 165 11 182 26 195 21 212 39 230 32 243 40 267 14 280 23 300 7'
      : 'M' +
        readings
          .map((v, i) =>
            [(300 * i) / (readings.length - 1), 75 - (v - 22) * 14].join(' '),
          )
          .join(' L')
  return (
    <section id="work">
      <div className="section-heading">
        <div>
          <small>Featured work</small>
          <h2>Connected device lab</h2>
        </div>
        <p>
          Explore one simulated device from three angles. Toggle its LED or
          sample the temperature, then check the API response.
        </p>
      </div>
      <div className="grid">
        <button data-panel="api" onClick={() => open('api')}>
          <div className="preview terminal">
            <i>● ● ●</i>
            <br />
            <strong>GET</strong> /api/devices/01
            <br />
            <span>200 OK</span>
            <br />
            &#123;
            <br /> &nbsp; "name": "Sensor 01",
            <br /> &nbsp; "online": <strong>true</strong>
            <br />
            &#125;
          </div>
          Device API <small>REST · JSON</small>
        </button>
        <button data-panel="board" onClick={() => open('board')}>
          <div className="preview board">
            <svg viewBox="0 0 320 180" id="pcb">
              <Board led={device.led} />
            </svg>
          </div>
          LED controller <small>ESP32 · GPIO</small>
        </button>
        <button data-panel="sensor" onClick={() => open('sensor')}>
          <div className="preview chart">
            Temperature <b>{readings.at(-1).toFixed(1)}°C</b>
            <svg viewBox="0 0 300 80">
              <path d={line + ' V80 H0 Z'} fill="#ffffff22" />
              <path d={line} fill="none" stroke="white" strokeWidth="2" />
            </svg>
          </div>
          Sensor monitor <small>IoT · Temperature</small>
        </button>
      </div>
    </section>
  )
}

export function Panel({ name, open, device, update }) {
  const dialog = useRef(null)
  const action = useRef(null)
  const [requested, setRequested] = useState(false)
  const [title, description, label, next] = panels[name]
  const { led, readings, samples } = device
  const temperatureC = readings.at(-1)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => {
    action.current.focus()
  }, [name])

  function run() {
    if (next) return open(next)
    if (name === 'board') update({ ...device, led: !led })
    if (name === 'sensor') {
      const value = Number((22 + Math.random() * 5).toFixed(1))
      update({
        ...device,
        readings: [...readings, value].slice(-10),
        samples: samples + 1,
      })
    }
    setRequested(true)
  }

  function status() {
    if (name === 'board') return led ? '● LED on · HIGH' : '○ LED off · LOW'
    if (name === 'sensor') {
      return `Sample ${samples} · ${temperatureC.toFixed(1)} °C\nRecent readings (°C)\n${readings.join(' / ')}`
    }
    if (!requested) return 'Ready for request'
    const response = {
      id: '01',
      name: 'Sensor 01',
      online: true,
      led,
      temperatureC,
      samples,
    }
    return '200 OK\n' + JSON.stringify(response, null, 2)
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="panel-title"
      onClose={() => open(null)}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <button
        id="close"
        aria-label="Close"
        onClick={() => dialog.current.close()}
      >
        ×
      </button>
      <article>
        <small>{next ? 'Specialty' : 'Device simulation'}</small>
        <h2 id="panel-title">{title}</h2>
        <p>{description}</p>
        <button
          ref={action}
          onClick={run}
          aria-pressed={name === 'board' ? led : undefined}
        >
          {label}
        </button>
        {!next && <pre aria-live="polite">{status()}</pre>}
      </article>
    </dialog>
  )
}

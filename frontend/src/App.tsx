/**
 * KIWI ATM - Main Application Component
 *
 * This file contains the main ATM interface and manages
 * the application's screens, user interactions and UI state.
 *
 * It coordinates the ATM card insertion, PIN authentication,
 * service selection and interactions with the ATM interface.
 */


/**
 * KIWI ATM - Main Application Component
 *
 * This file contains the main ATM interface and manages
 * the application's screens, user interactions and UI state.
 *
 * It coordinates the ATM card insertion, PIN authentication,
 * service selection and interactions with the ATM interface.
 */

import { useState } from 'react'
import type { PointerEvent } from 'react'
import { playSound } from './services/soundManager'
import './App.css'

type Screen = 'welcome' | 'pin' | 'menu'

const services = [
  { icon: '↗', label: 'Withdraw Cash' },
  { icon: '↙', label: 'Deposit Cash' },
  { icon: '▣', label: 'Check Balance' },
  { icon: '▤', label: 'Mini Statement' },
  { icon: '⇄', label: 'Transfer Funds' },
  { icon: '⌑', label: 'Change PIN' },
]

function formatMoney(amount: number) {
  return amount.toLocaleString('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
  })
}

function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [pin, setPin] = useState('')
  const [message, setMessage] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [cardInserted, setCardInserted] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [walletOpen, setWalletOpen] = useState(false)
  const [walletCash] = useState(1500)
  const [balance] = useState(8450)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [soundVolume, setSoundVolume] = useState(35)
  function playAtmSound(sound: Parameters<typeof playSound>[0]) {
     if (!soundEnabled) return
     
     playSound(sound, soundVolume / 100)
    }

  function insertCard() {
    playAtmSound('cardInsert')

    setCardInserted(true)
    setPin('')
    setMessage('')
    setScreen('pin')
    setDragging(false)
    setDragOffset({ x: 0, y: 0 })
  }

  function ejectCard() {
    playAtmSound('cardInsert')

    setCardInserted(false)
    setPin('')
    setMessage('')
    setAttempts(0)
    setDragging(false)
    setDragOffset({ x: 0, y: 0 })
    setScreen('welcome')
  }

  function handleCardPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (screen !== 'welcome') return

    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function handleCardPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return

    setDragOffset((current) => ({
      x: current.x + event.movementX,
      y: current.y + event.movementY,
    }))
  }

  function handleCardPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return

    setDragging(false)

    const cardSlot = document.querySelector<HTMLElement>('[data-card-slot]')
    const slotBounds = cardSlot?.getBoundingClientRect()

    const droppedOnSlot =
      slotBounds !== undefined &&
      event.clientX >= slotBounds.left &&
      event.clientX <= slotBounds.right &&
      event.clientY >= slotBounds.top &&
      event.clientY <= slotBounds.bottom

    if (droppedOnSlot) {
      insertCard()
    } else {
      setDragOffset({ x: 0, y: 0 })
    }
  }

  function addDigit(digit: string) {
  if (pin.length >= 4 || attempts >= 3) return

  playAtmSound('keypad')
  setPin((current) => current + digit)
  setMessage('')
}

  function clearPin() {
  if (pin.length > 0) {
    playAtmSound('button')
  }

  setPin('')
  setMessage('')
}

  function removeDigit() {
  if (pin.length > 0) {
    playAtmSound('button')
  }

  setPin((current) => current.slice(0, -1))
  setMessage('')
}

  function submitPin() {
  if (pin.length !== 4) {
    playAtmSound('error')
    setMessage('Please enter all 4 digits.')
    return
  }

  if (pin === '1234') {
    playAtmSound('success')
    setMessage('')
    setScreen('menu')
    return
  }

  playAtmSound('error')

  const nextAttempts = attempts + 1
  setAttempts(nextAttempts)
  setPin('')

  if (nextAttempts >= 3) {
    setMessage('Too many incorrect attempts. Your card is locked.')
  } else {
    setMessage(
      `Incorrect PIN. ${3 - nextAttempts} attempt(s) remaining.`,
    )
  }
}

  function selectService(label: string) {
  playAtmSound('selection')
  setMessage(`${label} will be available in the next development stage.`)
}

  function renderKeypad() {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

    return (
      <div className="keypad">
        {digits.map((digit) => (
          <button
            className="keypad__button"
            key={digit}
            onClick={() => addDigit(digit)}
            disabled={attempts >= 3}
          >
            {digit}
          </button>
        ))}

        <button className="keypad__button keypad__utility" onClick={clearPin}>
          Clear
        </button>

        <button
          className="keypad__button"
          onClick={() => addDigit('0')}
          disabled={attempts >= 3}
        >
          0
        </button>

        <button
          className="keypad__button keypad__utility"
          onClick={removeDigit}
        >
          ←
        </button>
      </div>
    )
  }

  function renderDebitCard(mini = false) {
    return (
      <div
        className={`debit-card ${mini ? 'debit-card--mini' : ''} ${
          dragging ? 'debit-card--dragging' : ''
        }`}
        onPointerDown={handleCardPointerDown}
        onPointerMove={handleCardPointerMove}
        onPointerUp={handleCardPointerUp}
        style={
          !mini && screen === 'welcome'
            ? {
                transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(-8deg)`,
              }
            : undefined
        }
      >
        <strong>KIWI</strong>
        <span className="debit-card__chip" />
        <small>•••• 4821</small>
        <em>DEBIT</em>
      </div>
    )
  }

  function renderScreen() {
    if (screen === 'welcome') {
      return (
        <div className="screen-content welcome-screen">
          <div className="welcome-screen__copy">
            <p className="eyebrow">24 / 7 SELF-SERVICE BANKING</p>

            <h1>Welcome to KIWI</h1>

            <p className="screen-subtitle">
              Your bank. Your convenience.
            </p>

            <p className="welcome-description">
              Access your account securely and enjoy convenient banking
              whenever you need it.
            </p>

            <button className="primary-button" onClick={insertCard}>
              Insert Card to Begin <span>→</span>
            </button>

            <div className="welcome-security">
              <span>●</span>
              Secure banking · Available anytime
            </div>
          </div>

          <div className="card-display">
            <span className="eyebrow">YOUR KIWI DEBIT CARD</span>

            <div className={`card-stage ${dragging ? 'card-stage--dragging' : ''}`}>
              {renderDebitCard()}

              <span className="card-guide-finger" aria-hidden="true">
                <svg viewBox="0 0 64 64" className="finger-cursor">
                  <path
                    d="M23 30V12a6 6 0 0 1 12 0v15-5a5 5 0 0 1 10 0v8-3a5 5 0 0 1 10 0v13c0 13-8 21-21 21h-2c-8 0-13-4-17-10L7 39a6 6 0 0 1 9-8l7 7Z"
                    fill="#fff"
                    stroke="#53645a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <div className="card-guidance">
              <strong>DRAG CARD TO READER</strong>
              <span>Move your card to the card insertion slot below.</span>
            </div>
          </div>
        </div>
      )
    }

    if (screen === 'pin') {
      return (
        <div className="screen-content pin-screen">
          <div className="pin-screen__card">
            {renderDebitCard(true)}

            <p className="security-note">
              Keep your PIN private. Never share it, and cover the keypad
              when you type.
            </p>

            <p className="demo-pin">DEMO PIN: 1234</p>
          </div>

          <div className="pin-screen__entry">
            <h2>Enter Your PIN</h2>

            <div className="pin-dots" aria-label={`${pin.length} digits entered`}>
              {[0, 1, 2, 3].map((index) => (
                <span key={index}>{index < pin.length ? '●' : '○'}</span>
              ))}
            </div>

            <p className={`screen-message ${message ? 'screen-message--error' : ''}`}>
              {message || 'Please enter your four-digit PIN.'}
            </p>

            {renderKeypad()}

            <div className="screen-actions">
              <button className="secondary-button" onClick={clearPin}>
                Clear
              </button>

              <button className="danger-button" onClick={ejectCard}>
                Cancel
              </button>

              <button
                className="primary-button"
                onClick={submitPin}
                disabled={attempts >= 3}
              >
                Enter
              </button>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="screen-content menu-screen">
        <h2>Welcome to KIWI Banking</h2>
        <p className="screen-subtitle">What would you like to do today?</p>

        <div className="service-grid">
          {services.map((service) => (
            <button
              className="service-button"
              key={service.label}
              onClick={() => selectService(service.label)}
            >
              <span className="service-button__icon">{service.icon}</span>
              <span>{service.label}</span>
            </button>
          ))}
        </div>

        <p className="screen-message">{message}</p>

        <button className="danger-button" onClick={ejectCard}>
          Finish & Eject Card
        </button>
      </div>
    )
  }

  return (
    <main className="app">
      <div className="atm-layout">
        <section className="atm">
          <header className="atm-header">
            <span>KIWI ATM</span>
            <span className={`status-led ${cardInserted ? 'status-led--active' : ''}`} />
          </header>

          <div className="screen-bezel">
            <div className="atm-screen">
              <div className="screen-header">
                <span className="screen-logo">
                  <i>//</i> <strong>KIWI</strong> ATM
                </span>

                <span>Self-service banking</span>
                <span>Secure session</span>
              </div>

              {renderScreen()}

              <div className="screen-footer">
                <span>KIWI ATM / ZA</span>
                <span>Secure banking, anytime.</span>
                <span>
                  {screen === 'welcome' ? '01' : screen === 'pin' ? '02' : '03'} / 12
                </span>
              </div>
            </div>
          </div>

          <div className="atm-slots">
            <div className="atm-slot">
              <label>CASH DISPENSER</label>
              <div className="slot-hole" />
            </div>

            <div className="atm-slot">
              <label>RECEIPT PRINTER</label>
              <div className="slot-hole" />
            </div>

            <div className="atm-slot">
              <label>
                CARD INSERTION
                <span className={`status-led ${cardInserted ? 'status-led--active' : ''}`} />
              </label>

              <div className="slot-hole" data-card-slot>
                {cardInserted && <span className="inserted-card-indicator" />}
              </div>
            </div>
          </div>

          <footer className="atm-footer">
            <span>KIWI · ZA</span>

            <div className="sound-controls">
              <button
                className="sound-toggle"
                type="button"
                onClick={() => setSoundEnabled((enabled) => !enabled)}
                aria-label={soundEnabled ? 'Turn sounds off' : 'Turn sounds on'}
                title={soundEnabled ? 'Turn sounds off' : 'Turn sounds on'}
              >
                {soundEnabled ? '♫ Sound ON' : '♫ Sound OFF'}
              </button>

              <input
                className="sound-volume"
                type="range"
                min="0"
                max="100"
                value={soundVolume}
                onChange={(event) => setSoundVolume(Number(event.target.value))}
                aria-label="Sound volume"
                disabled={!soundEnabled}
              />
            </div>

            <span className="footer-detail" />
          </footer>
        </section>

        <aside className="atm-sidebar">
          <button
            className={`wallet-panel ${walletOpen ? 'wallet-panel--open' : ''}`}
            onClick={() => setWalletOpen((open) => !open)}
          >
            <span className="wallet-icon">▱</span>
            <strong>My wallet</strong>
            <small>Click to see your cash</small>

            {walletOpen && (
              <span className="wallet-details">
                <small>Cash in wallet</small>
                <strong>{formatMoney(walletCash)}</strong>
                <span className="wallet-notes">▰ ▰ ▰ ▰</span>
              </span>
            )}
          </button>

          <div className="receipt-panel">
            <strong>Receipt tray</strong>
            <small>Receipts slide in here</small>

            <div className="receipt-placeholder">
              Your receipts will appear here.
            </div>
          </div>

          <div className="account-panel">
            <small>DEMO ACCOUNT BALANCE</small>
            <strong>{formatMoney(balance)}</strong>
            <span>Cheque account •• 4821</span>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default App

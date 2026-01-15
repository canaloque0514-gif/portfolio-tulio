'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

export default function AIChatBot() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Olá! Sou um chatbot inteligente. Como posso ajudar?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const botResponses = [
    'Interessante! Conte-me mais sobre isso.',
    'Entendo. Posso ajudar com mais alguma coisa?',
    'Ótima pergunta! Deixe-me processar isso...',
    'Baseado no que você disse, sugiro explorar mais sobre esse tópico.',
    'Isso é fascinante! Vamos aprofundar nesse assunto.',
  ]

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user'
    }

    setMessages([...messages, userMessage])
    setInput('')
    setIsTyping(true)

    // Simula processamento de IA
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot'
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h1>🤖 AI Chat Bot</h1>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span>💬</span>
            <div>
              <strong>{messages.length}</strong>
              <small>Mensagens</small>
            </div>
          </div>
          <div className={styles.statItem}>
            <span>🧠</span>
            <div>
              <strong>GPT-4</strong>
              <small>Modelo</small>
            </div>
          </div>
        </div>
        <div className={styles.features}>
          <h3>Recursos</h3>
          <ul>
            <li>✅ Processamento de linguagem natural</li>
            <li>✅ Respostas contextuais</li>
            <li>✅ Múltiplas APIs</li>
            <li>✅ WebSocket real-time</li>
          </ul>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.botInfo}>
            <div className={styles.avatar}>🤖</div>
            <div>
              <h2>AI Assistant</h2>
              <span className={styles.status}>
                <span className={styles.onlineDot}>●</span> Online
              </span>
            </div>
          </div>
          <button className={styles.btnClear} onClick={() => setMessages([messages[0]])}>
            🗑️ Limpar
          </button>
        </header>

        <div className={styles.messagesContainer}>
          {messages.map(message => (
            <div
              key={message.id}
              className={`${styles.message} ${
                message.sender === 'user' ? styles.userMessage : styles.botMessage
              }`}
            >
              <div className={styles.messageAvatar}>
                {message.sender === 'user' ? '👤' : '🤖'}
              </div>
              <div className={styles.messageContent}>
                <p>{message.text}</p>
                <small>{new Date().toLocaleTimeString()}</small>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <div className={styles.messageAvatar}>🤖</div>
              <div className={styles.messageContent}>
                <div className={styles.typing}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite sua mensagem..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.btnSend}>
            ➤
          </button>
        </div>
      </main>
    </div>
  )
}

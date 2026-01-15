'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aqui você pode adicionar a lógica de envio
    console.log('Form submitted:', formData)
    alert('Mensagem enviada! Entrarei em contato em breve.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contato" className={styles.contact}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Vamos Conversar?
        </motion.h2>
        <div className={styles.content}>
          <motion.div
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Entre em Contato</h3>
            <p>Estou sempre aberto a novos projetos e oportunidades. Vamos criar algo incrível juntos!</p>
            <div className={styles.contactLinks}>
              <a href="mailto:tulio@example.com" className={styles.contactLink}>
                <span>📧</span>
                <span>tulio@example.com</span>
              </a>
              <a href="https://github.com/tulio" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span>💻</span>
                <span>github.com/tulio</span>
              </a>
              <a href="https://linkedin.com/in/tulio" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span>💼</span>
                <span>linkedin.com/in/tulio</span>
              </a>
            </div>
          </motion.div>
          <motion.form
            className={styles.contactForm}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={styles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="Seu Nome"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="email"
                name="email"
                placeholder="Seu Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <textarea
                name="message"
                placeholder="Sua Mensagem"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <motion.button
              type="submit"
              className={styles.submitBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Enviar Mensagem
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

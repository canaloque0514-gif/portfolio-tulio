'use client'

import { motion } from 'framer-motion'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'João Silva',
      role: 'CEO, Tech Solutions',
      text: 'Tulio entregou um trabalho excepcional. Sua habilidade técnica e profissionalismo são impressionantes para alguém tão jovem.',
      rating: 5
    },
    {
      name: 'Maria Santos',
      role: 'Product Manager',
      text: 'Trabalhar com o Tulio foi uma experiência incrível. Ele entende perfeitamente as necessidades do projeto e entrega com qualidade.',
      rating: 5
    },
    {
      name: 'Pedro Costa',
      role: 'Founder, StartupX',
      text: 'Desenvolvedor talentoso e dedicado. Recomendo fortemente seus serviços para qualquer projeto web.',
      rating: 5
    }
  ]

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Depoimentos
        </motion.h2>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className={styles.testimonialCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className={styles.stars}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.author}>
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

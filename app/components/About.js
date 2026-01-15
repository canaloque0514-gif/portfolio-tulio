'use client'

import { motion } from 'framer-motion'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="sobre" className={styles.about}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Sobre Mim
        </motion.h2>
        <div className={styles.content}>
          <motion.div
            className={styles.textContent}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p>
              Desenvolvedor Full Stack apaixonado por tecnologia e inovação. Aos 17 anos, 
              já domino tanto o front-end quanto o back-end, criando soluções completas e eficientes.
            </p>
            <p>
              Minha jornada começou aos 14 anos, quando escrevi minha primeira linha de código. 
              Desde então, venho me dedicando a aprender novas tecnologias e aprimorar minhas habilidades.
            </p>
            <p>
              Especializado em criar experiências web modernas, responsivas e performáticas. 
              Sempre em busca de novos desafios e aprendizados constantes no mundo do desenvolvimento.
            </p>
          </motion.div>
          <motion.div
            className={styles.imageContent}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className={styles.imagePlaceholder}>
              <div className={styles.codeSnippet}>
                <span className={styles.comment}>// Desenvolvedor Full Stack</span>
                <span className={styles.keyword}>const</span> <span className={styles.variable}>tulio</span> = {'{'}<br/>
                &nbsp;&nbsp;<span className={styles.property}>idade</span>: <span className={styles.number}>17</span>,<br/>
                &nbsp;&nbsp;<span className={styles.property}>stack</span>: [<span className={styles.string}>'React'</span>, <span className={styles.string}>'Next.js'</span>, <span className={styles.string}>'Node'</span>],<br/>
                &nbsp;&nbsp;<span className={styles.property}>passion</span>: <span className={styles.string}>'Code'</span><br/>
                {'}'};
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

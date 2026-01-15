'use client'

import { motion } from 'framer-motion'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.floatingShapes}>
        <motion.div
          className={`${styles.shape} ${styles.shape1}`}
          animate={{
            y: [0, 50, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className={`${styles.shape} ${styles.shape2}`}
          animate={{
            y: [0, -50, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Tulio
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Full Stack Developer
        </motion.p>
        <motion.p
          className={styles.age}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          17 anos | Criando experiências digitais
        </motion.p>

        <motion.div
          className={styles.ctaButtons}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <a href="#projetos" className={`${styles.btn} ${styles.btnPrimary}`}>
            Ver Projetos
          </a>
          <a href="#contato" className={`${styles.btn} ${styles.btnSecondary}`}>
            Contato
          </a>
        </motion.div>

        <motion.div
          className={styles.socialLinks}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <a href="https://github.com/tulio" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
            GH
          </a>
          <a href="https://linkedin.com/in/tulio" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
            IN
          </a>
          <a href="mailto:tulio@example.com" className={styles.socialLink}>
            EM
          </a>
        </motion.div>
      </motion.div>

      <div className={styles.scrollIndicator}>
        <span></span>
      </div>
    </section>
  )
}

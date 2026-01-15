'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useSpring } from 'framer-motion'
import styles from './CustomCursor.module.css'

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [cursorVariant, setCursorVariant] = useState('default')
  const [particles, setParticles] = useState([])
  const particleIdRef = useRef(0)

  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 }
  const cursorX = useSpring(0, springConfig)
  const cursorY = useSpring(0, springConfig)

  useEffect(() => {
    const updatePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)

      // Create particles on movement
      if (Math.random() > 0.7) {
        const newParticle = {
          id: particleIdRef.current++,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 0.5 + 0.5,
        }
        setParticles(prev => [...prev.slice(-15), newParticle])
      }
    }

    const handleMouseDown = () => {
      setIsClicking(true)
      // Create burst of particles on click
      const burstParticles = Array.from({ length: 8 }, (_, i) => ({
        id: particleIdRef.current++,
        x: mousePosition.x,
        y: mousePosition.y,
        angle: (i * 360) / 8,
        size: Math.random() * 6 + 3,
        duration: 0.6,
      }))
      setParticles(prev => [...prev, ...burstParticles])
    }

    const handleMouseUp = () => setIsClicking(false)

    const handleMouseOver = (e) => {
      const target = e.target
      
      if (target.tagName === 'A' || target.closest('a')) {
        setIsHovering(true)
        setCursorVariant('link')
      } else if (target.tagName === 'BUTTON' || target.closest('button')) {
        setIsHovering(true)
        setCursorVariant('button')
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setIsHovering(true)
        setCursorVariant('input')
      } else {
        setIsHovering(false)
        setCursorVariant('default')
      }
    }

    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseOver)
    }
  }, [cursorX, cursorY, mousePosition])

  return (
    <>
      {/* Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={styles.particle}
          initial={{ 
            x: particle.x, 
            y: particle.y, 
            scale: 1, 
            opacity: 0.8 
          }}
          animate={{
            x: particle.angle !== undefined 
              ? particle.x + Math.cos((particle.angle * Math.PI) / 180) * 50
              : particle.x + (Math.random() - 0.5) * 30,
            y: particle.angle !== undefined
              ? particle.y + Math.sin((particle.angle * Math.PI) / 180) * 50
              : particle.y + (Math.random() - 0.5) * 30,
            scale: 0,
            opacity: 0,
          }}
          transition={{ duration: particle.duration, ease: 'easeOut' }}
          style={{
            width: particle.size,
            height: particle.size,
          }}
          onAnimationComplete={() => {
            setParticles(prev => prev.filter(p => p.id !== particle.id))
          }}
        />
      ))}

      {/* Main cursor dot */}
      <motion.div
        className={styles.cursorDot}
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isClicking ? 0.5 : isHovering ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      {/* Outer ring with glow */}
      <motion.div
        className={`${styles.cursorRing} ${styles[cursorVariant]}`}
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isClicking ? 0.8 : isHovering ? 1.8 : 1,
          rotate: isHovering ? 90 : 0,
        }}
        transition={{
          x: { type: 'spring', stiffness: 200, damping: 20 },
          y: { type: 'spring', stiffness: 200, damping: 20 },
          scale: { type: 'spring', stiffness: 300, damping: 20 },
          rotate: { duration: 0.3 },
        }}
      >
        <div className={styles.ringGlow} />
      </motion.div>

      {/* Text label on hover */}
      {isHovering && (
        <motion.div
          className={styles.cursorLabel}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: mousePosition.x + 20,
            y: mousePosition.y - 30,
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          {cursorVariant === 'link' && 'VIEW'}
          {cursorVariant === 'button' && 'CLICK'}
          {cursorVariant === 'input' && 'TYPE'}
        </motion.div>
      )}

      {/* Magnetic effect circles */}
      <motion.div
        className={styles.magneticCircle}
        animate={{
          x: mousePosition.x - 60,
          y: mousePosition.y - 60,
          scale: isHovering ? 1.2 : 0.8,
          opacity: isHovering ? 0.3 : 0.1,
        }}
        transition={{
          x: { type: 'spring', stiffness: 100, damping: 15 },
          y: { type: 'spring', stiffness: 100, damping: 15 },
          scale: { duration: 0.3 },
        }}
      />
    </>
  )
}

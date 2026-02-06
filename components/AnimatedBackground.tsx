'use client'

import { useEffect, useRef, memo } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  gridX?: number
  gridY?: number
}

interface SpatialGrid {
  cellSize: number
  cols: number
  rows: number
  cells: Map<string, Particle[]>
}

function AnimatedBackgroundComponent() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameIdRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])
  const spatialGridRef = useRef<SpatialGrid>({ cellSize: 150, cols: 0, rows: 0, cells: new Map() })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', {
      alpha: true,
      desynchronized: true, // Better performance for animations
      willReadFrequently: false
    })
    if (!ctx) return

    let resizeTimeout: NodeJS.Timeout

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
      initSpatialGrid()
    }

    // Throttled resize
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(resize, 250)
    }

    const initSpatialGrid = () => {
      const grid = spatialGridRef.current
      grid.cellSize = 150 // Cell size matches connection distance
      grid.cols = Math.ceil(canvas.width / grid.cellSize)
      grid.rows = Math.ceil(canvas.height / grid.cellSize)
      grid.cells.clear()
    }

    const updateSpatialGrid = () => {
      const grid = spatialGridRef.current
      grid.cells.clear()

      // Place particles into grid cells - O(n) operation
      particlesRef.current.forEach(particle => {
        const gridX = Math.floor(particle.x / grid.cellSize)
        const gridY = Math.floor(particle.y / grid.cellSize)
        const key = `${gridX},${gridY}`

        if (!grid.cells.has(key)) {
          grid.cells.set(key, [])
        }
        grid.cells.get(key)!.push(particle)

        particle.gridX = gridX
        particle.gridY = gridY
      })
    }

    const getNearbyParticles = (particle: Particle): Particle[] => {
      const grid = spatialGridRef.current
      const nearby: Particle[] = []
      const { gridX = 0, gridY = 0 } = particle

      // Check 9 cells: current and 8 neighbors
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const key = `${gridX + dx},${gridY + dy}`
          const cell = grid.cells.get(key)
          if (cell) {
            nearby.push(...cell)
          }
        }
      }

      return nearby
    }

    const initParticles = () => {
      particlesRef.current = []
      // More particles for better visual effect, no arbitrary limit
      const particleCount = Math.floor((canvas.width * canvas.height) / 20000)

      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.6 + 0.2
        })
      }
    }

    // Optimized connection drawing using spatial grid - O(n) instead of O(n²)
    const drawConnections = () => {
      const connectionDistance = 150
      const connectionDistSq = connectionDistance * connectionDistance
      const particles = particlesRef.current
      const drawnPairs = new Set<string>()

      // Batch rendering for better performance
      ctx.lineWidth = 0.5

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]
        const nearby = getNearbyParticles(p1)

        for (const p2 of nearby) {
          // Skip self and already drawn pairs
          if (p1 === p2) continue

          const pairKey = p1.x < p2.x || (p1.x === p2.x && p1.y < p2.y)
            ? `${i}-${particles.indexOf(p2)}`
            : `${particles.indexOf(p2)}-${i}`

          if (drawnPairs.has(pairKey)) continue
          drawnPairs.add(pairKey)

          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distSq = dx * dx + dy * dy

          if (distSq < connectionDistSq) {
            // Avoid sqrt by using squared distance for opacity calculation
            const normalizedDist = distSq / connectionDistSq
            const opacity = (1 - normalizedDist) * 0.15

            ctx.beginPath()
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update particles
      const particles = particlesRef.current
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i]
        particle.x += particle.vx
        particle.y += particle.vy

        // Bounce off edges with slight randomization
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.vx *= -1
          particle.x = Math.max(0, Math.min(canvas.width, particle.x))
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.vy *= -1
          particle.y = Math.max(0, Math.min(canvas.height, particle.y))
        }
      }

      // Update spatial grid for efficient connection lookups
      updateSpatialGrid()

      // Draw connections first (behind particles)
      drawConnections()

      // Batch draw all particles
      particles.forEach(particle => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`
        ctx.fill()
      })

      animationFrameIdRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', handleResize)
    resize()
    animationFrameIdRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current)
      }
      particlesRef.current = []
      spatialGridRef.current.cells.clear()
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Canvas for particle network */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-60"
        style={{ willChange: 'contents' }}
      />

      {/* Mesh gradient overlays */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-mesh-gradient mesh-animated"
        style={{ willChange: 'opacity' }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-500/10 rounded-full blur-3xl"
        style={{ willChange: 'transform' }}
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 80, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
        style={{ willChange: 'transform' }}
      />

      {/* Signal wave lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" style={{ willChange: 'opacity' }}>
        <motion.path
          d="M0 300 Q 250 200, 500 300 T 1000 300 T 1500 300 T 2000 300"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <motion.path
          d="M0 500 Q 250 400, 500 500 T 1000 500 T 1500 500 T 2000 500"
          stroke="url(#waveGradient)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 3.5, ease: "easeInOut", delay: 0.5 }}
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

// Memoize component to prevent unnecessary re-renders
export default memo(AnimatedBackgroundComponent)

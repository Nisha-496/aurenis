import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './SilkStudy.css'

const colours = [
  { name: 'Cherry', value: '#74102b' },
  { name: 'Champagne', value: '#c9b189' },
  { name: 'Ivory', value: '#e9e2d3' },
  { name: 'Midnight', value: '#1f2a44' },
]

// Side outline of the dress: [width, height], bottom to top
const shape = [
  [1.3, -1.7], [1.05, -1.25], [0.78, -0.75], [0.52, -0.2], [0.34, 0.2],
  [0.27, 0.45], [0.33, 0.68], [0.43, 0.95], [0.39, 1.15],
]

export default function SilkStudy() {
  const canvasRef = useRef(null)
  const materialRef = useRef(null)
  const [colour, setColour] = useState(colours[0].value)

  useEffect(() => {
    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const outline = new THREE.SplineCurve(shape.map(([r, y]) => new THREE.Vector2(r, y)))
    const geometry = new THREE.LatheGeometry(outline.getPoints(80), 160)

    // Pleats, deeper towards the hem
    const points = geometry.attributes.position
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i)
      const y = points.getY(i)
      const z = points.getZ(i)
      const angle = Math.atan2(x, z)
      const loose = Math.max(0, (0.45 - y) / 2.15)
      const pleat = 1 + Math.sin(angle * 16) * 0.09 * loose + Math.sin(angle * 5) * 0.06 * loose
      points.setXYZ(i, x * pleat, y, z * pleat * 0.75)
    }
    geometry.computeVertexNormals()

    const material = new THREE.MeshPhysicalMaterial({
      color: colours[0].value,
      roughness: 0.55,
      side: THREE.DoubleSide,
    })
    materialRef.current = material

    const gold = new THREE.MeshStandardMaterial({ color: '#b79a63', metalness: 0.6, roughness: 0.3 })
    const stand = new THREE.MeshStandardMaterial({ color: '#e4dacb', roughness: 0.8 })

    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 12, 80), gold)
    belt.rotation.x = Math.PI / 2
    belt.position.y = 0.45
    belt.scale.y = 0.75

    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.38, 48, 24), stand)
    shoulders.position.y = 1.12
    shoulders.scale.set(1, 0.45, 0.72)

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.3, 32), stand)
    neck.position.y = 1.38

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 16), gold)
    knob.position.y = 1.58

    const dress = new THREE.Group()
    dress.add(new THREE.Mesh(geometry, material), belt, shoulders, neck, knob)
    scene.add(dress)

    const light = new THREE.DirectionalLight('#ffffff', 2.5)
    light.position.set(-3, 2, 4)
    scene.add(light, new THREE.AmbientLight('#ffffff', 0.9))

    const resize = () => {
      camera.aspect = canvas.clientWidth / canvas.clientHeight
      camera.position.z = Math.max(7.2, 5 / camera.aspect)
      camera.updateProjectionMatrix()
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    }
    resize()
    window.addEventListener('resize', resize)

    // Drag to turn
    let turn = 0
    let lastX = null
    const startDrag = (e) => {
      lastX = e.clientX
      canvas.setPointerCapture(e.pointerId)
    }
    const drag = (e) => {
      if (lastX === null) return
      turn += (e.clientX - lastX) * 0.01
      lastX = e.clientX
    }
    const stopDrag = () => {
      lastX = null
    }
    canvas.addEventListener('pointerdown', startDrag)
    canvas.addEventListener('pointermove', drag)
    canvas.addEventListener('pointerup', stopDrag)
    canvas.addEventListener('pointercancel', stopDrag)

    let frame
    const animate = (time) => {
      dress.rotation.y = turn + time * 0.0003
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', startDrag)
      canvas.removeEventListener('pointermove', drag)
      canvas.removeEventListener('pointerup', stopDrag)
      canvas.removeEventListener('pointercancel', stopDrag)
      scene.traverse((item) => item.geometry?.dispose())
      material.dispose()
      gold.dispose()
      stand.dispose()
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    materialRef.current.color.set(colour)
  }, [colour])

  return (
    <section className="silk" id="silk">
      <h2>The Gown Study</h2>
      <p>Drag to turn the gown, or pick a colour.</p>
      <div className="silk-colours">
        {colours.map((item) => (
          <button
            key={item.name}
            aria-label={item.name}
            aria-pressed={colour === item.value}
            style={{ background: item.value }}
            onClick={() => setColour(item.value)}
          />
        ))}
      </div>
      <canvas ref={canvasRef} />
    </section>
  )
}

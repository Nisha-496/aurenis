import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './SilkStudy.css'

export default function SilkStudy() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)

    const geometry = new THREE.PlaneGeometry(2.8, 3, 60, 60)
    const material = new THREE.MeshStandardMaterial({
      color: '#74102b',
      roughness: 0.35,
      metalness: 0.3,
      side: THREE.DoubleSide,
    })
    const cloth = new THREE.Mesh(geometry, material)
    scene.add(cloth)

    const light = new THREE.DirectionalLight('#ffffff', 2.5)
    light.position.set(-3, 2, 4)
    scene.add(light, new THREE.AmbientLight('#ffffff', 0.8))


    const points = geometry.attributes.position
    let frame

    const animate = (time) => {
      const t = time * 0.001 // milliseconds to seconds

      for (let i = 0; i < points.count; i++) {
        const x = points.getX(i)
        const y = points.getY(i)
        const loose = (1.5 - y) / 3 // 0 at the top, 1 at the bottom
        const z = Math.sin(x * 3 + t * 1.5) * 0.18 * loose + Math.sin(y * 2 + t) * 0.06
        points.setZ(i, z)
      }
      points.needsUpdate = true
      geometry.computeVertexNormals()
cloth.rotation.y = Math.sin(t * 0.4) * 0.35
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <section className="silk" id="silk">
      <h2>The Silk Study</h2>
      <canvas ref={canvasRef} />
    </section>
  )
}
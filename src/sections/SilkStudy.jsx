import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './SilkStudy.css'

export default function SilkStudy() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current

    // Scene holds the objects, camera looks at them, renderer draws them
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)

    // A mesh is a shape plus a material
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5)
    const material = new THREE.MeshNormalMaterial()
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // Draw again and again, turning the cube a little each time
    let frame
    const animate = () => {
      cube.rotation.x += 0.005
      cube.rotation.y += 0.01
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }
    animate()

    // Clean up when the section is removed from the page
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
import { OrbitControls, Sparkles, Stars, useGLTF } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

// Avatar com animação procedural (pose em "L" nas pernas + flutuação)
function Avatar() {
  const group = useRef<THREE.Group>(new THREE.Group())
  const { scene } = useGLTF('/space.glb')



  const bones = useMemo(() => {
    const find = (...names: string[]): THREE.Object3D | undefined => {
      for (const n of names) {
        const obj = scene.getObjectByName(n)
        if (obj) return obj
      }
      return undefined
    }
    return {
      // braços
      leftArm: find('mixamorigLeftArm', 'LeftArm', 'upper_arm_L', 'Wolf3D_LeftArm'),
      rightArm: find('mixamorigRightArm', 'RightArm', 'upper_arm_R', 'Wolf3D_RightArm'),
      leftFore: find('mixamorigLeftForeArm', 'LeftForeArm', 'lower_arm_L', 'Wolf3D_LeftForeArm'),
      rightFore: find('mixamorigRightForeArm', 'RightForeArm', 'lower_arm_R', 'Wolf3D_RightForeArm'),
      spine: find('mixamorigSpine', 'Spine', 'spine', 'Wolf3D_Spine'),
      // pernas
      LThigh: find('mixamorigLeftUpLeg', 'LeftUpLeg', 'thigh_L', 'Wolf3D_LeftUpLeg'),
      RThigh: find('mixamorigRightUpLeg', 'RightUpLeg', 'thigh_R', 'Wolf3D_RightUpLeg'),
      LCalf: find('mixamorigLeftLeg', 'LeftLeg', 'calf_L', 'Wolf3D_LeftLeg'),
      RCalf: find('mixamorigRightLeg', 'RightLeg', 'calf_R', 'Wolf3D_RightLeg'),
      LFoot: find('mixamorigLeftFoot', 'LeftFoot', 'foot_L', 'Wolf3D_LeftFoot'),
      RFoot: find('mixamorigRightFoot', 'RightFoot', 'foot_R', 'Wolf3D_RightFoot'),
      // quadril (pra inclinar o corpo)
      Hips: find('mixamorigHips', 'Hips', 'hips', 'Root')
    }
  }, [scene])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // flutuação + leve giro (vibe espaço)
    group.current.position.y = -0.6 + Math.sin(t * 0.6) * 0.12
    group.current.rotation.y += 0.15 * state.clock.getDelta()

    // inclinada geral do corpo (igual sua referência)
    if (bones.Hips) bones.Hips.rotation.x = -0.45 // reclinado pra trás
    if (bones.spine) bones.spine.rotation.x = 0.15 // compensa um pouco no tronco

    // ---- Braços (seu padrão)
    const slow = 2
    if (bones.leftArm) {
      bones.leftArm.rotation.y = 0.1 * Math.sin(t * 0.15 * slow)
      bones.leftArm.rotation.z = 0.4
      bones.leftArm.rotation.x = 0.7
    }
    if (bones.rightArm) {
      bones.rightArm.rotation.y = -0.1 * Math.sin(t * 0.15 * slow)
      bones.rightArm.rotation.z = -0.4
      bones.rightArm.rotation.x = 0.7
    }
    if (bones.leftFore) bones.leftFore.rotation.x = 0.25 * Math.sin(t * 1.3 * slow)
    if (bones.rightFore) bones.rightFore.rotation.x = -0.25 * Math.sin(t * 1.3 * slow)

    // ---- Pernas em "L" (coxa pra frente + joelho dobrado)
    // bases (rad): ajuste aqui pra afinar
    const thighBase = -0.85;   // ~66° de flexão (coxa pra frente)
    const kneeBase = -1.25;  // ~-72° (joelho dobrado)
    // pequenas oscilações para dar vida
    const legSpeed = 3
    const thighSwing = 0.10   // oscilação da coxa
    const kneeSwing = 0.12   // oscilação da canela
    const footSwing = 0.10

    // esquerda e direita quase iguais, com fase levemente diferente
    const s0 = Math.sin(t * legSpeed)
    const s1 = Math.sin(t * legSpeed + 0.4)

    if (bones.LThigh) bones.LThigh.rotation.x = thighBase + thighSwing * s0
    if (bones.RThigh) bones.RThigh.rotation.x = thighBase + thighSwing * s1

    if (bones.LCalf) bones.LCalf.rotation.x = kneeBase + kneeSwing * s0
    if (bones.RCalf) bones.RCalf.rotation.x = kneeBase + kneeSwing * s1

    if (bones.LFoot) bones.LFoot.rotation.x = 0.1 + footSwing * Math.sin(t * legSpeed + Math.PI / 6)
    if (bones.RFoot) bones.RFoot.rotation.x = 0.1 + footSwing * Math.sin(t * legSpeed + 0.4 + Math.PI / 6)

    // leve balanço lateral do tronco
    if (bones.spine) bones.spine.rotation.z = 0.05 * Math.sin(t * 0.6)
  })

  return (
    <group ref={group} scale={2}>
      <primitive object={scene} />
    </group>
  )
}

// Componente Hero (pode manter o seu)
export const Hero = () => {
  return (
    <div className="w-full h-screen flex bg-gradient-to-b from-[#1d0000] to-[#000000] relative">
      <div className="absolute top-12 md:top-24 left-4 md:left-24 z-10 text-white font-['Cairo'] max-w-[90%] md:max-w-none">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 tracking-wide">
          <span className="text-white">Olá, eu sou </span>
          <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">Diogo Lima</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-0 tracking-wide">
          <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">Desenvolvedor Full-stack</span>
          <span className="text-gray-300"> que transforma sonhos em código</span>
        </p>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-0 tracking-wide">e constrói pontes entre realidade e tecnologia.</p>
      </div>
      <Canvas  gl={{ alpha: true }} camera={{ position: [0, 3, 3], fov: 85 }}>
        <Stars radius={80} depth={70} count={5000} factor={6} saturation={0} fade speed={0.8} />
        <Sparkles count={250} size={1.2} speed={0.6} color="#ffffff" scale={[50, 50, 50]} />
        <hemisphereLight intensity={2} groundColor="black" />
        <directionalLight position={[2, 3, 4]} intensity={2} />
        <Suspense fallback={null}>
          <Avatar />
        </Suspense>
        <OrbitControls enableDamping target={[0, 1.5, 0]} enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}

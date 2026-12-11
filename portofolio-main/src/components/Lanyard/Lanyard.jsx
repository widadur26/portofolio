import * as THREE from 'three';
import { useEffect, useRef, useState } from 'react';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import './Lanyard.css';

const BASE_URL   = `${import.meta.env.BASE_URL}assets`;
const CARD_GLB   = `${BASE_URL}/card.glb`;
const LANYARD_TX = `${BASE_URL}/lanyard.png`;

extend({ MeshLineGeometry, MeshLineMaterial });

// ── Batas aman: mencegah tali putus & kartu hilang saat di-drag ──────────────
const CARD_HALF_W = 0.8;    // setengah lebar kartu (lihat CuboidCollider)
const CARD_HALF_H = 1.125;  // setengah tinggi kartu
const ANCHOR      = { x: 0, y: 4, z: 0 }; // posisi dunia titik jangkar (group [0,4,0])
const MAX_REACH   = 4.5;    // panjang tali penuh (3 segmen × 1 + 1.5) — jangan lebih kecil,
                            // atau kartu tidak akan bisa digerakkan ke posisi menggantungnya
const MAX_STEP    = 0.8;    // batas gerak kartu per frame (anti teleport / fisika meledak,
                            // tapi tetap membolehkan sentakan cepat agar kartu bisa berputar)
const FLIP_TIME   = 0.7;    // durasi animasi membalik kartu (klik tanpa geser)
const FLIP_AXIS   = new THREE.Vector3(0, 1, 0);
const flipQuat    = new THREE.Quaternion(); // dipakai ulang tiap frame

const finiteVec = (v) =>
  !!v && Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);

// ── Helper: load image asynchronously ─────────────────────────────────────────
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload  = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src     = src;
  });
}

// ── Helper: rounded rectangle ─────────────────────────────────────────────────
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ── Draw card texture ─────────────────────────────────────────────────────────
async function drawCardTexture(ctx) {
  const origin = window.location.origin;

  const [widadImg, qrImg] = await Promise.all([
    loadImage(`${origin}${BASE_URL}/widad.jpg`),
    loadImage(`${origin}${BASE_URL}/instagram-qr.png`),
  ]);

  const CH = 1024;
  const HW = 512; // each side
  // The card mesh only maps the TOP ~75.5% of this canvas
  // (measured from card.glb: front face UV v 0.004 → 0.755  =  y 4 → 773px).
  // Anything drawn below FH is invisible, so all layout must live in 0…FH.
  const FH = 775;

  // ══════════════════════════════════════════════════════════════════
  // FRONT — fill the VISIBLE card face with widad.jpg, nothing cropped
  // ══════════════════════════════════════════════════════════════════
  ctx.fillStyle = '#2e1065';
  ctx.fillRect(0, 0, HW, CH);

  if (widadImg) {
    // Draw the whole ID card into the face area (0 → FH): it fills the
    // card edge-to-edge (no bars) and no part of the design is cut off.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, HW, FH);  // clip to the visible front face
    ctx.clip();
    ctx.drawImage(widadImg, 0, 0, HW, FH);
    ctx.restore();
  }

  // ══════════════════════════════════════════════════════════════════
  // BACK — QR Instagram @widdcally (x: 512 → 1024)
  // ══════════════════════════════════════════════════════════════════
  const bx = HW;

  // ── Latar belakang belakang: hitam pekat ──
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(bx, 0, HW, CH);

  // Pola grid tipis
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth   = 1;
  for (let y = 0; y < CH; y += 30) {
    ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + HW, y); ctx.stroke();
  }
  for (let xi = 0; xi < HW; xi += 30) {
    ctx.beginPath(); ctx.moveTo(bx + xi, 0); ctx.lineTo(bx + xi, CH); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // Header bar
  ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
  ctx.fillRect(bx, 0, HW, 108);

  ctx.fillStyle    = 'white';
  ctx.font         = 'bold 30px Arial Black, Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('SCAN ME', bx + HW / 2, 46);

  // Garis aksen ungu
  ctx.fillStyle = 'rgba(167, 139, 250, 0.75)';
  ctx.fillRect(bx + HW * 0.2, 60, HW * 0.6, 2);

  ctx.fillStyle = '#c4b5fd';
  ctx.font      = 'bold 21px Arial, sans-serif';
  ctx.fillText('@widdcally', bx + HW / 2, 94);

  // Bottom bar sits at the bottom of the VISIBLE face (not of the canvas)
  const barH = 78;
  const barY = FH - barH;

  // ── Panel QR putih di antara header dan bottom bar ──
  const panel        = 400;
  const qrPad        = 24;
  const headerBottom = 108;
  const labelSpace   = 54;
  const px = bx + (HW - panel) / 2;
  const py = headerBottom + (barY - headerBottom - (panel + labelSpace)) / 2;

  // Panel putih
  ctx.save();
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, px, py, panel, panel, 26);
  ctx.fill();
  ctx.restore();

  // QR code
  if (qrImg) {
    ctx.drawImage(qrImg, px + qrPad, py + qrPad, panel - qrPad * 2, panel - qrPad * 2);
  } else {
    ctx.fillStyle = '#52525b';
    ctx.font      = 'bold 22px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QR tidak tersedia', bx + HW / 2, py + panel / 2);
  }

  // Label di bawah QR
  ctx.fillStyle    = 'rgba(226, 221, 245, 0.9)';
  ctx.font         = 'bold 20px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Scan untuk buka Instagram', bx + HW / 2, py + panel + 40);

  // Bottom bar (dark with white text)
  ctx.fillStyle = '#111111';
  ctx.fillRect(bx, barY, HW, barH);

  // Top border on bar
  ctx.fillStyle = 'rgba(167, 139, 250, 0.6)';
  ctx.fillRect(bx, barY, HW, 2);

  ctx.fillStyle    = 'white';
  ctx.font         = 'bold 21px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Widadur Rohman  •  24EP10009', bx + HW / 2, barY + barH / 2);
  ctx.textBaseline = 'alphabetic';
}

// ═════════════════════════════════════════════════════════════════════════════
// Lanyard
// ═════════════════════════════════════════════════════════════════════════════
export default function Lanyard({
  position    = [0, 0, 30],
  gravity     = [0, -40, 0],
  fov         = 20,
  transparent = true,
}) {
  return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position, fov }}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) =>
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)
        }
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={1 / 60}>
          <Band />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2}  color="white" position={[0, -1, 5]}   rotation={[0, 0, Math.PI / 3]}       scale={[100, 0.1, 1]} />
          <Lightformer intensity={3}  color="white" position={[-1, -1, 1]}  rotation={[0, 0, Math.PI / 3]}       scale={[100, 0.1, 1]} />
          <Lightformer intensity={3}  color="white" position={[1, 1, 1]}    rotation={[0, 0, Math.PI / 3]}       scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// Band
// ═════════════════════════════════════════════════════════════════════════════
function Band({ maxSpeed = 50, minSpeed = 0 }) {
  const band = useRef(), fixed = useRef();
  const j1   = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
  const vec  = new THREE.Vector3(), ang = new THREE.Vector3();
  const rot  = new THREE.Vector3(), dir = new THREE.Vector3();

  const segmentProps = {
    type: 'dynamic', canSleep: true, colliders: false,
    angularDamping: 4, linearDamping: 4,
  };

  const { nodes, materials } = useGLTF(CARD_GLB);
  const lanyardTexture = useTexture(LANYARD_TX);

  // Canvas texture (initialise dark blue, draw after images load)
  const [cardTexture] = useState(() => {
    const canvas  = document.createElement('canvas');
    canvas.width  = 1024;
    canvas.height = 1024;
    const ctx     = canvas.getContext('2d');
    ctx.fillStyle = '#2e1065';
    ctx.fillRect(0, 0, 1024, 1024);
    const tex     = new THREE.CanvasTexture(canvas);
    tex.flipY     = false;
    return tex;
  });

  useEffect(() => {
    const ctx = cardTexture.image.getContext('2d');
    drawCardTexture(ctx)
      .then(() => { cardTexture.needsUpdate = true; })
      .catch(console.error);
  }, [cardTexture]);

  const [curve] = useState(() =>
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(), new THREE.Vector3(),
      new THREE.Vector3(), new THREE.Vector3(),
    ])
  );
  const [dragged, drag]       = useState(false);
  const [hovered, hover]      = useState(false);
  const [flipping, setFlipping] = useState(false); // kartu sedang dibalik
  const flipRef  = useRef(null); // { t, from: Quaternion }
  const downRef  = useRef({ x: 0, y: 0, t: 0 });   // posisi kartu saat pointerdown
  const [isSmall, setIsSmall] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024
  );

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? 'grabbing' : 'grab';
    return () => { document.body.style.cursor = 'auto'; };
  }, [hovered, dragged]);

  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1,    j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2,    j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.5, 0]]);

  // ── Balik kartu (klik singkat tanpa geser) untuk menampilkan QR ────────────
  const startFlip = (rb) => {
    if (flipRef.current) return;
    flipRef.current = {
      t: 0,
      from: new THREE.Quaternion().copy(rb.rotation()),
    };
    setFlipping(true);
  };

  const maybeFlip = () => {
    const rb = card.current;
    const d  = downRef.current;
    if (!rb || !d.t || flipRef.current) return;
    const t = rb.translation();
    if (!finiteVec(t)) return;
    if (
      performance.now() - d.t < 400 &&
      Math.hypot(t.x - d.x, t.y - d.y) < 0.12
    ) {
      startFlip(rb);
    }
  };

  // ── Lepas drag di titik mana pun pointer dilepas ──────────────────────────
  // Sebelumnya drag hanya lepas kalau pointerUp kena di atas kartu, sehingga
  // kartu bisa menempel di kursor dan terlempar keluar layar.
  useEffect(() => {
    if (!dragged) return;
    const release = () => {
      drag(false);
      maybeFlip();
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('blur', release);
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
    };
  }, [dragged]);

  // ── Ukur area yang benar-benar terlihat (kolom memotong canvas 200vh) ─────
  const boundsRef = useRef({ minX: -3, maxX: 3, minY: -3, maxY: 3 });
  const { camera, size } = useThree();

  useEffect(() => {
    const measure = () => {
      const wrapper = document.querySelector('.lanyard-wrapper');
      const parent = wrapper?.parentElement;
      if (!wrapper || !parent || !wrapper.clientHeight) return;

      const fov = camera?.isPerspectiveCamera ? camera.fov : 20;
      const dist = Math.abs(camera?.position?.z || 15);
      const worldH = 2 * dist * Math.tan((fov * Math.PI) / 360);
      const upp = worldH / wrapper.clientHeight; // unit dunia per pixel CSS

      const c = wrapper.getBoundingClientRect();
      const p = parent.getBoundingClientRect();
      const left   = Math.max(c.left, p.left);
      const right  = Math.min(c.right, p.right);
      const top    = Math.max(c.top, p.top);
      const bottom = Math.min(c.bottom, p.bottom);
      const visW = right - left;
      const visH = bottom - top;
      if (visW <= 0 || visH <= 0) return;

      // Ruang gerak lega: sisakan margin kecil agar kartu hampir selalu
      // terlihat, tapi jangan sesempit sebelumnya (kartu jadi cuma goyang).
      const halfW = Math.max(1.6, (visW / 2) * upp - CARD_HALF_W * 0.5);
      const halfH = Math.max(1.8, (visH / 2) * upp - CARD_HALF_H * 0.5);
      const offX = (((left + right) / 2) - ((c.left + c.right) / 2)) * upp;
      const offY = -((((top + bottom) / 2) - ((c.top + c.bottom) / 2)) * upp);

      const b = {
        minX: offX - halfW,
        maxX: offX + halfW,
        minY: offY - halfH,
        maxY: offY + halfH,
      };

      // Gabungkan selalu dengan area istirahat kartu (menggantung di y ≈ -0.5),
      // supaya posisi awal tidak pernah "terkunci" di luar batas.
      b.minX = Math.min(b.minX, -1.6);
      b.maxX = Math.max(b.maxX, 1.6);
      b.minY = Math.min(b.minY, -1.5);
      b.maxY = Math.max(b.maxY, 1.2);

      boundsRef.current = b;
    };

    measure();
    const t = setTimeout(measure, 600); // tunggu layout / animasi selesai
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, [camera, size]);

  // ── Kembalikan rantai ke posisi awal kalau fisika meledak (NaN) ───────────
  const resetChain = () => {
    const put = (rb, p) => {
      if (!rb) return;
      rb.setTranslation({ x: p[0], y: p[1], z: p[2] }, true);
      rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
      rb.setAngvel({ x: 0, y: 0, z: 0 }, true);
      rb.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
      if (rb.lerped) rb.lerped.set(p[0], p[1], p[2]);
    };
    put(j1.current, [0.5, 4, 0]);
    put(j2.current, [1, 4, 0]);
    put(j3.current, [1.5, 4, 0]);
    put(card.current, [2, 4, 0]);
    drag(false);
  };

  useFrame((state, delta) => {
    const fixedRb = fixed.current;
    const j1Rb = j1.current;
    const j2Rb = j2.current;
    const j3Rb = j3.current;
    const cardRb = card.current;

    // ── Auto-recovery: kartu/tali hilang biasanya karena nilai NaN ──
    const bodies = [j1Rb, j2Rb, j3Rb, cardRb];
    if (bodies.every(Boolean) && bodies.some(rb => !finiteVec(rb.translation()))) {
      resetChain();
      return;
    }

    // ── Animasi membalik kartu (klik tanpa geser) — berputar 180° di tempat ──
    // Sumbu rotasi lewat titik jangkar (0,1.5,0) di ruang lokal kartu,
    // sehingga tali ikut-tertidak dan kartu tidak terguncang.
    if (flipRef.current && cardRb) {
      const f = flipRef.current;
      f.t += delta;
      const p = Math.min(1, f.t / FLIP_TIME);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      flipQuat.setFromAxisAngle(FLIP_AXIS, Math.PI * ease);
      flipQuat.multiply(f.from); // rotasi dunia: D × R_awal
      const tr = cardRb.translation();
      cardRb.setNextKinematicTranslation({ x: tr.x, y: tr.y, z: tr.z });
      cardRb.setNextKinematicRotation({
        x: flipQuat.x, y: flipQuat.y, z: flipQuat.z, w: flipQuat.w,
      });
      if (p >= 1) {
        flipRef.current = null;
        setFlipping(false);
      }
    }

    if (dragged && cardRb) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      let tx = vec.x - dragged.x;
      let ty = vec.y - dragged.y;
      const b = boundsRef.current;

      // 1) jangan keluar dari area yang terlihat
      tx = Math.min(Math.max(tx, b.minX), b.maxX);
      ty = Math.min(Math.max(ty, b.minY), b.maxY);

      // 2) jangan tarik melewati jangkauan tali (anti tali putus)
      const rx = tx - ANCHOR.x;
      const ry = ty - ANCHOR.y;
      const rd = Math.hypot(rx, ry);
      if (rd > MAX_REACH) {
        const k = MAX_REACH / rd;
        tx = ANCHOR.x + rx * k;
        ty = ANCHOR.y + ry * k;
      }

      // 3) batasi langkah per frame (anti fisika meledak)
      const cur = cardRb.translation();
      const sx = tx - cur.x;
      const sy = ty - cur.y;
      const sd = Math.hypot(sx, sy);
      if (sd > MAX_STEP) {
        const k = MAX_STEP / sd;
        tx = cur.x + sx * k;
        ty = cur.y + sy * k;
      }

      const tz = Math.min(Math.max(vec.z - dragged.z, -1), 1);

      [card, j1, j2, j3, fixed].forEach(r => r.current?.wakeUp());
      cardRb.setNextKinematicTranslation({ x: tx, y: ty, z: tz });
    }

    if (fixedRb && j1Rb && j2Rb && j3Rb && cardRb && band.current) {
      [j1Rb, j2Rb].forEach(rb => {
        if (!rb.lerped) rb.lerped = new THREE.Vector3().copy(rb.translation());
        const d = Math.max(0.1, Math.min(1, rb.lerped.distanceTo(rb.translation())));
        rb.lerped.lerp(rb.translation(), delta * (minSpeed + d * (maxSpeed - minSpeed)));
      });
      curve.points[0].copy(j3Rb.translation());
      curve.points[1].copy(j2Rb.lerped);
      curve.points[2].copy(j1Rb.lerped);
      curve.points[3].copy(fixedRb.translation());
      band.current.geometry.setPoints(curve.getPoints(32));

      ang.copy(cardRb.angvel());
      rot.copy(cardRb.rotation());
      // Biarkan kartu bebas berputar (bisa dibalik seperti awal);
      // angularDamping: 4 pada body sudah menahan putaran liar dengan sendirinya.
      cardRb.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  curve.curveType = 'chordal';
  lanyardTexture.wrapS = lanyardTexture.wrapT = THREE.RepeatWrapping;

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody ref={j1} position={[0.5, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j2} position={[1.0, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j3} position={[1.5, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          ref={card}
          position={[2, 0, 0]}
          {...segmentProps}
          type={dragged || flipping ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={e => {
              try { e.target.releasePointerCapture(e.pointerId); } catch { /* sudah lepas */ }
              drag(false);
              maybeFlip(); // klik tanpa geser = balik kartu
            }}
            onPointerDown={e => {
              const rb = card.current;
              if (!rb) return;
              // Sentuh baru membatalkan balikan yang sedang berjalan
              if (flipRef.current) {
                flipRef.current = null;
                setFlipping(false);
              }
              try { e.target.setPointerCapture(e.pointerId); } catch { /* optional */ }
              const t = rb.translation();
              if (!finiteVec(t)) { resetChain(); return; }
              downRef.current = { x: t.x, y: t.y, t: performance.now() };
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(t)));
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardTexture}
                map-anisotropy={16}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.3}
                metalness={0.4}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry}  material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>

      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isSmall ? [1000, 2000] : [1000, 1000]}
          useMap
          map={lanyardTexture}
          repeat={[-4, 1]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}

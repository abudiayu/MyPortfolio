import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import styles from "./Success.module.css";

/* ═════════════════════════════════════════════════════════
   1. IMPORT YOUR CERTIFICATE IMAGES FROM YOUR FOLDER
   Put them in src/assets/certificates/ and rename the paths.
   Any image shape works: it is fitted inside the frame.
   ═════════════════════════════════════════════════════════ */
import cert1 from "../assets/Certificate/cert1.png";
import cert2 from "../assets/Certificate/cert2.png";
import cert3 from "../assets/Certificate/cert3.png";
import cert4 from "../assets/Certificate/cert4.png";
import cert5 from "../assets/Certificate/cert5.png";
import cert6 from "../assets/Certificate/cert6.png";
import cert7 from "../assets/Certificate/cert7.png";
import cert8 from "../assets/Certificate/cert8.png";
import cert9 from "../assets/Certificate/cert9.png";
import cert10 from "../assets/Certificate/cert10.png";
import cert11 from "../assets/Certificate/cert11.png";
import cert12 from "../assets/Certificate/cert12.png";

/* ═════════════════════════════════════════════════════════
   2. EDIT THE DETAILS OF EACH CERTIFICATE (placeholders now)
   Add or remove items freely: the walls adapt automatically.
   ═════════════════════════════════════════════════════════ */
const CERTS = [
  {
    image: cert1,
    title: "Certificate Title One",
    issuer: "Issuing Organization",
    date: "Month 2026",
    credentialId: "ABC-123456",
    credentialUrl: "https://example.com/verify/abc-123456",
    description:
      "A short line about what this certificate proves and why you earned it.",
    about:
      "Write a longer paragraph here: the programme, how long it took, how you were assessed and anything that made it special.",
    learned: [
      "First thing you learned",
      "Second thing you learned",
      "Third thing you learned",
    ],
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    image: cert2,
    title: "Certificate Title Two",
    issuer: "Issuing Organization",
    date: "Month 2026",
    credentialId: "DEF-789012",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Node.js", "Express", "APIs"],
  },
  {
    image: cert3,
    title: "Certificate Title Three",
    issuer: "Issuing Organization",
    date: "Month 2025",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Databases", "SQL"],
  },
  {
    image: cert4,
    title: "Certificate Title Four",
    issuer: "Issuing Organization",
    date: "Month 2025",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Cloud", "Azure"],
  },
  {
    image: cert5,
    title: "Certificate Title Five",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Python", "Flask"],
  },
  {
    image: cert6,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert7,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert8,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert9,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert10,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert11,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
  {
    image: cert12,
    title: "Certificate Title Six",
    issuer: "Issuing Organization",
    date: "Month 2024",
    credentialId: "",
    credentialUrl: "",
    description: "A short line about what this certificate proves.",
    about: "Write a longer paragraph about this certificate.",
    learned: ["Something you learned", "Something else you learned"],
    skills: ["Git", "Teamwork"],
  },
];

/* ═════════════════════════════════════════════════════════
   3. TUNING CONSTANTS
   ═════════════════════════════════════════════════════════ */
const N = CERTS.length;
const TAU = Math.PI * 2;
const R = 18; // outer wall radius
const RIN = 12.2; // inner pillar radius
const H = 6.2; // wall height
const PY = 1.95; // print centre height
const PW = 1.9; // print width  (landscape certificate)
const PH = 1.36; // print height
const OUTER_N = 36;
const INNER_N = 24;
const STEP = TAU / OUTER_N;
const D_DESKTOP = 0.14;
const D_SMALL = 0.14 + 0.9 * STEP;
const GLIDE_MS = 950;
const DETAILS_DELAY = 700; // ms before the detail text fades in (Zestwell: 1000)
const SMALL_QUERY =
  "(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)";
/* false = the mouse wheel walks the gallery only after you click inside it,
   so visitors can still scroll past this section. true = Zestwell behaviour. */
const CAPTURE_WHEEL_ALWAYS = false;

const lerp = (a, b, t) => a + (b - a) * t;
const e4 = (t) => 1 - Math.pow(1 - t, 4);
const e3 = (t) => 1 - Math.pow(1 - t, 3);
const e2 = (t) => 1 - Math.pow(1 - t, 2);
const pad2 = (n) => String(n).padStart(2, "0");

/* ═════════════════════════════════════════════════════════
   4. CANVAS TEXTURE HELPERS
   ═════════════════════════════════════════════════════════ */
function verticalTexture(stops) {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 256);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function radialTexture(size, inner, stops) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const h = size / 2;
  const gr = g.createRadialGradient(h, h, inner, h, h, h);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function certTexture(img, cert, aniso) {
  const W = 1024;
  const Hh = Math.round((W * PH) / PW);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = Hh;
  const g = c.getContext("2d");
  g.fillStyle = "#fffdf7";
  g.fillRect(0, 0, W, Hh);
  if (img && img.naturalWidth) {
    const p = Math.round(W * 0.025);
    const s = Math.min(
      (W - p * 2) / img.naturalWidth,
      (Hh - p * 2) / img.naturalHeight
    );
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    g.drawImage(img, (W - w) / 2, (Hh - h) / 2, w, h);
  } else {
    // placeholder when the image file is missing
    g.fillStyle = "#3A3550";
    g.textAlign = "center";
    g.font = "500 64px Oswald, sans-serif";
    g.fillText("CERTIFICATE", W / 2, Hh / 2 - 10);
    g.font = "400 34px Newsreader, serif";
    g.fillText(cert.title, W / 2, Hh / 2 + 50);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

function fitFont(g, text, tpl, size, max) {
  let s = size;
  g.font = tpl.replace("{s}", s);
  while (g.measureText(text).width > max && s > 26) {
    s -= 2;
    g.font = tpl.replace("{s}", s);
  }
}

function labelTexture(cert, aniso) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 240;
  const g = c.getContext("2d");
  g.fillStyle = "#3A3550";
  g.textBaseline = "alphabetic";
  fitFont(g, cert.issuer, "500 {s}px Newsreader, Georgia, serif", 52, 960);
  g.fillText(cert.issuer, 28, 72);
  fitFont(g, cert.title, "italic 400 {s}px Newsreader, Georgia, serif", 50, 960);
  g.fillText(cert.title, 28, 138);
  g.globalAlpha = 0.7;
  g.font = '400 28px "DM Mono", ui-monospace, monospace';
  g.fillText(`${cert.date.toUpperCase()} · CERTIFICATE`, 28, 196);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

const loadImage = (src) =>
  new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });

const fontsReady = () =>
  Promise.race([
    Promise.all(
      [
        "500 58px Newsreader",
        "italic 400 54px Newsreader",
        '400 30px "DM Mono"',
        "600 40px Oswald",
      ].map((f) => document.fonts.load(f))
    ).then(() => document.fonts.ready),
    new Promise((r) => setTimeout(r, 2500)),
  ]).catch(() => {});

/* ═════════════════════════════════════════════════════════
   5. SMALL PIECES
   ═════════════════════════════════════════════════════════ */
const Line = ({ i, children }) => (
  <span className={styles.mask}>
    <span className={styles.rise} style={{ "--i": i }}>
      {children}
    </span>
  </span>
);

function CertCard({ idx, onOpen, className = "" }) {
  const c = CERTS[idx];
  return (
    <button
      type="button"
      className={`${styles.card} ${className}`}
      onClick={(e) =>
        onOpen(idx, e.currentTarget.querySelector("img").getBoundingClientRect())
      }
    >
      <span className={styles.cardFrame}>
        <span className={styles.cardMat}>
          <img src={c.image} alt={c.title} loading="lazy" />
        </span>
      </span>
      <span className={styles.cardTitle}>{c.title}</span>
      <span className={styles.cardIssuer}>{c.issuer}</span>
      <span className={styles.cardDate}>{c.date}</span>
    </button>
  );
}

/* ═════════════════════════════════════════════════════════
   6. DETAIL PAGE (opens when you click the focused frame)
   ═════════════════════════════════════════════════════════ */
function Detail({ idx, fromRect, seq, onClose, onOpen }) {
  const c = CERTS[idx];
  const pageRef = useRef(null);
  const boxRef = useRef(null);
  const flyRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [landedSeq, setLandedSeq] = useState(-1);
  const [shownSeq, setShownSeq] = useState(-1);
  const [row, setRow] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pageRef.current?.scrollTo({ top: 0 });
    setRow(0);
    let anim;
    const fly = flyRef.current;
    const box = boxRef.current;
    if (fly && box && fromRect && fromRect.width > 0 && !reduce) {
      const to = box.getBoundingClientRect();
      anim = fly.animate(
        [
          { transform: "translate(0px,0px) scale(1,1)" },
          {
            transform: `translate(${to.left - fromRect.left}px,${
              to.top - fromRect.top
            }px) scale(${to.width / fromRect.width},${
              to.height / fromRect.height
            })`,
          },
        ],
        { duration: 300, easing: "cubic-bezier(.25,.75,.25,1)", fill: "forwards" }
      );
      anim.onfinish = () => setLandedSeq(seq);
    } else {
      setLandedSeq(seq);
    }
    const t = setTimeout(() => setShownSeq(seq), reduce ? 0 : DETAILS_DELAY);
    return () => {
      if (anim) anim.cancel();
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seq]);

  const landed = landedSeq === seq;
  const shown = shownSeq === seq;
  const more = Array.from({ length: Math.min(4, N) }, (_, k) => (idx + k) % N);

  const rows = [
    { t: "About this certificate", body: <p>{c.about}</p> },
    {
      t: "What I learned",
      body: (
        <ul>
          {c.learned.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      ),
    },
    {
      t: "Credential details",
      body: (
        <p>
          Issued by {c.issuer} in {c.date}.
          {c.credentialId ? ` Credential ID: ${c.credentialId}.` : ""}
        </p>
      ),
    },
  ];

  return (
    <section
      ref={pageRef}
      className={`${styles.page} ${visible ? styles.pageOn : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div className={styles.topbar}>
        <button type="button" className={styles.back} onClick={onClose}>
          ← BACK TO GALLERY
        </button>
        <button
          type="button"
          className={styles.x}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className={styles.pageGrid}>
        <div className={styles.pageLeft}>
          <div className={styles.bigFrame}>
            <div
              ref={boxRef}
              className={styles.bigBox}
              style={{ visibility: landed ? "visible" : "hidden" }}
            >
              <img src={c.image} alt={c.title} />
            </div>
          </div>
          <div className={`${styles.reveal} ${shown ? styles.revealOn : ""}`}>
            <div className={styles.metaRow}>
              <span>
                {pad2(idx + 1)} / {pad2(N)}
              </span>
              <button type="button" onClick={onClose}>
                ◇ View in gallery
              </button>
            </div>
          </div>
        </div>

        <div className={`${styles.pageRight} ${styles.reveal} ${shown ? styles.revealOn : ""}`}>
          <h2 className={styles.pTitle}>{c.title}</h2>
          <p className={styles.pIssuer}>{c.issuer}</p>
          <p className={styles.pDesc}>{c.description}</p>

          <dl className={styles.dl}>
            <div>
              <dt>Issued</dt>
              <dd>{c.date}</dd>
            </div>
            {c.credentialId && (
              <div>
                <dt>Credential ID</dt>
                <dd>{c.credentialId}</dd>
              </div>
            )}
          </dl>

          <p className={styles.optLabel}>SKILLS</p>
          <ul className={styles.chips}>
            {c.skills.map((s) => (
              <li key={s} className={styles.chip}>
                {s}
              </li>
            ))}
          </ul>

          {c.credentialUrl && (
            <a
              className={styles.verify}
              href={c.credentialUrl}
              target="_blank"
              rel="noreferrer"
            >
              VERIFY CREDENTIAL →
            </a>
          )}

          <div className={styles.acc}>
            {rows.map((r, i) => (
              <div key={r.t} className={styles.accRow}>
                <button
                  type="button"
                  className={styles.accHead}
                  onClick={() => setRow(row === i ? -1 : i)}
                  aria-expanded={row === i}
                >
                  <span>{r.t}</span>
                  <span
                    className={`${styles.plus} ${row === i ? styles.plusOpen : ""}`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`${styles.accBody} ${row === i ? styles.accBodyOpen : ""}`}
                >
                  <div className={styles.accInner}>{r.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`${styles.band} ${styles.reveal} ${shown ? styles.revealOn : ""}`}>
        <h3 className={styles.bandTitle}>MORE CERTIFICATES</h3>
        <div className={styles.bandRow}>
          {more.map((i) => (
            <CertCard
              key={i}
              idx={i}
              onOpen={(k, rect) => onOpen(k, rect)}
              className={styles.bandCard}
            />
          ))}
        </div>
      </div>

      {fromRect && landedSeq !== seq && (
        <div
          key={seq}
          ref={flyRef}
          className={styles.flyer}
          style={{
            left: fromRect.left,
            top: fromRect.top,
            width: fromRect.width,
            height: fromRect.height,
          }}
        >
          <img src={c.image} alt="" />
        </div>
      )}
    </section>
  );
}

/* ═════════════════════════════════════════════════════════
   7. MAIN COMPONENT
   ═════════════════════════════════════════════════════════ */
function Success() {
  const stageRef = useRef(null);
  const pillRef = useRef(null);
  const ctl = useRef({});
  const api = useRef({});

  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("walk"); // walk | focus
  const [view, setView] = useState("gallery"); // gallery | list
  const [detail, setDetail] = useState(null); // { idx, rect, seq }

  const openDetail = useCallback((idx, rect) => {
    setDetail((d) => ({
      idx,
      rect: rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null,
      seq: (d?.seq ?? 0) + 1,
    }));
  }, []);
  const closeDetail = useCallback(() => setDetail(null), []);

  api.current = { openDetail, view, setView, detailOpen: !!detail };

  /* Esc closes the list */
  useEffect(() => {
    if (view !== "list" || detail) return;
    const onKey = (e) => e.key === "Escape" && setView("gallery");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, detail]);

  /* ─────────────── THE 3D ROOM ─────────────── */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallMQ = window.matchMedia(SMALL_QUERY);
    let disposed = false;
    let raf = 0;
    let started = false;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch (err) {
      setView("list"); // no WebGL: fall back to the list
      setReady(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FFF9EC");
    scene.fog = new THREE.Fog("#FFF9EC", 10, 46);
    const cam = new THREE.PerspectiveCamera(56, 1, 0.05, 100);
    const aniso = renderer.capabilities.getMaxAnisotropy();

    const S = {
      small: smallMQ.matches,
      th: 0,
      target: 0,
      pose: { th: 0, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 },
      glide: null,
      mode: "walk",
      focus: null,
      picks: [],
      meshes: [],
      occluders: [],
      introT0: null,
      down: null,
      active: false,
    };
    const D = () => (S.small ? D_SMALL : D_DESKTOP);
    const walkPose = (th) =>
      S.small
        ? { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
        : { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
    S.th = S.target = D();
    S.pose = walkPose(S.th);

    /* ---- Room ---- */
    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({
        map: verticalTexture([
          [0, "#F5EBD8"],
          [0.2, "#FBF3E3"],
          [0.6, "#FBF3E3"],
          [0.86, "#F8EDD9"],
          [1, "#EFDFC4"],
        ]),
        side: THREE.BackSide,
      })
    );
    outerWall.position.y = H / 2;
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({
        map: verticalTexture([
          [0, "#F7EEDD"],
          [0.3, "#FFFAF0"],
          [0.8, "#FDF5E6"],
          [1, "#F1E1C6"],
        ]),
        side: THREE.FrontSide,
      })
    );
    pillar.position.y = H / 2;
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({
        map: radialTexture(1024, (512 * RIN) / R, [
          [0, "#EDD6B0"],
          [0.55, "#F3E1C3"],
          [1, "#EFDAB8"],
        ]),
      })
    );
    floor.rotation.x = -Math.PI / 2;
    const ceiling = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ color: "#FAF1E0", side: THREE.BackSide })
    );
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = H;
    scene.add(outerWall, pillar, floor, ceiling);
    S.occluders = [outerWall, pillar];

    /* ---- Prints ---- */
    const buildPrints = (imgs) => {
      const haloTex = radialTexture(256, 0, [
        [0, "rgba(255,255,255,.95)"],
        [0.35, "rgba(255,255,255,.95)"],
        [1, "rgba(255,255,255,0)"],
      ]);
      const shadowTex = radialTexture(256, 0, [
        [0, "rgba(120,90,50,.28)"],
        [0.25, "rgba(120,90,50,.28)"],
        [1, "rgba(120,90,50,0)"],
      ]);
      const haloMat = new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
      });
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      });
      const frameMat = new THREE.MeshBasicMaterial({ color: "#D3AA72" });
      const mats = CERTS.map((c, i) => ({
        print: new THREE.MeshBasicMaterial({
          map: certTexture(imgs[i], c, aniso),
        }),
        label: new THREE.MeshBasicMaterial({
          map: labelTexture(c, aniso),
          transparent: true,
          depthWrite: false,
        }),
      }));
      const haloGeo = new THREE.PlaneGeometry(2.1 * PW, 1.75 * PH);
      const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
      const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
      const printGeo = new THREE.PlaneGeometry(PW, PH);
      const LW = 1.6;
      const labelGeo = new THREE.PlaneGeometry(LW, (LW * 240) / 1024);

      const make = (idx, a, radius, wall) => {
        const g = new THREE.Group();
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.set(0, PY + 0.05, 0.005);
        const sh = new THREE.Mesh(shadowGeo, shadowMat);
        sh.position.set(0.05, PY - 0.06, 0.01);
        const fr = new THREE.Mesh(frameGeo, frameMat);
        fr.position.set(0, PY, 0.045);
        const pr = new THREE.Mesh(printGeo, mats[idx].print);
        pr.position.set(0, PY, 0.077);
        const lb = new THREE.Mesh(labelGeo, mats[idx].label);
        lb.position.set(-PW / 2 + LW / 2, PY - PH / 2 - 0.3, 0.02);
        g.add(halo, sh, fr, pr, lb);
        g.position.set(radius * Math.cos(a), 0, radius * Math.sin(a));
        if (wall === "outer") g.lookAt(0, 0, 0);
        else g.lookAt(g.position.x * 2, 0, g.position.z * 2);
        scene.add(g);
        const pick = { mesh: pr, a, wall, idx };
        pr.userData.pick = pick;
        S.picks.push(pick);
        S.meshes.push(pr);
      };
      for (let s = 0; s < OUTER_N; s++)
        make(s % N, (s * TAU) / OUTER_N, 17.98, "outer");
      for (let k = 0; k < INNER_N; k++)
        make((k + 4) % N, ((k + 0.5) * TAU) / INNER_N, 12.22, "inner");
    };

    /* ---- Camera ---- */
    const applyPose = (p) => {
      const { th, r, yaw, y, pitch } = p;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const px = r * c;
      const pz = r * s;
      cam.position.set(px, y, pz);
      const tx = s;
      const tz = -c;
      const dx = Math.cos(yaw) * tx + Math.sin(yaw) * c;
      const dz = Math.cos(yaw) * tz + Math.sin(yaw) * s;
      cam.lookAt(px + dx, y + pitch, pz + dz);
    };

    const focusPose = (p, th0) => {
      const dist = S.small ? 3.7 : 3.2;
      const y = PY - (S.small ? 0.8 : 0.42);
      const a = p.a + TAU * Math.round((th0 - p.a) / TAU);
      return p.wall === "outer"
        ? { th: a, r: R - dist, yaw: Math.PI / 2, y, pitch: 0 }
        : { th: a, r: RIN + dist, yaw: -Math.PI / 2, y, pitch: 0 };
    };

    const dur = () => (reduceMQ.matches ? 0 : GLIDE_MS);

    const focusOn = (p) => {
      S.glide = {
        f: { ...S.pose },
        t: focusPose(p, S.pose.th),
        t0: performance.now(),
        dur: dur(),
        done: null,
      };
      S.mode = "focus";
      S.focus = p;
      setMode("focus");
      if (pillRef.current) pillRef.current.style.opacity = 0;
    };

    const stepBack = () => {
      if (S.mode !== "focus" || S.glide) return;
      S.glide = {
        f: { ...S.pose },
        t: walkPose(S.pose.th),
        t0: performance.now(),
        dur: dur(),
        done: null,
      };
      S.mode = "walk";
      S.focus = null;
      S.th = S.target = S.pose.th;
      if (S.down) S.down.rebase = true;
      setMode("walk");
      if (pillRef.current) pillRef.current.style.opacity = 0;
    };

    const step = (d) => {
      if (S.glide) return;
      if (S.mode === "focus") {
        stepBack();
        return;
      }
      S.target = (Math.round((S.target - D()) / STEP) - d) * STEP + D();
    };
    ctl.current = { step, stepBack };

    /* ---- Picking and projection ---- */
    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const pick = (cx, cy) => {
      const b = stage.getBoundingClientRect();
      mouse.set(((cx - b.left) / b.width) * 2 - 1, -((cy - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(mouse, cam);
      const hits = ray.intersectObjects([...S.meshes, ...S.occluders], false);
      return hits.length && hits[0].object.userData.pick
        ? hits[0].object.userData.pick
        : null;
    };
    const v3 = new THREE.Vector3();
    const projectRect = (mesh) => {
      cam.updateMatrixWorld();
      mesh.updateWorldMatrix(true, false);
      const b = stage.getBoundingClientRect();
      let x0 = 1e9;
      let y0 = 1e9;
      let x1 = -1e9;
      let y1 = -1e9;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
        v3.set((sx * PW) / 2, (sy * PH) / 2, 0);
        mesh.localToWorld(v3);
        v3.project(cam);
        const x = b.left + (v3.x * 0.5 + 0.5) * b.width;
        const y = b.top + (-v3.y * 0.5 + 0.5) * b.height;
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      });
      return { left: x0, top: y0, width: x1 - x0, height: y1 - y0 };
    };

    /* ---- Input ---- */
    const hover = (cx, cy) => {
      const p = pick(cx, cy);
      stage.style.cursor = p ? "pointer" : "grab";
      const pill = pillRef.current;
      if (!pill || S.small) return;
      if (S.mode === "focus" && !S.glide && p && p === S.focus) {
        pill.style.left = `${cx}px`;
        pill.style.top = `${cy}px`;
        pill.style.opacity = 1;
      } else pill.style.opacity = 0;
    };

    const onDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      S.down = { x: e.clientX, y: e.clientY, start: S.target, drag: false, rebase: false };
      S.active = true;
      try {
        stage.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    };
    const onMove = (e) => {
      const d = S.down;
      if (!d) {
        hover(e.clientX, e.clientY);
        return;
      }
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.drag && Math.hypot(dx, dy) > 6) {
        d.drag = true;
        stage.style.cursor = "grabbing";
        if (S.mode === "focus") stepBack();
      }
      if (d.drag && S.mode === "walk" && !S.glide) {
        if (d.rebase) {
          d.x = e.clientX;
          d.y = e.clientY;
          d.start = S.target;
          d.rebase = false;
          return;
        }
        const k = S.small ? 0.0042 : 0.0022;
        const v = S.small ? dx : Math.abs(dx) > Math.abs(dy) ? dx : dy;
        S.target = d.start + v * k;
      }
    };
    const onUp = (e) => {
      const d = S.down;
      S.down = null;
      stage.style.cursor = "grab";
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
      if (!d || d.drag || e.type === "pointercancel" || S.glide) return;
      const p = pick(e.clientX, e.clientY);
      if (S.mode === "focus") {
        if (p && p === S.focus) api.current.openDetail(p.idx, projectRect(p.mesh));
        else if (p) focusOn(p);
        else stepBack();
      } else if (p) focusOn(p);
    };
    const onLeave = () => {
      S.active = false;
      if (pillRef.current && !S.small) pillRef.current.style.opacity = 0;
    };
    const onWheel = (e) => {
      if (api.current.detailOpen || api.current.view !== "gallery") return;
      if (!CAPTURE_WHEEL_ALWAYS && !S.active) return;
      e.preventDefault();
      if (S.mode === "focus") {
        stepBack();
        return;
      }
      if (S.glide) return;
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      S.target += -dy * 0.0016;
    };
    const onKey = (e) => {
      if (api.current.detailOpen || api.current.view !== "gallery") return;
      if (e.key === "Escape") {
        stepBack();
        return;
      }
      if (!S.active && !CAPTURE_WHEEL_ALWAYS) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        step(1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        step(-1);
      }
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);

    /* ---- Resize ---- */
    const resize = () => {
      const w = stage.clientWidth || 1;
      const h = stage.clientHeight || 1;
      S.small = smallMQ.matches;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.fov = w >= h ? 56 : 70;
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    /* ---- Render loop ---- */
    let last = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const reduce = reduceMQ.matches;

      if (S.glide) {
        const g = S.glide;
        const t = g.dur <= 0 ? 1 : Math.min(1, (now - g.t0) / g.dur);
        S.pose = {
          th: lerp(g.f.th, g.t.th, e4(t)),
          yaw: lerp(g.f.yaw, g.t.yaw, e2(t)),
          r: lerp(g.f.r, g.t.r, e3(t)),
          y: lerp(g.f.y, g.t.y, e3(t)),
          pitch: lerp(g.f.pitch, g.t.pitch, e3(t)),
        };
        if (t >= 1) {
          S.glide = null;
          if (S.mode === "walk") S.th = S.target = S.pose.th;
        }
      } else if (S.mode === "walk") {
        S.th += (S.target - S.th) * (reduce ? 1 : 1 - Math.exp(-dt / 0.36));
        const base = walkPose(S.th);
        let k = 1;
        if (S.introT0 !== null) {
          const t = reduce ? 1 : Math.min(1, (now - S.introT0) / 1400);
          k = t >= 1 ? 0 : Math.pow(2, -10 * t);
        }
        S.pose = { ...base, th: S.th + 0.16 * k, r: base.r - 0.35 * k };
      }
      applyPose(S.pose);

      const pill = pillRef.current;
      if (pill && S.small) {
        if (S.mode === "focus" && !S.glide && S.focus && !api.current.detailOpen) {
          const r = projectRect(S.focus.mesh);
          pill.style.left = `${r.left + r.width / 2}px`;
          pill.style.top = `${r.top + r.height * 0.55}px`;
          pill.style.opacity = 1;
        } else pill.style.opacity = 0;
      }
      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(frame);

    /* ---- Start (textures + fonts, failsafe after 4 s) ---- */
    const start = () => {
      if (started || disposed) return;
      started = true;
      S.introT0 = performance.now();
      setReady(true);
    };
    Promise.all([Promise.all(CERTS.map((c) => loadImage(c.image))), fontsReady()]).then(
      ([imgs]) => {
        if (disposed) return;
        buildPrints(imgs);
        start();
      }
    );
    const failsafe = setTimeout(start, 4000);

    return () => {
      disposed = true;
      clearTimeout(failsafe);
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === stage)
        stage.removeChild(renderer.domElement);
    };
  }, []);

  const openFromList = useCallback(
    (idx, rect) => openDetail(idx, rect),
    [openDetail]
  );

  return (
    <section
      id="success"
      className={`${styles.root} ${ready ? styles.ready : ""}`}
    >
      {/* WebGL canvas goes in here */}
      <div className={styles.stage} ref={stageRef} />
      <div className={styles.veil} />

      {/* ───── Gallery UI ───── */}
      <div className={`${styles.gui} ${view === "list" ? styles.guiHidden : ""}`}>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => ctl.current.step?.(-1)}
            aria-label="Previous certificate"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => ctl.current.step?.(1)}
            aria-label="Next certificate"
          >
            →
          </button>
        </div>

        <div className={styles.hint}>
          {mode === "focus" ? (
            <>
              <Line i={0}>Click the certificate to open it</Line>
              <Line i={1}>Esc or click away to step back</Line>
            </>
          ) : (
            <>
              <Line i={0}>Drag to walk round</Line>
              <Line i={1}>Click a certificate to look closer</Line>
            </>
          )}
        </div>

        <div className={styles.toggle} role="group" aria-label="View">
          <button
            type="button"
            className={`${styles.tBtn} ${view === "gallery" ? styles.tOn : ""}`}
            onClick={() => setView("gallery")}
          >
            GALLERY
          </button>
          <button
            type="button"
            className={`${styles.tBtn} ${view === "list" ? styles.tOn : ""}`}
            onClick={() => setView("list")}
          >
            LIST
          </button>
        </div>

        <div className={styles.caption}>
          <p className={styles.kicker}>
            <Line i={2}>YOU ARE WALKING PAST</Line>
          </p>
          <div className={styles.capRow}>
            <h2 className={styles.headline}>
              <Line i={3}>SUCCESS</Line>
            </h2>
            <button
              type="button"
              className={styles.enter}
              onClick={() => setView("list")}
            >
              <Line i={4}>ENTER THE COLLECTION →</Line>
            </button>
          </div>
        </div>
      </div>

      <div ref={pillRef} className={styles.pill}>
        OPEN THE CERTIFICATE
      </div>

      {/* ───── List view ───── */}
      <div className={`${styles.list} ${view === "list" ? styles.listOn : ""}`}>
        <div className={styles.listHead}>
          <h2 className={styles.listTitle}>SUCCESS — ALL CERTIFICATES</h2>
          <button
            type="button"
            className={styles.listBack}
            onClick={() => setView("gallery")}
          >
            ← GALLERY
          </button>
        </div>
        <div className={styles.listGrid}>
          {CERTS.map((_, i) => (
            <CertCard key={i} idx={i} onOpen={openFromList} />
          ))}
        </div>
      </div>

      {/* ───── Detail page ───── */}
      {detail && (
        <Detail
          idx={detail.idx}
          fromRect={detail.rect}
          seq={detail.seq}
          onClose={closeDetail}
          onOpen={openDetail}
        />
      )}
    </section>
  );
}

export default Success;
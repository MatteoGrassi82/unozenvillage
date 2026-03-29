import { useState, useEffect, useRef } from "react";

const VIDEO_URL = "https://s3.amazonaws.com/webflow-prod-assets/6935ed01e1dd66f3db9dacf0/69c8eb6a19d02b7528c5366e_Video_Generation_From_Prompt.mp4";

const LOCATIONS = [
  {
    id: "openpsy",
    name: "La Biblioteca",
    kanji: "書庫",
    product: "OpenPsy",
    tagline: "La conoscenza che scorre",
    description: "Aggiornati in tempo reale con le ultime ricerche della letteratura scientifica mondiale, tradotta in italiano.",
    cta: "Accedi",
    ctaUrl: "#openpsy",
    x: 44, y: 76, w: 12, h: 18,
  },
  {
    id: "zengest",
    name: "Il Giardino Zen",
    kanji: "庭園",
    product: "ZenGest",
    tagline: "Il tuo assistente clinico",
    description: "Il tuo assistente clinico, pronto a lavorare al tuo fianco per registrare le sedute, generare note e tenere traccia del percorso dei tuoi pazienti.",
    cta: "Accedi",
    ctaUrl: "#zengest",
    x: 48, y: 28, w: 12, h: 18,
  },
  {
    id: "academy",
    name: "Il Dojo",
    kanji: "道場",
    product: "Academy",
    tagline: "Il cammino dell'apprendimento",
    description: "Percorsi di apprendimento per imparare ad integrare l'intelligenza artificiale nella tua professione. Sviluppa competenze nuove e rimani aggiornato con i migliori docenti del settore.",
    cta: "Accedi",
    ctaUrl: "#academy",
    x: 83, y: 23, w: 12, h: 18,
  },
  {
    id: "incubator",
    name: "La Fucina",
    kanji: "工房",
    product: "Incubatore",
    tagline: "Dove nascono le idee",
    description: "Incubatore di progetti nel campo della digital health AI driven in Italia.",
    cta: "Scopri",
    ctaUrl: "#incubator",
    x: 0, y: 40, w: 20, h: 35,
  },
  {
    id: "consulting",
    name: "La Casa del Tè",
    kanji: "茶室",
    product: "Consulenza",
    tagline: "Conversazioni che trasformano",
    description: "Vuoi implementare l'intelligenza artificiale nella tua organizzazione? Vuoi sviluppare un progetto AI driven? Contattaci e organizzeremo un appuntamento per parlarne.",
    cta: "Contattaci",
    ctaUrl: "#consulting",
    x: 2, y: 4, w: 22, h: 30,
  },
  {
    id: "community",
    name: "La Piazza",
    kanji: "広場",
    product: "Community",
    tagline: "Dove i cammini si incontrano",
    description: "Eventi, networking e spazi di condivisione con altri professionisti. Entrando nell'universo Unozen, entri in una community che sta sperimentando e guidando le innovazioni.",
    cta: "Accedi",
    ctaUrl: "#community",
    x: 83, y: 79, w: 12, h: 18,
  },
];

function TypewriterText({ text, speed = 18 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  const idx = useRef(0);
  useEffect(() => {
    setDisplayed(""); idx.current = 0;
    const iv = setInterval(() => {
      if (idx.current < text.length) setDisplayed(text.slice(0, ++idx.current));
      else clearInterval(iv);
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);
  return <span>{displayed}<span style={{ animation: "blink 1s ease-in-out infinite", color: "#8a7a6a" }}>|</span></span>;
}

interface Location {
  id: string;
  name: string;
  kanji: string;
  product: string;
  tagline: string;
  description: string;
  cta: string;
  ctaUrl: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

function Hotspot({ loc, isHovered, isSelected, onHover, onSelect }: {
  loc: Location;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onSelect(loc.id); }}
      onMouseEnter={() => onHover(loc.id)}
      onMouseLeave={() => onHover(null)}
      style={{
        position: "absolute",
        left: `${loc.x}%`,
        top: `${loc.y}%`,
        width: `${loc.w}%`,
        height: `${loc.h}%`,
        cursor: "pointer",
        zIndex: isHovered || isSelected ? 10 : 2,
        borderRadius: "12px",
        transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        background: isSelected
          ? "radial-gradient(ellipse at center, rgba(255,240,200,0.35) 0%, rgba(255,220,150,0.15) 50%, transparent 75%)"
          : isHovered
          ? "radial-gradient(ellipse at center, rgba(255,240,200,0.22) 0%, rgba(255,220,150,0.08) 50%, transparent 75%)"
          : "transparent",
        boxShadow: isSelected
          ? "0 0 30px rgba(255,220,150,0.4), 0 0 60px rgba(255,200,100,0.15), inset 0 0 20px rgba(255,240,200,0.15)"
          : isHovered
          ? "0 0 20px rgba(255,220,150,0.25), inset 0 0 12px rgba(255,240,200,0.08)"
          : "none",
        border: isSelected
          ? "1.5px solid rgba(255,220,150,0.35)"
          : isHovered
          ? "1px solid rgba(255,220,150,0.18)"
          : "1px solid transparent",
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 5,
        transition: "all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.55rem, 0.9vw, 0.82rem)",
          fontWeight: 500,
          fontStyle: "italic",
          color: isHovered || isSelected ? "#f5e8c8" : "#d8c9a8",
          letterSpacing: "0.5px",
          textAlign: "center",
          textShadow: isHovered || isSelected
            ? "0 0 12px rgba(255,220,140,0.7), 0 1px 3px rgba(0,0,0,0.9)"
            : "0 1px 4px rgba(0,0,0,0.85), 0 0 6px rgba(0,0,0,0.6)",
          transition: "all 0.35s ease",
          transform: isHovered || isSelected ? "scale(1.06)" : "scale(1)",
          lineHeight: 1.2,
        }}>
          {loc.name}
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.38rem, 0.55vw, 0.5rem)",
          color: isHovered || isSelected ? "#c8a86a" : "#8a7a58",
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginTop: "3px",
          textAlign: "center",
          textShadow: "0 1px 3px rgba(0,0,0,0.9)",
          transition: "all 0.35s ease",
        }}>
          {loc.product}
        </div>
      </div>

      {isSelected && (
        <div style={{
          position: "absolute",
          inset: "-6px",
          borderRadius: "16px",
          border: "1.5px solid rgba(255,220,150,0.3)",
          animation: "pulse-ring 2s ease-out infinite",
          pointerEvents: "none",
        }} />
      )}
    </div>
  );
}

function DetailPanel({ location, onClose }: { location: Location; onClose: () => void }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => setVis(true))); }, []);
  const close = () => { setVis(false); setTimeout(onClose, 350); };

  return (
    <div onClick={close} style={{
      position: "fixed", inset: 0, zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: vis ? "rgba(0,0,0,0.55)" : "transparent",
      backdropFilter: vis ? "blur(6px)" : "none",
      transition: "all 0.4s ease", padding: "20px",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: "520px",
        background: "linear-gradient(170deg, #faf5ed 0%, #f2ece0 50%, #ede5d6 100%)",
        border: "2px solid #c8b898", borderRadius: "14px",
        boxShadow: "0 24px 64px rgba(0,0,0,0.35), 0 0 0 1px rgba(200,180,150,0.2)",
        transform: vis ? "translateY(0) scale(1)" : "translateY(24px) scale(0.96)",
        opacity: vis ? 1 : 0,
        transition: "all 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        overflow: "hidden",
      }}>
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #c4a67a, transparent)" }} />

        <div style={{ padding: "22px 26px 10px", display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{
            fontFamily: "serif", fontSize: "2.4rem", color: "#c4a67a", lineHeight: 1, opacity: 0.5,
            fontWeight: 300,
          }}>{location.kanji}</div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.25rem", fontWeight: 600, fontStyle: "italic", color: "#3a2e1e",
            }}>{location.name}</div>
            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.62rem", color: "#8a7a6a", letterSpacing: "3px",
              textTransform: "uppercase", marginTop: "3px",
            }}>{location.product} — {location.tagline}</div>
          </div>
          <div onClick={close} style={{
            width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#a09080", fontSize: "1.4rem", borderRadius: "50%",
            border: "1px solid #ddd0c0", transition: "all 0.2s", flexShrink: 0,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#ede5d6"; e.currentTarget.style.color = "#5a4a3a"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#a09080"; }}
          >×</div>
        </div>

        <svg viewBox="0 0 500 6" style={{ width: "100%", height: "6px", display: "block", margin: "4px 0" }}>
          <path d="M0,3 Q60,1 120,3 Q180,5 240,2 Q300,4 360,3 Q420,1 500,3" stroke="#d0c0a8" strokeWidth="0.7" fill="none" />
        </svg>

        <div style={{ padding: "10px 26px 18px" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1rem", lineHeight: 2, color: "#4a3e2e",
          }}>
            <TypewriterText text={location.description} />
          </div>
        </div>

        <div style={{ padding: "0 26px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href={location.ctaUrl} style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.82rem", fontWeight: 600, color: "#5a4020",
            letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none",
            padding: "10px 26px", border: "2px solid #c4a67a", borderRadius: "8px",
            background: "linear-gradient(135deg, #f5edd8, #ede0c8)",
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#c4a67a"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg, #f5edd8, #ede0c8)"; e.currentTarget.style.color = "#5a4020"; }}
          >{location.cta} →</a>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.58rem", color: "#c0b0a0", fontStyle: "italic",
          }}>clicca fuori per chiudere</span>
        </div>
      </div>
    </div>
  );
}

export default function UnozenVillageMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => { setTimeout(() => setLoaded(true), 200); }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const markLoaded = () => setVideoLoaded(true);
    v.addEventListener("loadeddata", markLoaded);
    v.addEventListener("canplay", markLoaded);
    v.addEventListener("playing", markLoaded);
    v.play().catch(() => {});
    return () => {
      v.removeEventListener("loadeddata", markLoaded);
      v.removeEventListener("canplay", markLoaded);
      v.removeEventListener("playing", markLoaded);
    };
  }, []);

  const selLoc = LOCATIONS.find(l => l.id === selected);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#1a1610",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #1a1610; }
        @keyframes blink { 0%,100%{opacity:0} 50%{opacity:0.6} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(1.08); opacity: 0; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      <div style={{
        textAlign: "center",
        padding: "clamp(20px, 4vh, 48px) 20px clamp(10px, 2vh, 24px)",
        position: "relative", zIndex: 5,
        animation: loaded ? "fadeUp 0.8s ease 0.1s both" : "none",
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.5rem, 0.85vw, 0.65rem)",
          fontWeight: 300, color: "#6a5a40", letterSpacing: "7px", textTransform: "uppercase",
          marginBottom: "8px",
        }}>L'Ecosistema</div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(2rem, 5vw, 3.4rem)",
          fontWeight: 300, fontStyle: "italic", color: "#e8dcc8",
          letterSpacing: "6px", lineHeight: 1,
        }}>Unozen</h1>
        <div style={{
          width: "40px", height: "1px",
          background: "linear-gradient(90deg, transparent, #c4a67a, transparent)",
          margin: "14px auto 12px",
        }} />
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.7rem, 1.1vw, 0.9rem)",
          fontWeight: 300, fontStyle: "italic", color: "#6a5a48",
          letterSpacing: "2px",
        }}>Esplora il villaggio. Scopri il tuo cammino.</p>
      </div>

      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        padding: "0 clamp(12px, 2vw, 32px) clamp(12px, 2vw, 32px)",
        position: "relative", zIndex: 5,
      }}>
        <div
          onClick={() => selected && setSelected(null)}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1100px",
            borderRadius: "14px",
            overflow: "hidden",
            border: "1px solid rgba(200,180,140,0.12)",
            boxShadow: "0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,180,140,0.06)",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "scale(1)" : "scale(0.98)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          }}
        >
          <div style={{ position: "relative", width: "100%", paddingBottom: "56.25%" }}>
            <video
              ref={videoRef}
              src={VIDEO_URL}
              autoPlay
              loop
              muted
              playsInline
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover",
                display: "block",
                opacity: videoLoaded ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(90deg, #1a1610 25%, #2a2418 50%, #1a1610 75%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.5s ease infinite",
              opacity: videoLoaded ? 0 : 1,
              transition: "opacity 0.8s ease",
              pointerEvents: "none",
            }} />
          </div>

          {LOCATIONS.map(loc => (
            <Hotspot
              key={loc.id}
              loc={loc}
              isHovered={hovered === loc.id}
              isSelected={selected === loc.id}
              onHover={setHovered}
              onSelect={id => setSelected(id === selected ? null : id)}
            />
          ))}

          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(20,16,10,0.4) 100%)",
            pointerEvents: "none", zIndex: 1,
          }} />
        </div>
      </div>

      <div style={{
        textAlign: "center",
        padding: "clamp(8px, 1.5vh, 16px) 20px clamp(16px, 3vh, 32px)",
        position: "relative", zIndex: 5,
        animation: loaded ? "fadeUp 0.8s ease 0.4s both" : "none",
      }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.6rem, 0.9vw, 0.75rem)",
          fontWeight: 300, fontStyle: "italic",
          color: hovered ? "#c8b898" : "#3a3028",
          transition: "color 0.4s ease",
          letterSpacing: "2px",
        }}>
          {hovered
            ? LOCATIONS.find(l => l.id === hovered)?.tagline
            : "Clicca su un luogo per esplorare"}
        </p>
      </div>

      {selLoc && <DetailPanel location={selLoc} onClose={() => setSelected(null)} />}
    </div>
  );
}

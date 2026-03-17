import { LiquidEffectAnimation } from "@/components/ui/liquid-effect-animation"

export default function Home() {
  return (
    <>
      <LiquidEffectAnimation
        text={["哈哈哈哈哈哈哈哈"]}
        backgroundColor="#fafafa"
        textColor="#1d1d1f"
      />
      <nav style={{
        position: "fixed",
        top: "28px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: "4px",
        padding: "6px 8px",
        borderRadius: "100px",
        background: "rgba(20,20,20,0.45)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.18)",
        zIndex: 100,
      }}>
        {["Work", "Studio", "About", "Contact"].map((item) => (
          <a key={item} href="#" style={{
            padding: "6px 16px",
            borderRadius: "100px",
            fontSize: "13px",
            fontWeight: 400,
            letterSpacing: "0.02em",
            color: "rgba(255,255,255,0.9)",
            textDecoration: "none",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}>{item}</a>
        ))}
      </nav>
    </>
  )
}

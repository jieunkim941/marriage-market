import { useState, useEffect } from "react";

interface Props {
  onStart: () => void;
}

export default function Landing({ onStart }: Props) {
  const [count, setCount] = useState(127843);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3) + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.badge}>HOT</div>
        <h1 style={styles.headline}>
          내 스펙은 결혼시장에서
          <br />
          <span style={styles.highlight}>상위 몇 %</span>일까?
        </h1>
        <p style={styles.sub}>
          결정사에서만 보던 데이터를,
          <br />
          현실적인 기준으로 가볍게 확인해보세요
        </p>

        <div style={styles.counterBox}>
          <div style={styles.counterLabel}>지금까지</div>
          <div style={styles.counterNumber}>
            {count.toLocaleString()}
            <span style={styles.counterUnit}>명</span>
          </div>
          <div style={styles.counterLabel}>이 참여했어요</div>
        </div>
      </div>

      <div style={styles.bottomArea}>
        <button style={styles.cta} onClick={onStart}>
          5분 만에 내 위치 알아보기
        </button>
        <p style={styles.disclaimer}>
          본 결과는 참고용이며 재미를 위한 분석입니다.
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #1a1040 0%, #2d1b69 40%, #1a1040 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "60px 24px 32px",
    color: "#ffffff",
    position: "relative",
    overflow: "hidden",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    flex: 1,
    justifyContent: "center",
  },
  badge: {
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    color: "#1a1040",
    fontSize: 12,
    fontWeight: 800,
    padding: "4px 16px",
    borderRadius: 20,
    marginBottom: 24,
    letterSpacing: 2,
  },
  headline: {
    fontSize: 28,
    fontWeight: 800,
    lineHeight: 1.4,
    margin: "0 0 16px",
    letterSpacing: -0.5,
  },
  highlight: {
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: 32,
  },
  sub: {
    fontSize: 15,
    color: "rgba(255,255,255,0.65)",
    lineHeight: 1.7,
    margin: "0 0 40px",
  },
  counterBox: {
    background: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: "20px 40px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  counterLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
  },
  counterNumber: {
    fontSize: 42,
    fontWeight: 800,
    color: "#d4a843",
    margin: "4px 0",
    fontVariantNumeric: "tabular-nums",
  },
  counterUnit: {
    fontSize: 18,
    color: "rgba(255,255,255,0.7)",
    marginLeft: 4,
  },
  bottomArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
  cta: {
    width: "100%",
    padding: "18px 0",
    fontSize: 17,
    fontWeight: 700,
    color: "#1a1040",
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    border: "none",
    borderRadius: 14,
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(212,168,67,0.4)",
  },
  disclaimer: {
    fontSize: 11,
    color: "rgba(255,255,255,0.35)",
    margin: 0,
  },
};

import { useState, useEffect } from "react";

interface Props {
  onReveal: () => void;
}

export default function Paywall({ onReveal }: Props) {
  const skipAnim = new URLSearchParams(window.location.search).get("page") === "paywall";
  const [progress, setProgress] = useState(skipAnim ? 100 : 0);
  const [showPaywall, setShowPaywall] = useState(skipAnim);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowPaywall(true), 500);
          return 100;
        }
        return p + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {!showPaywall ? (
        <div style={styles.loadingArea}>
          <div style={styles.spinner} />
          <h2 style={styles.loadingTitle}>
            당신의 결혼시장 포지션을
            <br />
            분석 중입니다...
          </h2>
          <div style={styles.loadingBarBg}>
            <div style={{ ...styles.loadingBarFill, width: `${progress}%` }} />
          </div>
          <p style={styles.loadingPercent}>{progress}%</p>
          <div style={styles.loadingSteps}>
            <p style={{ ...styles.loadingStep, opacity: progress > 20 ? 1 : 0.3 }}>
              ✓ 기본 정보 분석 완료
            </p>
            <p style={{ ...styles.loadingStep, opacity: progress > 50 ? 1 : 0.3 }}>
              ✓ 동일 연령대 비교 중
            </p>
            <p style={{ ...styles.loadingStep, opacity: progress > 80 ? 1 : 0.3 }}>
              ✓ 종합 랭킹 산출 중
            </p>
          </div>
        </div>
      ) : (
        <div style={styles.paywallArea}>
          <h2 style={styles.paywallTitle}>분석이 완료되었습니다!</h2>
          <p style={styles.paywallSub}>
            당신의 결혼시장 포지션이 준비되었어요
          </p>

          {/* Blurred preview */}
          <div style={styles.previewCard}>
            <div style={styles.blurOverlay}>
              <div style={styles.blurredRank}>상위</div>
              <div style={styles.blurredPercent}>??%</div>
              <div style={styles.fakeGraph}>
                {[40, 65, 80, 55, 70, 45].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.fakeBar,
                      height: h,
                      opacity: 0.3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Payment card */}
          <div style={styles.paymentCard}>
            <div style={styles.paymentBadge}>PREMIUM</div>
            <h3 style={styles.paymentTitle}>결과 전체 보기</h3>
            <ul style={styles.paymentFeatures}>
              <li>종합 랭킹 & 퍼센트</li>
              <li>6개 항목별 상세 분석</li>
              <li>강점 & 보완점 코멘트</li>
              <li>PDF 리포트 저장</li>
            </ul>
            <div style={styles.priceRow}>
              <span style={styles.priceOld}>9,900원</span>
              <span style={styles.priceNew}>3,900원</span>
            </div>
            <button style={styles.payBtn} onClick={onReveal}>
              결과 확인하기
            </button>
            <p style={styles.payNotice}>
              실제 결제는 발생하지 않습니다 (프로토타입)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #1a1040 0%, #231555 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 24px",
    color: "#ffffff",
  },
  loadingArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    width: "100%",
  },
  spinner: {
    width: 48,
    height: 48,
    border: "3px solid rgba(255,255,255,0.1)",
    borderTopColor: "#d4a843",
    borderRadius: "50%",
    marginBottom: 24,
    animation: "spin 1s linear infinite",
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: 700,
    lineHeight: 1.5,
    margin: "0 0 32px",
  },
  loadingBarBg: {
    width: "100%",
    height: 6,
    background: "rgba(255,255,255,0.1)",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  loadingBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #d4a843, #f0d078)",
    borderRadius: 3,
    transition: "width 0.1s linear",
  },
  loadingPercent: {
    fontSize: 14,
    color: "#d4a843",
    margin: "0 0 32px",
  },
  loadingSteps: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "flex-start",
  },
  loadingStep: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    margin: 0,
    transition: "opacity 0.3s",
  },
  paywallArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    width: "100%",
  },
  paywallTitle: {
    fontSize: 22,
    fontWeight: 700,
    margin: "0 0 8px",
  },
  paywallSub: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    margin: "0 0 24px",
  },
  previewCard: {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    border: "1px solid rgba(255,255,255,0.08)",
    position: "relative",
    overflow: "hidden",
  },
  blurOverlay: {
    filter: "blur(8px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  },
  blurredRank: {
    fontSize: 16,
    color: "rgba(255,255,255,0.6)",
  },
  blurredPercent: {
    fontSize: 48,
    fontWeight: 800,
    color: "#d4a843",
  },
  fakeGraph: {
    display: "flex",
    alignItems: "flex-end",
    gap: 8,
    height: 80,
    marginTop: 16,
  },
  fakeBar: {
    width: 32,
    background: "linear-gradient(180deg, #d4a843, #8b6914)",
    borderRadius: 4,
  },
  paymentCard: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    padding: 28,
    border: "1px solid rgba(212,168,67,0.3)",
  },
  paymentBadge: {
    display: "inline-block",
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    color: "#1a1040",
    fontSize: 11,
    fontWeight: 800,
    padding: "3px 12px",
    borderRadius: 12,
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  paymentTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: "0 0 16px",
  },
  paymentFeatures: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 20px",
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
  },
  priceRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  priceOld: {
    fontSize: 16,
    color: "rgba(255,255,255,0.35)",
    textDecoration: "line-through",
  },
  priceNew: {
    fontSize: 28,
    fontWeight: 800,
    color: "#d4a843",
  },
  payBtn: {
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
    marginBottom: 12,
  },
  payNotice: {
    fontSize: 12,
    color: "rgba(255,255,255,0.35)",
    margin: 0,
  },
};

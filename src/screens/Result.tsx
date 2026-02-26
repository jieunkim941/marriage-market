import { useState } from "react";

interface Props {
  data: Record<string, any>;
}

const RANK_PERCENT = 12;
const RANK_GRADE = "A";

const statLabels = ["연봉", "자산", "직업\n안정성", "외모", "라이프\n스타일", "나이\n경쟁력"];
const statValues = [82, 68, 75, 70, 65, 88];

function HexagonChart() {
  const cx = 120,
    cy = 120,
    r = 90;
  const angles = statLabels.map((_, i) => (Math.PI * 2 * i) / 6 - Math.PI / 2);

  const dataPoints = angles
    .map((a, i) => {
      const v = (statValues[i] / 100) * r;
      return `${cx + v * Math.cos(a)},${cy + v * Math.sin(a)}`;
    })
    .join(" ");

  // Grid lines
  const gridLines = [0.25, 0.5, 0.75, 1].map((scale) =>
    angles
      .map((a) => `${cx + r * scale * Math.cos(a)},${cy + r * scale * Math.sin(a)}`)
      .join(" ")
  );

  return (
    <svg viewBox="0 0 240 240" style={{ width: "100%", maxWidth: 280 }}>
      {/* Grid */}
      {gridLines.map((pts, i) => (
        <polygon
          key={i}
          points={pts}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={1}
        />
      ))}
      {/* Axes */}
      {angles.map((a, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={cx + r * Math.cos(a)}
          y2={cy + r * Math.sin(a)}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={1}
        />
      ))}
      {/* Data */}
      <polygon
        points={dataPoints}
        fill="rgba(212,168,67,0.2)"
        stroke="#d4a843"
        strokeWidth={2}
      />
      {/* Dots */}
      {angles.map((a, i) => {
        const v = (statValues[i] / 100) * r;
        return (
          <circle
            key={i}
            cx={cx + v * Math.cos(a)}
            cy={cy + v * Math.sin(a)}
            r={4}
            fill="#d4a843"
          />
        );
      })}
      {/* Labels */}
      {angles.map((a, i) => {
        const lx = cx + (r + 22) * Math.cos(a);
        const ly = cy + (r + 22) * Math.sin(a);
        const lines = statLabels[i].split("\n");
        return (
          <text
            key={i}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(255,255,255,0.6)"
            fontSize={10}
          >
            {lines.map((line, li) => (
              <tspan key={li} x={lx} dy={li === 0 ? 0 : 12}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}

function DistributionChart() {
  const bins = [3, 5, 8, 14, 22, 28, 18, 12, 7, 4];
  const maxVal = Math.max(...bins);
  const myBin = 7; // index where user falls (top 12%)

  return (
    <div style={distStyles.wrap}>
      <div style={distStyles.chart}>
        {bins.map((v, i) => (
          <div key={i} style={distStyles.barCol}>
            <div
              style={{
                ...distStyles.bar,
                height: `${(v / maxVal) * 100}%`,
                background:
                  i === myBin
                    ? "linear-gradient(180deg, #d4a843, #8b6914)"
                    : "rgba(255,255,255,0.12)",
              }}
            >
              {i === myBin && <div style={distStyles.marker}>나</div>}
            </div>
          </div>
        ))}
      </div>
      <div style={distStyles.xAxis}>
        <span>하위</span>
        <span>상위</span>
      </div>
    </div>
  );
}

const distStyles: Record<string, React.CSSProperties> = {
  wrap: { width: "100%" },
  chart: {
    display: "flex",
    alignItems: "flex-end",
    gap: 6,
    height: 120,
    padding: "0 8px",
  },
  barCol: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    height: "100%",
  },
  bar: {
    borderRadius: 4,
    position: "relative",
    minHeight: 4,
  },
  marker: {
    position: "absolute",
    top: -24,
    left: "50%",
    transform: "translateX(-50%)",
    background: "#d4a843",
    color: "#1a1040",
    fontSize: 11,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 10,
    whiteSpace: "nowrap",
  },
  xAxis: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 8,
    fontSize: 11,
    color: "rgba(255,255,255,0.35)",
    padding: "0 8px",
  },
};

export default function Result({ data }: Props) {
  const [email, setEmail] = useState("");

  return (
    <div style={styles.container}>
      {/* Main Result */}
      <div style={styles.mainCard}>
        <p style={styles.resultLabel}>대한민국 결혼시장</p>
        <div style={styles.percentRow}>
          <span style={styles.percentPrefix}>상위</span>
          <span style={styles.percentNum}>{RANK_PERCENT}</span>
          <span style={styles.percentSign}>%</span>
        </div>
        <div style={styles.gradeBadge}>RANK {RANK_GRADE}</div>
        <p style={styles.resultSub}>
          동일 연령대({data.age || 30}세) 기준 상위 {RANK_PERCENT}%
        </p>
      </div>

      {/* Hexagon */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>항목별 분석</h3>
        <div style={styles.chartCard}>
          <HexagonChart />
          <div style={styles.statList}>
            {statLabels.map((label, i) => (
              <div key={i} style={styles.statRow}>
                <span style={styles.statLabel}>{label.replace("\n", " ")}</span>
                <div style={styles.statBarBg}>
                  <div
                    style={{
                      ...styles.statBarFill,
                      width: `${statValues[i]}%`,
                    }}
                  />
                </div>
                <span style={styles.statValue}>{statValues[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Distribution */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>전체 분포에서 내 위치</h3>
        <div style={styles.chartCard}>
          <DistributionChart />
        </div>
      </div>

      {/* Comments */}
      <div style={styles.section}>
        <div style={styles.commentCard}>
          <div style={styles.commentIcon}>💪</div>
          <h4 style={styles.commentTitle}>이런 점이 강점이에요</h4>
          <ul style={styles.commentList}>
            <li>나이 경쟁력이 매우 높습니다</li>
            <li>연봉이 동일 연령대 대비 상위권입니다</li>
            <li>직업 안정성이 좋은 편입니다</li>
          </ul>
        </div>
        <div style={{ ...styles.commentCard, marginTop: 12 }}>
          <div style={styles.commentIcon}>📈</div>
          <h4 style={styles.commentTitle}>보완하면 좋은 요소</h4>
          <ul style={styles.commentList}>
            <li>자산 항목에서 순자산을 늘려보세요</li>
            <li>라이프스타일 점수를 높이면 종합 순위가 올라갑니다</li>
          </ul>
        </div>
      </div>

      {/* Report Save */}
      <div style={styles.section}>
        <div style={styles.saveCard}>
          <h4 style={styles.saveTitle}>리포트 저장하기</h4>
          <p style={styles.saveSub}>이메일로 PDF 리포트를 받아보세요</p>
          <input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.emailInput}
          />
          <button style={styles.saveBtn}>리포트 PDF로 받아보기</button>
        </div>
      </div>

      {/* Disclaimer */}
      <p style={styles.disclaimer}>
        본 결과는 통계적 참고용이며,
        <br />
        실제 결혼 가능성을 보장하지 않습니다.
      </p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #1a1040 0%, #231555 50%, #1a1040 100%)",
    padding: "40px 24px 48px",
    color: "#ffffff",
  },
  mainCard: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: 20,
    padding: "36px 24px",
    textAlign: "center",
    border: "1px solid rgba(212,168,67,0.2)",
    marginBottom: 24,
  },
  resultLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.5)",
    margin: "0 0 8px",
  },
  percentRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "center",
    gap: 4,
  },
  percentPrefix: {
    fontSize: 18,
    color: "rgba(255,255,255,0.7)",
    fontWeight: 500,
  },
  percentNum: {
    fontSize: 72,
    fontWeight: 900,
    color: "#d4a843",
    lineHeight: 1,
  },
  percentSign: {
    fontSize: 28,
    color: "#d4a843",
    fontWeight: 700,
  },
  gradeBadge: {
    display: "inline-block",
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    color: "#1a1040",
    fontSize: 14,
    fontWeight: 800,
    padding: "6px 20px",
    borderRadius: 20,
    marginTop: 12,
    letterSpacing: 2,
  },
  resultSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
    marginTop: 16,
    marginBottom: 0,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 700,
    margin: "0 0 12px",
    color: "rgba(255,255,255,0.9)",
  },
  chartCard: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 20,
    border: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
  },
  statList: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  statRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  statLabel: {
    width: 70,
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    flexShrink: 0,
  },
  statBarBg: {
    flex: 1,
    height: 6,
    background: "rgba(255,255,255,0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  statBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #d4a843, #f0d078)",
    borderRadius: 3,
  },
  statValue: {
    width: 28,
    fontSize: 13,
    fontWeight: 700,
    color: "#d4a843",
    textAlign: "right",
  },
  commentCard: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 20,
    border: "1px solid rgba(255,255,255,0.08)",
  },
  commentIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  commentTitle: {
    fontSize: 15,
    fontWeight: 700,
    margin: "0 0 12px",
  },
  commentList: {
    margin: 0,
    paddingLeft: 18,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    lineHeight: 1.5,
  },
  saveCard: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 24,
    border: "1px solid rgba(255,255,255,0.08)",
    textAlign: "center",
  },
  saveTitle: {
    fontSize: 17,
    fontWeight: 700,
    margin: "0 0 6px",
  },
  saveSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
    margin: "0 0 16px",
  },
  emailInput: {
    width: "100%",
    padding: "14px 16px",
    fontSize: 15,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 10,
    color: "#ffffff",
    outline: "none",
    marginBottom: 12,
    boxSizing: "border-box" as const,
  },
  saveBtn: {
    width: "100%",
    padding: "16px 0",
    fontSize: 16,
    fontWeight: 700,
    color: "#1a1040",
    background: "linear-gradient(135deg, #d4a843, #f0d078)",
    border: "none",
    borderRadius: 14,
    cursor: "pointer",
  },
  disclaimer: {
    fontSize: 11,
    color: "rgba(255,255,255,0.3)",
    textAlign: "center",
    lineHeight: 1.6,
    marginTop: 32,
  },
};

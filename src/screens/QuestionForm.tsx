import { useState } from "react";

interface Props {
  onComplete: (data: Record<string, any>) => void;
}

interface QuestionConfig {
  id: string;
  title: string;
  type: "slider" | "select" | "likert" | "asset";
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  likertItems?: string[];
}

const questions: QuestionConfig[] = [
  {
    id: "age",
    title: "현재 나이는 어떻게 되시나요?",
    type: "slider",
    min: 20,
    max: 50,
    step: 1,
    unit: "세",
  },
  {
    id: "salary",
    title: "현재 연봉은 어느 정도인가요?",
    type: "slider",
    min: 2000,
    max: 20000,
    step: 500,
    unit: "만원",
  },
  {
    id: "job",
    title: "현재 직업을 선택해주세요",
    type: "select",
    options: [
      "대기업 / 중견기업",
      "공기업 / 공무원",
      "전문직 (의사, 변호사 등)",
      "IT / 스타트업",
      "자영업 / 프리랜서",
      "기타",
    ],
  },
  {
    id: "asset",
    title: "보유 자산을 입력해주세요",
    type: "asset",
  },
  {
    id: "appearance",
    title: "외모에 대한 본인의 평가는?",
    type: "likert",
    likertItems: [
      "주변에서 외모 칭찬을 받는 편이다",
      "첫인상에 자신 있는 편이다",
      "소개팅에서 외모로 호감을 받은 경험이 있다",
    ],
  },
  {
    id: "extra",
    title: "추가 정보를 입력해주세요",
    type: "select",
    options: [
      "대학원 이상",
      "4년제 대졸",
      "전문대졸",
      "고졸 이하",
    ],
  },
];

const TOTAL = questions.length;

export default function QuestionForm({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({
    age: 30,
    salary: 5000,
    job: "",
    cash: 5000,
    realestate: 0,
    debt: 0,
    appearance: [2, 2, 2],
    extra: "",
  });

  const q = questions[step];

  const setAnswer = (key: string, value: any) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < TOTAL - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderInput = () => {
    switch (q.type) {
      case "slider":
        return (
          <div style={styles.sliderWrap}>
            <div style={styles.sliderValue}>
              {(answers[q.id] as number).toLocaleString()}
              <span style={styles.sliderUnit}>{q.unit}</span>
            </div>
            <input
              type="range"
              min={q.min}
              max={q.max}
              step={q.step}
              value={answers[q.id]}
              onChange={(e) => setAnswer(q.id, Number(e.target.value))}
              style={styles.slider}
            />
            <div style={styles.sliderRange}>
              <span>{q.min?.toLocaleString()}{q.unit}</span>
              <span>{q.max?.toLocaleString()}{q.unit}</span>
            </div>
          </div>
        );

      case "select":
        return (
          <div style={styles.optionList}>
            {q.options?.map((opt) => (
              <button
                key={opt}
                style={{
                  ...styles.optionBtn,
                  ...(answers[q.id] === opt ? styles.optionBtnActive : {}),
                }}
                onClick={() => setAnswer(q.id, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        );

      case "asset":
        return (
          <div style={styles.assetWrap}>
            {[
              { key: "cash", label: "현금 및 금융자산" },
              { key: "realestate", label: "부동산" },
              { key: "debt", label: "대출 / 부채" },
            ].map(({ key, label }) => (
              <div key={key} style={styles.assetRow}>
                <label style={styles.assetLabel}>{label}</label>
                <div style={styles.assetInputWrap}>
                  <input
                    type="number"
                    value={answers[key]}
                    onChange={(e) => setAnswer(key, Number(e.target.value))}
                    style={styles.assetInput}
                  />
                  <span style={styles.assetUnit}>만원</span>
                </div>
              </div>
            ))}
            <div style={styles.netAsset}>
              순자산: {((answers.cash || 0) + (answers.realestate || 0) - (answers.debt || 0)).toLocaleString()}만원
            </div>
          </div>
        );

      case "likert":
        return (
          <div style={styles.likertWrap}>
            {q.likertItems?.map((item, idx) => (
              <div key={idx} style={styles.likertItem}>
                <p style={styles.likertText}>{item}</p>
                <div style={styles.likertOptions}>
                  {["전혀\n아니다", "아니다", "보통", "그렇다", "매우\n그렇다"].map(
                    (label, li) => (
                      <button
                        key={li}
                        style={{
                          ...styles.likertBtn,
                          ...(answers.appearance[idx] === li
                            ? styles.likertBtnActive
                            : {}),
                        }}
                        onClick={() => {
                          const newApp = [...answers.appearance];
                          newApp[idx] = li;
                          setAnswer("appearance", newApp);
                        }}
                      >
                        {label}
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      {/* Progress */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={handleBack} disabled={step === 0}>
          ←
        </button>
        <div style={styles.progressWrap}>
          <div style={styles.progressBg}>
            <div
              style={{
                ...styles.progressFill,
                width: `${((step + 1) / TOTAL) * 100}%`,
              }}
            />
          </div>
          <span style={styles.stepText}>
            {step + 1} / {TOTAL}
          </span>
        </div>
      </div>

      {/* Question */}
      <div style={styles.questionArea}>
        <h2 style={styles.questionTitle}>{q.title}</h2>
        {renderInput()}
      </div>

      {/* Next */}
      <div style={styles.bottomArea}>
        <button style={styles.nextBtn} onClick={handleNext}>
          {step < TOTAL - 1 ? "다음" : "결과 보기"}
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #1a1040 0%, #231555 100%)",
    display: "flex",
    flexDirection: "column",
    padding: "20px 24px 32px",
    color: "#ffffff",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 40,
  },
  backBtn: {
    background: "none",
    border: "none",
    color: "rgba(255,255,255,0.6)",
    fontSize: 20,
    cursor: "pointer",
    padding: "4px 8px",
  },
  progressWrap: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  progressBg: {
    flex: 1,
    height: 4,
    background: "rgba(255,255,255,0.15)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #d4a843, #f0d078)",
    borderRadius: 2,
    transition: "width 0.3s ease",
  },
  stepText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
    whiteSpace: "nowrap",
  },
  questionArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  questionTitle: {
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 1.4,
    margin: "0 0 32px",
  },
  sliderWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
  },
  sliderValue: {
    fontSize: 40,
    fontWeight: 800,
    color: "#d4a843",
  },
  sliderUnit: {
    fontSize: 16,
    color: "rgba(255,255,255,0.5)",
    marginLeft: 4,
  },
  slider: {
    width: "100%",
    height: 6,
    accentColor: "#d4a843",
  },
  sliderRange: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    fontSize: 12,
    color: "rgba(255,255,255,0.35)",
  },
  optionList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  optionBtn: {
    padding: "16px 20px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    color: "#ffffff",
    fontSize: 15,
    textAlign: "left" as const,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  optionBtnActive: {
    background: "rgba(212,168,67,0.15)",
    borderColor: "#d4a843",
    color: "#d4a843",
  },
  assetWrap: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  assetRow: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  assetLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },
  assetInputWrap: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.06)",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "12px 16px",
  },
  assetInput: {
    flex: 1,
    background: "none",
    border: "none",
    color: "#ffffff",
    fontSize: 18,
    fontWeight: 600,
    outline: "none",
  },
  assetUnit: {
    fontSize: 14,
    color: "rgba(255,255,255,0.4)",
  },
  netAsset: {
    textAlign: "center",
    fontSize: 14,
    color: "#d4a843",
    background: "rgba(212,168,67,0.1)",
    borderRadius: 10,
    padding: "12px",
    marginTop: 8,
  },
  likertWrap: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  likertItem: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  likertText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    margin: 0,
    lineHeight: 1.5,
  },
  likertOptions: {
    display: "flex",
    gap: 6,
  },
  likertBtn: {
    flex: 1,
    padding: "10px 4px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8,
    color: "rgba(255,255,255,0.5)",
    fontSize: 11,
    cursor: "pointer",
    whiteSpace: "pre-line" as const,
    lineHeight: 1.3,
  },
  likertBtnActive: {
    background: "rgba(212,168,67,0.2)",
    borderColor: "#d4a843",
    color: "#d4a843",
  },
  bottomArea: {
    paddingTop: 24,
  },
  nextBtn: {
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
};

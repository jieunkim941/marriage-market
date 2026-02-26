import { useState } from "react";
import Landing from "./screens/Landing";
import QuestionForm from "./screens/QuestionForm";
import Paywall from "./screens/Paywall";
import Result from "./screens/Result";

type Screen = "landing" | "form" | "paywall" | "result";

function getInitialScreen(): Screen {
  const params = new URLSearchParams(window.location.search);
  const page = params.get("page");
  if (page === "form" || page === "paywall" || page === "result") return page;
  return "landing";
}

function App() {
  const [screen, setScreen] = useState<Screen>(getInitialScreen());
  const [formData, setFormData] = useState<Record<string, any>>({ age: 30 });

  const handleFormComplete = (data: Record<string, any>) => {
    setFormData(data);
    setScreen("paywall");
  };

  return (
    <div style={{ maxWidth: 430, margin: "0 auto", position: "relative" }}>
      {screen === "landing" && <Landing onStart={() => setScreen("form")} />}
      {screen === "form" && <QuestionForm onComplete={handleFormComplete} />}
      {screen === "paywall" && <Paywall onReveal={() => setScreen("result")} />}
      {screen === "result" && <Result data={formData} />}
    </div>
  );
}

export default App;

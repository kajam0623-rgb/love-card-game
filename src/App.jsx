import { useState } from "react";
import TitleScreen from "./components/TitleScreen";
import CardSelect from "./components/CardSelect";
import GameScreen from "./components/GameScreen";
import EndingScreen from "./components/EndingScreen";
import "./App.css";

export default function App() {
  // 화면 상태: title | select | fortune | result
  const [screen, setScreen] = useState("title");
  const [character, setCharacter] = useState(null);
  const [fortuneData, setFortuneData] = useState(null);

  // 타이틀 → 점술사 선택
  const handleStart = () => setScreen("select");

  // 점술사 선택 → 점술 세션
  const handleSelect = (char) => {
    setCharacter(char);
    setScreen("fortune");
  };

  // 점술 세션 → 결과 화면
  const handleResult = (data) => {
    setFortuneData(data);
    setScreen("result");
  };

  // 처음으로 돌아가기
  const handleRestart = () => {
    setScreen("title");
    setCharacter(null);
    setFortuneData(null);
  };

  // 다른 점술사 선택으로
  const handleNewFortune = () => {
    setScreen("select");
    setCharacter(null);
    setFortuneData(null);
  };

  return (
    <div className="app">
      {screen === "title" && <TitleScreen onStart={handleStart} />}
      {screen === "select" && <CardSelect onSelect={handleSelect} />}
      {screen === "fortune" && (
        <GameScreen character={character} onResult={handleResult} />
      )}
      {screen === "result" && (
        <EndingScreen
          character={character}
          fortuneData={fortuneData}
          onRestart={handleRestart}
          onNewFortune={handleNewFortune}
        />
      )}
    </div>
  );
}

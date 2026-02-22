import "./TitleScreen.css";

export default function TitleScreen({ onStart }) {
    return (
        <div className="title-screen">
            <div className="title-bg">
                <div className="floating-hearts">
                    {["✨", "🔮", "⭐", "🌙", "💫", "🃏", "✦", "🌟"].map((h, i) => (
                        <span key={i} className="heart" style={{ "--i": i }}>
                            {h}
                        </span>
                    ))}
                </div>
                <div className="title-content">
                    <div className="title-badge">🔮 Fortune Card</div>
                    <h1 className="title-main">
                        <span>오늘의</span>
                        <br />
                        <span className="gradient-text">운명을 점쳐보세요</span>
                    </h1>
                    <p className="title-sub">
                        세 명의 점술사가 당신을 기다립니다
                        <br />
                        사주 · 타로 · 별자리로 읽는 오늘의 운세
                    </p>
                    <div className="title-cards-preview">
                        <div className="preview-card" style={{ "--rot": "-8deg", "--z": 1 }}>🔮</div>
                        <div className="preview-card" style={{ "--rot": "0deg", "--z": 3 }}>🃏</div>
                        <div className="preview-card" style={{ "--rot": "8deg", "--z": 2 }}>⭐</div>
                    </div>
                    <button className="start-btn" onClick={onStart}>
                        <span>점 보러 가기</span>
                        <span className="btn-icon">→</span>
                    </button>
                    <p className="title-note">✨ 사주 · 타로 · 별자리 — 세 가지 점술을 무료로</p>
                </div>
            </div>
        </div>
    );
}

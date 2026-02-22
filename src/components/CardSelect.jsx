import { useState } from "react";
import { CHARACTERS } from "../data/characters";
import "./CardSelect.css";

export default function CardSelect({ onSelect }) {
    const [flipped, setFlipped] = useState(null);

    const handleFlip = (id) => {
        setFlipped(flipped === id ? null : id);
    };

    return (
        <div className="card-select">
            <div className="select-header">
                <h2 className="select-title">점술사를 선택하세요</h2>
                <p className="select-sub">카드를 클릭해 뒤집어보세요 ✨</p>
            </div>
            <div className="cards-grid">
                {CHARACTERS.map((char) => (
                    <div
                        key={char.id}
                        className={`char-card-wrap ${flipped === char.id ? "flipped" : ""}`}
                        onClick={() => handleFlip(char.id)}
                    >
                        <div className="char-card-inner">
                            {/* Front — 캐릭터 일러스트 */}
                            <div
                                className="char-card-front"
                                style={{ background: char.gradient }}
                            >
                                <div className="card-glow" style={{ background: char.color }} />
                                <div className="card-char-image">
                                    <img
                                        src={char.image}
                                        alt={char.name}
                                        className="card-illustration"
                                    />
                                </div>
                                <div className="card-name">{char.name}</div>
                                <div className="card-job">{char.method}</div>
                                <div className="card-hint">클릭해서 확인 →</div>
                            </div>
                            {/* Back — 상세 정보 */}
                            <div className="char-card-back">
                                <div
                                    className="back-header"
                                    style={{ background: char.gradient }}
                                >
                                    <img
                                        src={char.image}
                                        alt={char.name}
                                        className="back-avatar"
                                    />
                                    <div className="back-info">
                                        <span className="back-name">{char.name}</span>
                                        <span className="back-age">{char.method}</span>
                                    </div>
                                </div>
                                <div className="back-body">
                                    <div className="back-job">💼 {char.job}</div>
                                    <div className="back-personality">✨ {char.personality}</div>
                                    <p className="back-desc">{char.description}</p>
                                    <button
                                        className="select-btn"
                                        style={{ background: char.gradient }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onSelect(char);
                                        }}
                                    >
                                        {char.name}에게 점 보기 🔮
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

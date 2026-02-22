import { generateTarotReading } from "../data/characters";
import "./EndingScreen.css";

export default function EndingScreen({ character, fortuneData, onRestart, onNewFortune }) {
    // Build summary based on character type
    const renderSummary = () => {
        if (character.inputType === "birthday" && fortuneData) {
            return (
                <div className="result-card-content">
                    <div className="result-card-element">{fortuneData.mainElement?.emoji}</div>
                    <h3>사주팔자 결과</h3>
                    <div className="result-card-detail">
                        <p><strong>주 오행:</strong> {fortuneData.mainElement?.name}</p>
                        <p>{fortuneData.mainElement?.fortune}</p>
                    </div>
                </div>
            );
        }

        if (character.inputType === "tarot" && Array.isArray(fortuneData)) {
            return (
                <div className="result-card-content">
                    <div className="result-card-element">🃏</div>
                    <h3>타로 리딩 결과</h3>
                    <div className="tarot-summary">
                        {fortuneData.map((card, i) => (
                            <div key={i} className="tarot-summary-item">
                                <span className="tarot-summary-pos">{card.position}</span>
                                <span className="tarot-summary-emoji">{card.emoji}</span>
                                <span className="tarot-summary-name">{card.name}</span>
                            </div>
                        ))}
                    </div>
                    <div className="tarot-comprehensive-reading">
                        <h4>🔮 소이의 종합 해석</h4>
                        <p className="reading-text">{generateTarotReading(fortuneData)}</p>
                    </div>
                </div>
            );
        }

        if (character.inputType === "zodiac" && fortuneData?.sign) {
            return (
                <div className="result-card-content">
                    <div className="result-card-element">{fortuneData.sign.emoji}</div>
                    <h3>{fortuneData.sign.name} 오늘의 운세</h3>
                    <div className="result-card-detail">
                        <div className="result-score">{fortuneData.fortune?.score}점</div>
                        <p>행운의 숫자: {fortuneData.fortune?.luckyNumber}</p>
                        <p>행운의 색상: {fortuneData.fortune?.luckyColor}</p>
                    </div>
                </div>
            );
        }

        return null;
    };

    return (
        <div className="ending-screen">
            <div className="ending-bg-effects">
                <div className="ending-orb orb-1" />
                <div className="ending-orb orb-2" />
                <div className="ending-orb orb-3" />
            </div>

            <div className="ending-content">
                <div className="fortune-result-card" style={{ borderColor: character.color + "40" }}>
                    <div className="result-card-header" style={{ background: character.gradient }}>
                        <img src={character.image} alt={character.name} className="result-card-avatar" />
                        <div className="result-card-info">
                            <span className="result-card-badge">{character.name}</span>
                            <span className="result-card-method">{character.method}</span>
                        </div>
                    </div>
                    {renderSummary()}
                </div>

                <div className="ending-message">
                    <p>✨ 좋은 하루 되세요! ✨</p>
                </div>

                <div className="ending-actions">
                    <button
                        className="action-btn primary-action"
                        onClick={onNewFortune}
                        style={{ background: character.gradient }}
                    >
                        다른 점술사에게 점 보기 🔮
                    </button>
                    <button className="action-btn secondary-action" onClick={onRestart}>
                        처음으로 돌아가기
                    </button>
                </div>
            </div>
        </div>
    );
}

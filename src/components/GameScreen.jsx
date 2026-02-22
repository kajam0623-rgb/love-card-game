import { useState, useEffect } from "react";
import {
    calculateSaju,
    drawTarotCards,
    generateTarotReading,
    ZODIAC_SIGNS,
    getZodiacFortune,
    getTodaySeed,
} from "../data/characters";
import "./GameScreen.css";

// =============================================
// 하루 - 사주팔자 세션
// =============================================
function SajuSession({ character, onResult }) {
    const [year, setYear] = useState("");
    const [month, setMonth] = useState("");
    const [day, setDay] = useState("");
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [isReading, setIsReading] = useState(false);

    const handleSubmit = () => {
        const y = parseInt(year);
        const m = parseInt(month);
        const d = parseInt(day);
        if (!y || !m || !d || y < 1920 || y > 2025 || m < 1 || m > 12 || d < 1 || d > 31) return;

        setIsReading(true);
        setTimeout(() => {
            const saju = calculateSaju(y, m, d);
            setResult(saju);
            setIsReading(false);
            setShowResult(true);
        }, 2000);
    };

    if (showResult && result) {
        return (
            <div className="fortune-result saju-result">
                <div className="result-header">
                    <div className="result-emoji">{result.mainElement.emoji}</div>
                    <h3>사주팔자 분석 결과</h3>
                    <p className="result-element">당신의 주 오행: <strong>{result.mainElement.name}</strong></p>
                </div>

                <div className="pillars">
                    <div className="pillar">
                        <div className="pillar-label">년주</div>
                        <div className="pillar-value">{result.yearPillar}</div>
                    </div>
                    <div className="pillar">
                        <div className="pillar-label">월주</div>
                        <div className="pillar-value">{result.monthPillar}</div>
                    </div>
                    <div className="pillar">
                        <div className="pillar-label">일주</div>
                        <div className="pillar-value">{result.dayPillar}</div>
                    </div>
                </div>

                <div className="fortune-section">
                    <h4>🏔️ 성격 분석</h4>
                    <p>{result.mainElement.personality}</p>
                </div>

                <div className="fortune-section">
                    <h4>📅 올해의 운세</h4>
                    <p>{result.yearFortune}</p>
                </div>

                <div className="fortune-section">
                    <h4>🌙 이번 달 운세</h4>
                    <p>{result.monthFortune}</p>
                </div>

                <button className="again-btn" onClick={() => onResult(result)}>
                    결과 카드 보기 ✨
                </button>
            </div>
        );
    }

    return (
        <div className="fortune-input saju-input">
            <div className="session-intro">
                <img src={character.image} alt={character.name} className="session-avatar" />
                <p className="session-greeting">
                    <strong>{character.name}</strong>입니다.
                    <br />
                    생년월일을 알려주시면 사주를 봐드리겠습니다.
                </p>
            </div>

            {isReading ? (
                <div className="reading-animation">
                    <div className="reading-orb" />
                    <p>사주를 분석하고 있습니다...</p>
                </div>
            ) : (
                <>
                    <div className="input-group">
                        <label>생년 (예: 1998)</label>
                        <input
                            type="number"
                            placeholder="1998"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            min="1920"
                            max="2025"
                        />
                    </div>
                    <div className="input-row">
                        <div className="input-group">
                            <label>월</label>
                            <input
                                type="number"
                                placeholder="6"
                                value={month}
                                onChange={(e) => setMonth(e.target.value)}
                                min="1"
                                max="12"
                            />
                        </div>
                        <div className="input-group">
                            <label>일</label>
                            <input
                                type="number"
                                placeholder="15"
                                value={day}
                                onChange={(e) => setDay(e.target.value)}
                                min="1"
                                max="31"
                            />
                        </div>
                    </div>
                    <button
                        className="submit-btn"
                        onClick={handleSubmit}
                        disabled={!year || !month || !day}
                        style={{ background: character.gradient }}
                    >
                        사주 보기 🔮
                    </button>
                </>
            )}
        </div>
    );
}

// =============================================
// 소이 - 타로카드 세션
// =============================================
function TarotSession({ character, onResult }) {
    const [phase, setPhase] = useState("intro"); // intro | drawing | reveal | result
    const [cards, setCards] = useState([]);
    const [revealedIdx, setRevealedIdx] = useState(-1);

    const handleDraw = () => {
        setPhase("drawing");
        const seed = Date.now();
        const drawn = drawTarotCards(seed);
        setTimeout(() => {
            setCards(drawn);
            setPhase("reveal");
            // Auto-reveal cards one by one
            setTimeout(() => setRevealedIdx(0), 600);
            setTimeout(() => setRevealedIdx(1), 1800);
            setTimeout(() => setRevealedIdx(2), 3000);
            setTimeout(() => setPhase("result"), 4200);
        }, 1500);
    };

    if (phase === "result") {
        return (
            <div className="fortune-result tarot-result">
                <div className="result-header">
                    <div className="result-emoji">🃏</div>
                    <h3>타로 리딩 결과</h3>
                </div>

                <div className="tarot-cards-result">
                    {cards.map((card, i) => (
                        <div key={i} className="tarot-card-detail">
                            <div className="tarot-position">{card.position}</div>
                            <div className={`tarot-card-face ${card.isReversed ? "reversed" : ""}`}>
                                <span className="tarot-card-emoji">{card.emoji}</span>
                            </div>
                            <div className="tarot-card-name">
                                {card.name}
                                {card.isReversed && <span className="reversed-tag"> (역방향)</span>}
                            </div>
                            <p className="tarot-card-meaning">
                                {card.isReversed ? card.reversed : card.upright}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="tarot-comprehensive-reading">
                    <h4>🔮 소이의 종합 해석</h4>
                    <p className="reading-text">{generateTarotReading(cards)}</p>
                </div>

                <button className="again-btn" onClick={() => onResult(cards)}>
                    결과 카드 보기 ✨
                </button>
            </div>
        );
    }

    return (
        <div className="fortune-input tarot-input">
            <div className="session-intro">
                <img src={character.image} alt={character.name} className="session-avatar" />
                <p className="session-greeting">
                    <strong>{character.name}</strong>에요!
                    <br />
                    과거, 현재, 미래를 알려줄 카드 3장을 뽑아볼까요?
                </p>
            </div>

            {phase === "intro" && (
                <button
                    className="submit-btn tarot-draw-btn"
                    onClick={handleDraw}
                    style={{ background: character.gradient }}
                >
                    카드 뽑기 🃏
                </button>
            )}

            {phase === "drawing" && (
                <div className="reading-animation">
                    <div className="reading-orb tarot-orb" />
                    <p>카드를 섞고 있어요...</p>
                </div>
            )}

            {phase === "reveal" && (
                <div className="tarot-reveal">
                    <p className="reveal-text">카드를 열고 있습니다...</p>
                    <div className="tarot-cards-row">
                        {cards.map((card, i) => (
                            <div
                                key={i}
                                className={`tarot-card-mini ${i <= revealedIdx ? "revealed" : ""} ${card.isReversed ? "reversed" : ""}`}
                            >
                                <div className="tarot-mini-back">🎴</div>
                                <div className="tarot-mini-front">
                                    <span>{card.emoji}</span>
                                    <small>{card.position}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// =============================================
// 지안 - 별자리 운세 세션
// =============================================
function ZodiacSession({ character, onResult }) {
    const [selectedSign, setSelectedSign] = useState(null);
    const [result, setResult] = useState(null);
    const [isReading, setIsReading] = useState(false);

    const handleSelect = (sign) => {
        setSelectedSign(sign);
        setIsReading(true);
        setTimeout(() => {
            const fortune = getZodiacFortune(sign.id);
            setResult({ sign, fortune });
            setIsReading(false);
        }, 1500);
    };

    if (result) {
        const { sign, fortune } = result;
        return (
            <div className="fortune-result zodiac-result">
                <div className="result-header">
                    <div className="result-emoji">{sign.emoji}</div>
                    <h3>{sign.name} 오늘의 운세</h3>
                    <p className="result-element">원소: {sign.element} | 수호성: {sign.planet}</p>
                </div>

                <div className="zodiac-score">
                    <div className="score-circle">
                        <span className="score-num">{fortune.score}</span>
                        <span className="score-label">점</span>
                    </div>
                </div>

                <div className="fortune-section">
                    <h4>🌟 총운</h4>
                    <p>{fortune.overall}</p>
                </div>
                <div className="fortune-section">
                    <h4>💕 연애운</h4>
                    <p>{fortune.love}</p>
                </div>
                <div className="fortune-section">
                    <h4>💰 재물운</h4>
                    <p>{fortune.money}</p>
                </div>
                <div className="fortune-section">
                    <h4>🏃 건강운</h4>
                    <p>{fortune.health}</p>
                </div>

                <div className="lucky-items">
                    <div className="lucky-item">
                        <span className="lucky-label">행운의 숫자</span>
                        <span className="lucky-value">{fortune.luckyNumber}</span>
                    </div>
                    <div className="lucky-item">
                        <span className="lucky-label">행운의 색상</span>
                        <span className="lucky-value">{fortune.luckyColor}</span>
                    </div>
                </div>

                <button className="again-btn" onClick={() => onResult(result)}>
                    결과 카드 보기 ✨
                </button>
            </div>
        );
    }

    if (isReading) {
        return (
            <div className="fortune-input zodiac-input">
                <div className="reading-animation">
                    <div className="reading-orb zodiac-orb" />
                    <p>별의 움직임을 읽고 있습니다...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fortune-input zodiac-input">
            <div className="session-intro">
                <img src={character.image} alt={character.name} className="session-avatar" />
                <p className="session-greeting">
                    <strong>{character.name}</strong>입니다.
                    <br />
                    당신의 별자리를 선택해주세요.
                </p>
            </div>

            <div className="zodiac-grid">
                {ZODIAC_SIGNS.map((sign) => (
                    <button
                        key={sign.id}
                        className="zodiac-btn"
                        onClick={() => handleSelect(sign)}
                    >
                        <span className="zodiac-emoji">{sign.emoji}</span>
                        <span className="zodiac-name">{sign.name}</span>
                        <span className="zodiac-date">{sign.date}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

// =============================================
// 메인 GameScreen (Fortune Session)
// =============================================
export default function GameScreen({ character, onResult }) {
    return (
        <div className="game-screen" style={{ "--char-color": character.color }}>
            <div className="game-header">
                <div className="char-info">
                    <div className="char-avatar">
                        <img src={character.image} alt={character.name} className="avatar-img" />
                    </div>
                    <div>
                        <div className="char-name-sm">{character.name}</div>
                        <div className="char-job-sm">{character.method}</div>
                    </div>
                </div>
            </div>

            <div className="session-area">
                {character.inputType === "birthday" && (
                    <SajuSession character={character} onResult={onResult} />
                )}
                {character.inputType === "tarot" && (
                    <TarotSession character={character} onResult={onResult} />
                )}
                {character.inputType === "zodiac" && (
                    <ZodiacSession character={character} onResult={onResult} />
                )}
            </div>
        </div>
    );
}

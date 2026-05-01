const correctSound = new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg");
const wrongSound = new Audio("https://actions.google.com/sounds/v1/cartoon/boing.ogg");
import React, { useEffect, useMemo, useState } from "react";

const QUESTION_RANGES = ["10-20%", "30-40%", "50-60%", "70-80%"];

const CATEGORY_DATA = [
  {
    key: "Sports",
    icon: "🏏",
    accent: "#facc15",
    subjects: [
      { phrase: "follow cricket regularly", estimate: 75 },
      { phrase: "watch IPL every season", estimate: 65 },
      { phrase: "watch football regularly", estimate: 30 },
      { phrase: "play badminton weekly", estimate: 35 },
      { phrase: "watch live sports weekly", estimate: 45 },
      { phrase: "play cricket with friends", estimate: 50 },
      { phrase: "follow kabaddi matches", estimate: 20 },
      { phrase: "track sports scores on phone", estimate: 55 },
      { phrase: "watch Olympic sports", estimate: 15 },
      { phrase: "do sports fitness training", estimate: 25 },
    ],
  },
  {
    key: "Movies",
    icon: "🎬",
    accent: "#fb7185",
    subjects: [
      { phrase: "watch movies monthly", estimate: 55 },
      { phrase: "use OTT platforms", estimate: 60 },
      { phrase: "watch web series weekly", estimate: 45 },
      { phrase: "watch short videos daily", estimate: 75 },
      { phrase: "listen to music daily", estimate: 80 },
      { phrase: "go to cinema halls monthly", estimate: 25 },
      { phrase: "watch YouTube daily", estimate: 85 },
      { phrase: "watch stand-up comedy online", estimate: 35 },
      { phrase: "watch regional movies", estimate: 50 },
      { phrase: "watch trailers before release", estimate: 40 },
    ],
  },
  {
    key: "Finance",
    icon: "💳",
    accent: "#60a5fa",
    subjects: [
      { phrase: "use UPI payments daily", estimate: 75 },
      { phrase: "invest in mutual funds", estimate: 25 },
      { phrase: "follow stock market news", estimate: 20 },
      { phrase: "track monthly expenses", estimate: 30 },
      { phrase: "use digital banking", estimate: 55 },
      { phrase: "own a credit card", estimate: 20 },
      { phrase: "save in recurring deposits", estimate: 35 },
      { phrase: "buy gold digitally", estimate: 15 },
      { phrase: "use budget apps", estimate: 40 },
      { phrase: "understand crypto basics", estimate: 25 },
    ],
  },
  {
    key: "Technology",
    icon: "📱",
    accent: "#22c55e",
    subjects: [
      { phrase: "use smartphones daily", estimate: 85 },
      { phrase: "use social media daily", estimate: 75 },
      { phrase: "join video calls weekly", estimate: 45 },
      { phrase: "shop online monthly", estimate: 60 },
      { phrase: "use cloud storage", estimate: 30 },
      { phrase: "play mobile games", estimate: 50 },
      { phrase: "use online maps", estimate: 70 },
      { phrase: "own a smart TV", estimate: 25 },
      { phrase: "use internet banking apps", estimate: 55 },
      { phrase: "install new apps often", estimate: 65 },
    ],
  },
  {
    key: "AI",
    icon: "🤖",
    accent: "#a78bfa",
    subjects: [
      { phrase: "know about ChatGPT-like tools", estimate: 45 },
      { phrase: "use AI tools at work or study", estimate: 25 },
      { phrase: "ask AI for writing help", estimate: 35 },
      { phrase: "try AI image tools", estimate: 20 },
      { phrase: "follow AI news", estimate: 15 },
      { phrase: "fear AI replacing jobs", estimate: 30 },
      { phrase: "use AI in coding", estimate: 20 },
      { phrase: "use AI for summaries", estimate: 35 },
      { phrase: "experiment with AI daily", estimate: 15 },
      { phrase: "trust AI answers sometimes", estimate: 45 },
    ],
  },
  {
    key: "Health",
    icon: "🏥",
    accent: "#34d399",
    subjects: [
      { phrase: "exercise regularly", estimate: 25 },
      { phrase: "walk daily", estimate: 35 },
      { phrase: "sleep 7 hours or more", estimate: 40 },
      { phrase: "drink enough water", estimate: 50 },
      { phrase: "do yoga weekly", estimate: 20 },
      { phrase: "eat junk food weekly", estimate: 60 },
      { phrase: "go for health checkups yearly", estimate: 30 },
      { phrase: "track calories", estimate: 25 },
      { phrase: "practice meditation", estimate: 20 },
      { phrase: "take vitamin supplements", estimate: 30 },
    ],
  },
  {
    key: "Education",
    icon: "🎓",
    accent: "#f59e0b",
    subjects: [
      { phrase: "take online courses", estimate: 45 },
      { phrase: "prepare for competitive exams", estimate: 20 },
      { phrase: "pursue higher education", estimate: 35 },
      { phrase: "practice English speaking", estimate: 40 },
      { phrase: "read books monthly", estimate: 25 },
      { phrase: "use study apps", estimate: 55 },
      { phrase: "learn coding basics", estimate: 30 },
      { phrase: "join skill workshops", estimate: 35 },
      { phrase: "study in groups", estimate: 45 },
      { phrase: "attend webinars", estimate: 50 },
    ],
  },
  {
    key: "Work",
    icon: "💼",
    accent: "#38bdf8",
    subjects: [
      { phrase: "prefer work-from-home", estimate: 40 },
      { phrase: "feel satisfied with their job", estimate: 35 },
      { phrase: "look for a job change", estimate: 25 },
      { phrase: "do freelancing on the side", estimate: 20 },
      { phrase: "update resumes yearly", estimate: 30 },
      { phrase: "work overtime often", estimate: 45 },
      { phrase: "take skill courses for career growth", estimate: 50 },
      { phrase: "use LinkedIn regularly", estimate: 55 },
      { phrase: "value work-life balance", estimate: 70 },
      { phrase: "commute long distances to office", estimate: 35 },
    ],
  },
  {
    key: "Food",
    icon: "🍲",
    accent: "#fb923c",
    subjects: [
      { phrase: "drink milk weekly", estimate: 75 },
      { phrase: "drink tea daily", estimate: 80 },
      { phrase: "prefer home-cooked meals", estimate: 65 },
      { phrase: "eat outside food weekly", estimate: 45 },
      { phrase: "eat breakfast daily", estimate: 60 },
      { phrase: "eat sweets weekly", estimate: 50 },
      { phrase: "prefer vegetarian meals", estimate: 40 },
      { phrase: "like spicy food", estimate: 70 },
      { phrase: "eat fruit daily", estimate: 35 },
      { phrase: "cook dinner at home", estimate: 60 },
    ],
  },
  {
    key: "Lifestyle",
    icon: "✨",
    accent: "#c084fc",
    subjects: [
      { phrase: "save money monthly", estimate: 45 },
      { phrase: "wake up early", estimate: 30 },
      { phrase: "travel once a year", estimate: 50 },
      { phrase: "meditate weekly", estimate: 20 },
      { phrase: "use public transport", estimate: 55 },
      { phrase: "shop online monthly", estimate: 65 },
      { phrase: "read books monthly", estimate: 25 },
      { phrase: "plan the week ahead", estimate: 35 },
      { phrase: "attend festivals or gatherings often", estimate: 70 },
      { phrase: "take morning walks", estimate: 25 },
    ],
  },
  {
    key: "News",
    icon: "📰",
    accent: "#f87171",
    subjects: [
      { phrase: "follow news daily", estimate: 45 },
      { phrase: "watch news debates", estimate: 30 },
      { phrase: "use news apps", estimate: 55 },
      { phrase: "read newspapers regularly", estimate: 25 },
      { phrase: "check headlines in the morning", estimate: 60 },
      { phrase: "discuss politics with friends", estimate: 40 },
      { phrase: "verify news before sharing", estimate: 35 },
      { phrase: "track business news", estimate: 25 },
      { phrase: "follow local news", estimate: 50 },
      { phrase: "watch election coverage", estimate: 45 },
    ],
  },
];

function estimateToCorrectIndex(estimate) {
  if (estimate <= 20) return 0;
  if (estimate <= 40) return 1;
  if (estimate <= 60) return 2;
  return 3;
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestionBank() {
  const bank = [];
  let id = 1;

  CATEGORY_DATA.forEach((category) => {
    category.subjects.forEach((item) => {
      const correctAnswer = estimateToCorrectIndex(item.estimate);

      bank.push({
        id: id++,
        category: category.key,
        question: `How many Indians ${item.phrase}?`,
        options: QUESTION_RANGES,
        correctAnswer,
      });

      bank.push({
        id: id++,
        category: category.key,
        question: `Roughly what share of Indians ${item.phrase}?`,
        options: QUESTION_RANGES,
        correctAnswer,
      });
    });
  });

  return bank;
}

const QUESTION_BANK = buildQuestionBank();

function formatScore(score, total) {
  if (!total) return "0%";
  return `${Math.round((score / total) * 100)}%`;
}

function getPerformanceMessage(percent) {
  if (percent >= 80) return "Excellent 🎉";
  if (percent >= 50) return "Good 👍";
  return "Needs Improvement 📚";
}

function getSelectedCategoriesLabel(selected) {
  if (selected.length === CATEGORY_DATA.length) return "All categories";
  return selected.join(", ");
}

export default function App() {
  const [stage, setStage] = useState("setup");
  const [players, setPlayers] = useState(3);
  const [questionsPerPlayer, setQuestionsPerPlayer] = useState(10);
  const [timerSeconds, setTimerSeconds] = useState(10);
  const [selectedCategories, setSelectedCategories] = useState(
    CATEGORY_DATA.map((c) => c.key)
  );
  const [gameQuizzes, setGameQuizzes] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = Number(localStorage.getItem("bestScore") || 0);
    return Number.isFinite(saved) ? saved : 0;
  });

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.background = "#020617";
    document.body.style.color = "#e5e7eb";
    document.body.style.fontFamily = "Inter, system-ui, Arial, sans-serif";
    document.body.style.overflowX = "hidden";
    return () => {
      document.body.style.margin = "";
      document.body.style.background = "";
      document.body.style.color = "";
      document.body.style.fontFamily = "";
      document.body.style.overflowX = "";
    };
  }, []);

  useEffect(() => {
    if (stage !== "result" || !gameQuizzes.length) return;
    const highest = Math.max(...gameQuizzes.map((q) => q.score));
    const nextBest = Math.max(bestScore, highest);
    setBestScore(nextBest);
    localStorage.setItem("bestScore", String(nextBest));
  }, [stage, gameQuizzes]);

  const filteredBank = useMemo(
    () => QUESTION_BANK.filter((q) => selectedCategories.includes(q.category)),
    [selectedCategories]
  );

  const totalNeeded = players * questionsPerPlayer;
  const canStart = selectedCategories.length > 0 && filteredBank.length >= totalNeeded;

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const selectAllCategories = () => {
    setSelectedCategories(CATEGORY_DATA.map((c) => c.key));
  };

  const clearCategories = () => {
    setSelectedCategories([]);
  };

  const startGame = () => {
    if (!canStart) return;

    const shuffled = shuffle(filteredBank).slice(0, totalNeeded);
    const quizzes = Array.from({ length: players }, (_, playerIndex) => ({
      playerNumber: playerIndex + 1,
      questions: shuffled.slice(
        playerIndex * questionsPerPlayer,
        (playerIndex + 1) * questionsPerPlayer
      ),
      score: 0,
      answers: [],
    }));

    setGameQuizzes(quizzes);
    setCurrentPlayerIndex(0);
    setStage("quiz");
  };

  const handlePlayerComplete = (result) => {
    setGameQuizzes((prev) => {
      const updated = [...prev];
      updated[currentPlayerIndex] = {
        ...updated[currentPlayerIndex],
        score: result.score,
        answers: result.answers,
      };
      return updated;
    });

    if (currentPlayerIndex + 1 < players) {
      setCurrentPlayerIndex((prev) => prev + 1);
    } else {
      setStage("result");
    }
  };

  const restart = () => {
    setStage("setup");
    setCurrentPlayerIndex(0);
    setGameQuizzes([]);
  };

  const currentCategoryNames = getSelectedCategoriesLabel(selectedCategories);

  return (
    <div style={styles.page}>
      {stage === "setup" && (
        <SetupScreen
          players={players}
          setPlayers={setPlayers}
          questionsPerPlayer={questionsPerPlayer}
          setQuestionsPerPlayer={setQuestionsPerPlayer}
          timerSeconds={timerSeconds}
          setTimerSeconds={setTimerSeconds}
          selectedCategories={selectedCategories}
          toggleCategory={toggleCategory}
          selectAllCategories={selectAllCategories}
          clearCategories={clearCategories}
          categoryData={CATEGORY_DATA}
          availableQuestions={filteredBank.length}
          totalNeeded={totalNeeded}
          canStart={canStart}
          startGame={startGame}
          currentCategoryNames={currentCategoryNames}
        />
      )}

      {stage === "quiz" && gameQuizzes[currentPlayerIndex] && (
        <QuizScreen
  key={gameQuizzes[currentPlayerIndex].playerNumber}
  playerNumber={gameQuizzes[currentPlayerIndex].playerNumber}
  questions={gameQuizzes[currentPlayerIndex].questions}
  timerSeconds={timerSeconds}
  onComplete={handlePlayerComplete}
  onExit={() => setStage("setup")}
/>
      )}

      {stage === "result" && (
        <ResultScreen
          gameQuizzes={gameQuizzes}
          selectedCategories={selectedCategories}
          bestScore={bestScore}
          restart={restart}
        />
      )}
    </div>
  );
}

function SetupScreen({
  players,
  setPlayers,
  questionsPerPlayer,
  setQuestionsPerPlayer,
  timerSeconds,
  setTimerSeconds,
  selectedCategories,
  toggleCategory,
  selectAllCategories,
  clearCategories,
  categoryData,
  availableQuestions,
  totalNeeded,
  canStart,
  startGame,
  currentCategoryNames,
}) {
  return (
    <div style={styles.shell}>
      <div style={styles.heroGlow} />
      <div style={styles.setupCard}>
        <div style={styles.badgeRow}>
          <span style={styles.badge}>Local multiplayer</span>
          <span style={styles.badgeAlt}>200 curated questions</span>
        </div>

        <h1 style={styles.title}>India Insight Quiz</h1>
        <p style={styles.subtitle}>
          A premium offline quiz game for sports, movies, finance, AI, health, work, education,
          food, lifestyle, and news.
        </p>

        <div style={styles.quickStats}>
          <StatCard label="Questions selected" value={totalNeeded} hint={`${players} × ${questionsPerPlayer}`} />
          <StatCard label="Available pool" value={availableQuestions} hint={currentCategoryNames} />
          <StatCard label="Timer" value={`${timerSeconds}s`} hint="Per question" />
        </div>

        <div style={styles.formGrid}>
          <FieldRow label="Players">
            <Select value={players} onChange={(e) => setPlayers(Number(e.target.value))}>
              {[2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </Select>
          </FieldRow>

          <FieldRow label="Questions per player">
            <Select value={questionsPerPlayer} onChange={(e) => setQuestionsPerPlayer(Number(e.target.value))}>
              {[5, 10, 15, 20].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </Select>
          </FieldRow>

          <FieldRow label="Timer per question">
            <Select value={timerSeconds} onChange={(e) => setTimerSeconds(Number(e.target.value))}>
              {[5, 10, 15, 20].map((n) => (
                <option key={n} value={n}>
                  {n} seconds
                </option>
              ))}
            </Select>
          </FieldRow>
        </div>

        <div style={styles.categoryHeader}>
          <div>
            <div style={styles.sectionTitle}>Select one or more categories</div>
            <div style={styles.sectionSubtext}>Choose as many as you like. Questions will never repeat in the same game.</div>
          </div>
          <div style={styles.categoryActions}>
            <button style={styles.linkButton} onClick={selectAllCategories} type="button">
              Select all
            </button>
            <button style={styles.linkButton} onClick={clearCategories} type="button">
              Clear
            </button>
          </div>
        </div>

        <div style={styles.categoryGrid}>
          {categoryData.map((category) => {
            const active = selectedCategories.includes(category.key);
            return (
              <button
                key={category.key}
                type="button"
                onClick={() => toggleCategory(category.key)}
                style={{
                  ...styles.categoryPill,
                  ...(active ? { ...styles.categoryPillActive, borderColor: category.accent } : {}),
                }}
              >
                <span style={{ ...styles.categoryIcon, background: active ? category.accent : "rgba(148,163,184,0.12)" }}>
                  {category.icon}
                </span>
                <span>{category.key}</span>
              </button>
            );
          })}
        </div>

        {!canStart && (
          <div style={styles.warningBox}>
            {selectedCategories.length === 0
              ? "Select at least one category to start."
              : `Need ${totalNeeded} unique questions, but the selected categories only have ${availableQuestions}.`}
          </div>
        )}

        <button type="button" style={{ ...styles.startButton, ...(canStart ? {} : styles.startButtonDisabled) }} onClick={startGame} disabled={!canStart}>
          Start Game
        </button>
      </div>
    </div>
  );
}

function QuizScreen({ playerNumber, questions, timerSeconds, onComplete, onExit }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [answers, setAnswers] = useState([]);

  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    setSelectedIndex(null);
    setHasAnswered(false);
    setFeedback("");
    setTimeLeft(timerSeconds);
  }, [questionIndex, timerSeconds]);

  useEffect(() => {
    if (hasAnswered) return;
    if (timeLeft <= 0) {
  setFeedback("⏰ Time's up!");
  submitAnswer(null, true);
}

    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, hasAnswered]);

  const submitAnswer = (choiceIndex, timedOut = false) => {
    if (hasAnswered) return;
    setHasAnswered(true);
    setSelectedIndex(choiceIndex);

    const isCorrect = choiceIndex === currentQuestion.correctAnswer;

if (isCorrect) correctSound.play();
else if (!timedOut) wrongSound.play();
    const record = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      category: currentQuestion.category,
      selectedText: choiceIndex === null ? "No answer" : currentQuestion.options[choiceIndex],
      correctText: currentQuestion.options[currentQuestion.correctAnswer],
      isCorrect,
      timedOut,
    };

    const updatedAnswers = [...answers, record];
    setAnswers(updatedAnswers);
    setFeedback(timedOut ? "Time's up!" : isCorrect ? "Correct!" : "Wrong answer");

    const nextScore = updatedAnswers.filter((a) => a.isCorrect).length;

    setTimeout(() => {
      if (questionIndex + 1 >= questions.length) {
        onComplete({ score: nextScore, answers: updatedAnswers });
      } else {
        setQuestionIndex((prev) => prev + 1);
      }
    }, 650);
  };

  const progress = Math.round(((questionIndex + 1) / questions.length) * 100);

  return (
    <div style={styles.shell}>
      <div style={styles.quizCard}>
        <div style={styles.quizTopRow}>
  <div>
    <div style={styles.badge}>Player {playerNumber}</div>
    <h2 style={styles.quizTitle}>{currentQuestion.question}</h2>
    <div style={styles.quizMeta}>Category: {currentQuestion.category}</div>
  </div>

  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
    <div style={styles.timerBox}>
      <div style={styles.timerLabel}>Time left</div>
      <div style={styles.timerValue}>{timeLeft}s</div>
    </div>

    {/* 🔥 EXIT BUTTON */}
    <button
      onClick={() => {
        if (window.confirm("Exit game?")) onExit();
      }}
      style={{
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "10px 14px",
        borderRadius: "14px",
        fontWeight: 800,
        cursor: "pointer"
      }}
    >
      Exit
    </button>
  </div>
</div>

        <div style={styles.progressHeader}>
          <span>{questionIndex + 1} / {questions.length}</span>
          <span>{progress}%</span>
        </div>
        <div style={styles.progressBarOuter}>
          <div style={{ ...styles.progressBarInner, width: `${progress}%` }} />
        </div>

        <div style={styles.optionsGrid}>
          {currentQuestion.options.map((option, index) => {
            const isCorrect = hasAnswered && index === currentQuestion.correctAnswer;
            const isSelected = selectedIndex === index;
            const optionStyle = isCorrect
              ? styles.optionCorrect
              : isSelected
              ? styles.optionWrong
              : styles.optionDefault;

            return (
              <button
                key={option}
                type="button"
                disabled={hasAnswered}
                onClick={() => submitAnswer(index, false)}
               // style={{ ...styles.optionButton, ...optionStyle, opacity: hasAnswered && !isCorrect && !isSelected ? 0.82 : 1 }}
               style={{
  ...styles.optionButton,
  ...optionStyle,
  transform: "scale(1)"
}}
onMouseEnter={(e) => {
  if (!hasAnswered) e.currentTarget.style.transform = "scale(1.04)";
}}
onMouseLeave={(e) => {
  e.currentTarget.style.transform = "scale(1)";
}}
              >
                <span style={styles.optionLetter}>{String.fromCharCode(65 + index)}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        <div style={styles.feedbackRow}>
          <div style={styles.feedbackText}>{feedback || "Choose an answer to continue."}</div>
          <div style={styles.feedbackHint}>Timer auto-moves when it reaches zero.</div>
        </div>
      </div>
    </div>
  );
}

function ResultScreen({ gameQuizzes, selectedCategories, bestScore, restart }) {
  const allAnswers = gameQuizzes.flatMap((g) => g.answers || []);
  const totalQuestions = allAnswers.length;
  const totalCorrect = allAnswers.filter((a) => a.isCorrect).length;
  const totalWrong = totalQuestions - totalCorrect;
  const accuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const message = getPerformanceMessage(accuracy);

  const leaderboard = [...gameQuizzes].sort((a, b) => b.score - a.score);

  const categoryStats = selectedCategories
    .map((category) => {
      const entries = allAnswers.filter((a) => a.category === category);
      const correct = entries.filter((a) => a.isCorrect).length;
      return {
        category,
        total: entries.length,
        correct,
        percent: entries.length ? Math.round((correct / entries.length) * 100) : 0,
      };
    })
    .filter((item) => item.total > 0);

  const topScore = leaderboard[0]?.score || 0;
  const averageScore = leaderboard.length
    ? Math.round(leaderboard.reduce((sum, player) => sum + player.score, 0) / leaderboard.length)
    : 0;

  return (
    <div style={styles.shell}>
      <div style={styles.resultCard}>
        <div style={styles.badgeRow}>
          <span style={styles.badge}>Quiz complete</span>
          <span style={styles.badgeAlt}>{message}</span>
        </div>

        <h1 style={styles.title}>Final Results</h1>
        <p style={styles.subtitle}>Selected categories: {selectedCategories.join(", ")}</p>

        <div style={styles.quickStats}>
          <StatCard label="Correct" value={totalCorrect} hint={`${accuracy}% accuracy`} />
          <StatCard label="Wrong" value={totalWrong} hint={`${totalQuestions} total questions`} />
          <StatCard label="Best player" value={topScore} hint={`Average: ${averageScore}`} />
          <StatCard label="Saved best" value={bestScore} hint="LocalStorage" />
        </div>

        <div style={styles.summaryBanner}>
          <div style={styles.summaryScore}>{accuracy}%</div>
          <div>
            <div style={styles.summaryMessage}>{message}</div>
            <div style={styles.summarySubtext}>You answered {totalCorrect} out of {totalQuestions} correctly.</div>
          </div>
        </div>

        <div style={styles.sectionTitle}>Leaderboard</div>
        <div style={styles.leaderboardGrid}>
          {leaderboard.map((player, index) => (
            <div key={player.playerNumber} style={styles.leaderCard}>
              <div style={styles.leaderTopRow}>
                <div style={styles.leaderRank}>#{index + 1}</div>
                <div>
                  <div style={styles.leaderPlayer}>Player {player.playerNumber}</div>
                  <div style={styles.leaderMeta}>{player.answers.length} questions</div>
                </div>
                <div style={styles.leaderScore}>{player.score}</div>
              </div>
              <div style={styles.miniBarOuter}>
                <div
                  style={{
                    ...styles.miniBarInner,
                    width: `${Math.round((player.score / player.answers.length) * 100)}%`,
                  }}
                />
              </div>
              <div style={styles.leaderFooter}>{Math.round((player.score / player.answers.length) * 100)}% accuracy</div>

              <details style={styles.detailsBox}>
                <summary style={styles.summaryToggle}>Review answers</summary>
                <div style={styles.reviewList}>
                  {player.answers.map((answer, idx) => (
                    <div key={`${player.playerNumber}-${idx}`} style={styles.reviewItem}>
                      <div style={styles.reviewQuestion}>{answer.question}</div>
                      <div style={styles.reviewLine}>Your answer: {answer.selectedText}</div>
                      <div style={styles.reviewLine}>Correct answer: {answer.correctText}</div>
                      <div style={answer.isCorrect ? styles.reviewCorrect : styles.reviewWrong}>
                        {answer.isCorrect ? "Correct" : "Wrong"}
                        {answer.timedOut ? " · timed out" : ""}
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>

        <div style={styles.sectionTitle}>Category performance</div>
        <div style={styles.categoryPerformance}>
          {categoryStats.map((item) => (
            <div key={item.category} style={styles.performanceCard}>
              <div style={styles.performanceTopRow}>
                <span>{item.category}</span>
                <span>{item.correct}/{item.total}</span>
              </div>
              <div style={styles.progressBarOuter}>
                <div style={{ ...styles.progressBarInner, width: `${item.percent}%` }} />
              </div>
              <div style={styles.leaderFooter}>{item.percent}% correct</div>
            </div>
          ))}
        </div>

        <button type="button" style={styles.restartButton} onClick={restart}>
          Play again
        </button>
      </div>
    </div>
  );
}

function StatCard({ label, value, hint }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
      <div style={styles.statHint}>{hint}</div>
    </div>
  );
}

function FieldRow({ label, children }) {
  return (
    <div style={styles.fieldRow}>
      <label style={styles.fieldLabel}>{label}</label>
      {children}
    </div>
  );
}

function Select({ children, value, onChange }) {
  return (
    <select value={value} onChange={onChange} style={styles.select}>
      {children}
    </select>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    background:
      "radial-gradient(circle at top, rgba(250, 204, 21, 0.12), transparent 22%), radial-gradient(circle at right, rgba(56, 189, 248, 0.10), transparent 22%), linear-gradient(180deg, #020617 0%, #07111f 100%)",
  },
  shell: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "28px",
    boxSizing: "border-box",
  },
  heroGlow: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    background:
      "radial-gradient(circle at 20% 20%, rgba(250, 204, 21, 0.10), transparent 24%), radial-gradient(circle at 80% 18%, rgba(34, 197, 94, 0.08), transparent 22%), radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.10), transparent 25%)",
    filter: "blur(12px)",
  },
  setupCard: {
    position: "relative",
    width: "min(1100px, 100%)",
    background: "rgba(2, 6, 23, 0.88)",
    border: "1px solid rgba(148, 163, 184, 0.16)",
    borderRadius: "28px",
    boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
    padding: "28px",
    backdropFilter: "blur(18px)",
  },
  quizCard: {
    width: "min(1100px, 100%)",
    background: "rgba(2, 6, 23, 0.88)",
    border: "1px solid rgba(148, 163, 184, 0.16)",
    borderRadius: "28px",
    boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
    padding: "28px",
    backdropFilter: "blur(18px)",
  },
  resultCard: {
    width: "min(1160px, 100%)",
    background: "rgba(2, 6, 23, 0.88)",
    border: "1px solid rgba(148, 163, 184, 0.16)",
    borderRadius: "28px",
    boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
    padding: "28px",
    backdropFilter: "blur(18px)",
  },
  badgeRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "14px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(250, 204, 21, 0.14)",
    color: "#fde68a",
    border: "1px solid rgba(250, 204, 21, 0.22)",
    fontSize: "13px",
    fontWeight: 700,
  },
  badgeAlt: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(56, 189, 248, 0.12)",
    color: "#bae6fd",
    border: "1px solid rgba(56, 189, 248, 0.22)",
    fontSize: "13px",
    fontWeight: 700,
  },
  title: {
    margin: "0 0 10px",
    fontSize: "clamp(32px, 4vw, 54px)",
    lineHeight: 1.05,
    letterSpacing: "-0.03em",
    color: "#f8fafc",
  },
  subtitle: {
    margin: "0 0 22px",
    color: "#cbd5e1",
    lineHeight: 1.6,
    fontSize: "15px",
    maxWidth: "850px",
  },
  quickStats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "14px",
    marginBottom: "22px",
  },
  statCard: {
    padding: "16px",
    borderRadius: "20px",
    background: "rgba(15, 23, 42, 0.96)",
    border: "1px solid rgba(148, 163, 184, 0.12)",
  },
  statValue: {
    fontSize: "30px",
    fontWeight: 800,
    color: "#facc15",
    lineHeight: 1,
  },
  statLabel: {
    marginTop: "8px",
    color: "#e2e8f0",
    fontWeight: 700,
  },
  statHint: {
    marginTop: "6px",
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.4,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "14px",
    marginBottom: "20px",
  },
  fieldRow: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "14px",
    borderRadius: "18px",
    background: "rgba(15, 23, 42, 0.85)",
    border: "1px solid rgba(148, 163, 184, 0.12)",
  },
  fieldLabel: {
    color: "#cbd5e1",
    fontSize: "14px",
    fontWeight: 700,
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid rgba(148, 163, 184, 0.18)",
    background: "#020617",
    color: "#f8fafc",
    outline: "none",
    fontSize: "15px",
  },
  categoryHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "14px",
    alignItems: "flex-start",
    marginBottom: "14px",
    flexWrap: "wrap",
  },
  sectionTitle: {
    color: "#f8fafc",
    fontSize: "18px",
    fontWeight: 800,
    marginBottom: "6px",
  },
  sectionSubtext: {
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: 1.5,
  },
  categoryActions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  linkButton: {
    border: "1px solid rgba(148, 163, 184, 0.18)",
    background: "rgba(15, 23, 42, 0.95)",
    color: "#e2e8f0",
    borderRadius: "999px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 700,
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "12px",
    marginBottom: "18px",
  },
  categoryPill: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 14px",
    borderRadius: "16px",
    border: "1px solid rgba(148, 163, 184, 0.15)",
    background: "rgba(15, 23, 42, 0.96)",
    color: "#e2e8f0",
    cursor: "pointer",
    textAlign: "left",
    fontWeight: 700,
    transition: "transform 0.15s ease, border-color 0.15s ease",
  },
  categoryPillActive: {
    background: "rgba(15, 23, 42, 1)",
    boxShadow: "0 0 0 1px rgba(250, 204, 21, 0.08) inset",
  },
  categoryIcon: {
    width: "30px",
    height: "30px",
    borderRadius: "999px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  warningBox: {
    padding: "14px 16px",
    borderRadius: "16px",
    background: "rgba(248, 113, 113, 0.1)",
    border: "1px solid rgba(248, 113, 113, 0.22)",
    color: "#fecaca",
    marginBottom: "18px",
  },
  startButton: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "16px",
    border: "none",
    background: "linear-gradient(90deg, #facc15 0%, #f59e0b 100%)",
    color: "#111827",
    fontWeight: 900,
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(250, 204, 21, 0.2)",
  },
  startButtonDisabled: {
    opacity: 0.45,
    cursor: "not-allowed",
    boxShadow: "none",
  },
  quizTopRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "flex-start",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  quizTitle: {
    margin: "10px 0 8px",
    color: "#f8fafc",
    fontSize: "clamp(22px, 2.8vw, 34px)",
    lineHeight: 1.2,
    maxWidth: "850px",
  },
  quizMeta: {
    color: "#94a3b8",
    fontSize: "14px",
  },
  timerBox: {
    minWidth: "110px",
    padding: "14px 16px",
    borderRadius: "18px",
    background: "rgba(15, 23, 42, 0.92)",
    border: "1px solid rgba(244, 63, 94, 0.18)",
    textAlign: "center",
  },
  timerLabel: {
    color: "#fca5a5",
    fontSize: "13px",
    fontWeight: 700,
    marginBottom: "6px",
  },
  timerValue: {
    color: "#f8fafc",
    fontSize: "30px",
    fontWeight: 900,
  },
  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    color: "#cbd5e1",
    fontSize: "14px",
    marginBottom: "10px",
  },
  progressBarOuter: {
    width: "100%",
    height: "10px",
    borderRadius: "999px",
    overflow: "hidden",
    background: "rgba(148, 163, 184, 0.14)",
    marginBottom: "22px",
  },
  progressBarInner: {
    height: "100%",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #22c55e 0%, #06b6d4 100%)",
    transition: "width 0.25s ease",
  },
  optionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "12px",
  },
  optionButton: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    borderRadius: "18px",
    border: "1px solid rgba(148, 163, 184, 0.16)",
    color: "#f8fafc",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    textAlign: "left",
    minHeight: "68px",
    transition: "transform 0.15s ease, border-color 0.15s ease, background 0.15s ease",
  },
  optionDefault: {
    background: "linear-gradient(180deg, rgba(15, 23, 42, 0.96), rgba(15, 23, 42, 0.86))",
  },
  optionCorrect: {
    background: "linear-gradient(180deg, rgba(22, 163, 74, 0.30), rgba(15, 23, 42, 0.88))",
    borderColor: "rgba(34, 197, 94, 0.45)",
  },
  optionWrong: {
    background: "linear-gradient(180deg, rgba(220, 38, 38, 0.30), rgba(15, 23, 42, 0.88))",
    borderColor: "rgba(248, 113, 113, 0.45)",
  },
  optionLetter: {
    width: "34px",
    height: "34px",
    borderRadius: "999px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.08)",
    flexShrink: 0,
    fontSize: "13px",
  },
  feedbackRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "center",
    marginTop: "18px",
    flexWrap: "wrap",
  },
  feedbackText: {
    color: "#e2e8f0",
    fontWeight: 700,
  },
  feedbackHint: {
    color: "#94a3b8",
    fontSize: "14px",
  },
  summaryBanner: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    padding: "18px",
    borderRadius: "22px",
    background: "linear-gradient(135deg, rgba(250, 204, 21, 0.15), rgba(56, 189, 248, 0.10))",
    border: "1px solid rgba(148, 163, 184, 0.14)",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  summaryScore: {
    width: "92px",
    height: "92px",
    borderRadius: "999px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    fontSize: "28px",
    color: "#facc15",
    background: "rgba(2, 6, 23, 0.84)",
    border: "1px solid rgba(250, 204, 21, 0.22)",
    flexShrink: 0,
  },
  summaryMessage: {
    fontSize: "24px",
    fontWeight: 900,
    color: "#f8fafc",
    marginBottom: "4px",
  },
  summarySubtext: {
    color: "#cbd5e1",
    lineHeight: 1.5,
  },
  leaderboardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "14px",
    marginBottom: "22px",
  },
  leaderCard: {
    borderRadius: "22px",
    padding: "18px",
    background: "rgba(15, 23, 42, 0.95)",
    border: "1px solid rgba(148, 163, 184, 0.12)",
  },
  leaderTopRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "12px",
  },
  leaderRank: {
    width: "44px",
    height: "44px",
    borderRadius: "999px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(250, 204, 21, 0.16)",
    color: "#fde68a",
    fontWeight: 900,
  },
  leaderPlayer: {
    color: "#f8fafc",
    fontWeight: 900,
    fontSize: "16px",
  },
  leaderMeta: {
    color: "#94a3b8",
    fontSize: "13px",
    marginTop: "2px",
  },
  leaderScore: {
    color: "#22c55e",
    fontSize: "28px",
    fontWeight: 900,
  },
  miniBarOuter: {
    width: "100%",
    height: "9px",
    borderRadius: "999px",
    background: "rgba(148, 163, 184, 0.12)",
    overflow: "hidden",
    marginBottom: "8px",
  },
  miniBarInner: {
    height: "100%",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #22c55e 0%, #facc15 100%)",
  },
  leaderFooter: {
    color: "#cbd5e1",
    fontSize: "13px",
    marginBottom: "8px",
  },
  detailsBox: {
    marginTop: "8px",
  },
  summaryToggle: {
    cursor: "pointer",
    color: "#facc15",
    fontWeight: 800,
    marginBottom: "10px",
    outline: "none",
  },
  reviewList: {
    display: "grid",
    gap: "10px",
    marginTop: "12px",
  },
  reviewItem: {
    padding: "12px",
    borderRadius: "16px",
    background: "rgba(2, 6, 23, 0.78)",
    border: "1px solid rgba(148, 163, 184, 0.10)",
  },
  reviewQuestion: {
    color: "#f8fafc",
    fontWeight: 800,
    lineHeight: 1.45,
    marginBottom: "6px",
  },
  reviewLine: {
    color: "#cbd5e1",
    fontSize: "14px",
    marginBottom: "4px",
    lineHeight: 1.45,
  },
  reviewCorrect: {
    color: "#86efac",
    fontWeight: 800,
    fontSize: "13px",
  },
  reviewWrong: {
    color: "#fca5a5",
    fontWeight: 800,
    fontSize: "13px",
  },
  categoryPerformance: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "12px",
    marginBottom: "20px",
  },
  performanceCard: {
    padding: "14px",
    borderRadius: "18px",
    background: "rgba(15, 23, 42, 0.95)",
    border: "1px solid rgba(148, 163, 184, 0.12)",
  },
  performanceTopRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    color: "#f8fafc",
    fontWeight: 800,
    marginBottom: "8px",
  },
  restartButton: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "16px",
    border: "none",
    background: "linear-gradient(90deg, #facc15 0%, #fb7185 100%)",
    color: "#111827",
    fontWeight: 900,
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(250, 204, 21, 0.16)",
  },
};

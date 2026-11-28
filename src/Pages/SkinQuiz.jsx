
import { useState } from "react";
import "./SkinQuiz.css";

const questions = [
  {
    question: "How does your skin feel after cleansing?",
    options: [
      { text: "Tight and dry", type: "Dry" },
      { text: "Soft and comfortable", type: "Normal" },
      { text: "Oily and shiny", type: "Oily" },
      { text: "Dry in some areas and oily in others", type: "Combination" },
    ],
  },
  {
    question: "How does your skin feel during the day?",
    options: [
      { text: "Dry and sometimes flaky", type: "Dry" },
      { text: "Shiny all over", type: "Oily" },
      { text: "Oily in my T-zone only", type: "Combination" },
      { text: "Comfortable and balanced", type: "Normal" },
    ],
  },
  {
    question: "How would you describe your pores?",
    options: [
      { text: "Small and barely visible", type: "Normal" },
      { text: "Visible, especially around my nose", type: "Combination" },
      { text: "Visible in most areas", type: "Oily" },
      { text: "Small, but my skin often feels dry", type: "Dry" },
    ],
  },
  {
    question: "How does your skin react to moisturizer?",
    options: [
      { text: "It absorbs quickly and my skin still feels dry", type: "Dry" },
      { text: "My skin feels comfortable", type: "Normal" },
      { text: "My skin becomes shiny or greasy", type: "Oily" },
      { text: "Some areas absorb it quickly, others feel greasy", type: "Combination" },
    ],
  },
  {
    question: "Which description sounds most like your skin?",
    options: [
      { text: "Usually dry and needs extra moisture", type: "Dry" },
      { text: "Usually balanced, without much oil or dryness", type: "Normal" },
      { text: "Gets oily quickly throughout the day", type: "Oily" },
      { text: "Oily in some areas and dry in others", type: "Combination" },
    ],
  },
];

const skinDescriptions = {
  Dry: "Your skin tends to feel dry and may need extra hydration and moisture support.",
  Oily: "Your skin tends to produce more oil, especially throughout the day.",
  Combination: "Your skin may be oily in the T-zone and drier in other areas.",
  Normal: "Your skin appears relatively balanced, with neither excessive oiliness nor dryness.",
};

export default function SkinQuiz() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState("");

  const handleNext = () => {
    const updatedAnswers = [...answers, answer];
    setAnswers(updatedAnswers);
    setAnswer("");

    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      const scores = {
        Dry: 0,
        Oily: 0,
        Combination: 0,
        Normal: 0,
      };

      updatedAnswers.forEach((type) => {
        scores[type]++;
      });

      const highestScore = Math.max(...Object.values(scores));

      const winners = Object.keys(scores).filter(
        (type) => scores[type] === highestScore
      );

      setResult(winners[0]);
    }
  };

  const products = JSON.parse(
    localStorage.getItem("products") || "[]"
  );

  const recommendedProducts = products.filter((product) =>
    Array.isArray(product.skinTypes) &&
    product.skinTypes.some(
      (type) => type.toLowerCase() === result.toLowerCase()
    )
  );

  const resetQuiz = () => {
    setStarted(false);
    setQuestionIndex(0);
    setAnswer("");
    setAnswers([]);
    setResult("");
  };

  return (
    <div className="skin-quiz">
      <div className="quiz-intro">

        {!started ? (
          <>
            <span className="quiz-subtitle">
              YOONSEUL SKINCARE
            </span>

            <h1>Let's Get to Know Your Skin</h1>

            <p>
              Every skin is unique.
              Discover your skin type and find
              the perfect skincare essentials for you.
            </p>

            <button
              className="start-quiz-btn"
              onClick={() => setStarted(true)}
            >
              Start Your Quiz
            </button>

            <span className="quiz-note">
              A few questions. A better understanding of your skin.
            </span>
          </>
        ) : result ? (
          <>
            <span className="quiz-subtitle">
              YOUR SKIN TYPE RESULT
            </span>

            <h1>{result} Skin</h1>

            <p>{skinDescriptions[result]}</p>

            <h2 className="recommended-title">
              Recommended For Your Skin
            </h2>

            <div className="recommended-products">
              {recommendedProducts.length > 0 ? (
                recommendedProducts.map((product) => (
                  <div className="recommended-card" key={product.id}>
                    <img src={product.image} alt={product.name} />

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <span>JD {product.price}</span>
                  </div>
                ))
              ) : (
                <p>
                  No matching products found yet.
                  Please check the skin types assigned to your products.
                </p>
              )}
            </div>

            <button
              className="start-quiz-btn"
              onClick={resetQuiz}
            >
              Retake Quiz
            </button>
          </>
        ) : (
          <>
            <span className="quiz-subtitle">
              QUESTION {questionIndex + 1} OF {questions.length}
            </span>

            <div className="quiz-progress">
              <div
                className="quiz-progress-fill"
                style={{
                  width: `${((questionIndex + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h1>{questions[questionIndex].question}</h1>

            <div className="quiz-options">
              {questions[questionIndex].options.map((option) => (
                <button
                  key={option.text}
                  className={`quiz-option ${
                    answer === option.type ? "selected" : ""
                  }`}
                  onClick={() => setAnswer(option.type)}
                >
                  {option.text}
                </button>
              ))}
            </div>

            <button
              className="start-quiz-btn"
              onClick={handleNext}
              disabled={!answer}
            >
              {questionIndex === questions.length - 1
                ? "See My Results"
                : "Next Question"}
            </button>
          </>
        )}

      </div>
    </div>
  );
}

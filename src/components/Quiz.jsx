import React, { useState } from "react";

const questions = [
  {
    question: "Which article gives the right to constitutional remedies?",
    options: ["Article 12", "Article 32", "Article 19", "Article 25"],
    answer: 1,
  },
  {
    question: "Fundamental Duties were added by which Amendment?",
    options: ["42nd", "44th", "61st", "73rd"],
    answer: 0,
  },
  {
    question: "Which right includes freedom of speech and expression?",
    options: [
      "Right to Equality",
      "Right to Freedom",
      "Right against Exploitation",
      "Cultural and Educational Rights",
    ],
    answer: 1,
  },
  {
    question: "Who is called the principal architect of the Indian Constitution?",
    options: [
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "B. R. Ambedkar",
      "Sardar Patel",
    ],
    answer: 2,
  },
  {
    question: "The Preamble declares India as a:",
    options: [
      "Unitary, secular, democratic republic",
      "Sovereign, socialist, secular, democratic republic",
      "Sovereign, federal, democratic monarchy",
      "Socialist, secular, democratic monarchy",
    ],
    answer: 1,
  },
  {
    question: "Which body can declare a law unconstitutional?",
    options: ["Lok Sabha", "Rajya Sabha", "President", "Supreme Court"],
    answer: 3,
  },
  {
    question: "Which part of the Constitution deals with Fundamental Rights?",
    options: ["Part I", "Part II", "Part III", "Part IV"],
    answer: 2,
  },
  {
    question: "Directive Principles of State Policy are:",
    options: ["Justiciable", "Non‑justiciable", "Fundamental duties", "Preamble"],
    answer: 1,
  },
  {
    question: "Which schedule contains the list of languages?",
    options: [
      "Seventh Schedule",
      "Tenth Schedule",
      "Eighth Schedule",
      "Twelfth Schedule",
    ],
    answer: 2,
  },
  {
    question: "Fundamental rights can be suspended during:",
    options: [
      "No situation",
      "Financial emergency only",
      "National emergency in certain cases",
      "State emergency only",
    ],
    answer: 2,
  },
];

const Quiz = () => {
  const [selected, setSelected] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionChange = (qIndex, optionIndex) => {
    if (submitted) return;
    const updated = [...selected];
    updated[qIndex] = optionIndex;
    setSelected(updated);
  };

  const handleSubmit = () => {
    let sc = 0;
    questions.forEach((q, i) => {
      if (selected[i] === q.answer) sc += 1;
    });
    setScore(sc);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(Array(questions.length).fill(null));
    setSubmitted(false);
    setScore(0);
  };

  return (
    <section>
      <h2>Quiz on the Indian Constitution</h2>
      {questions.map((q, qIndex) => (
        <div key={qIndex} className="question-card">
          <p>
            {qIndex + 1}. {q.question}
          </p>
          {q.options.map((opt, optIndex) => (
            <label key={optIndex} className="option">
              <input
                type="radio"
                name={`q-${qIndex}`}
                value={optIndex}
                checked={selected[qIndex] === optIndex}
                onChange={() => handleOptionChange(qIndex, optIndex)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      {!submitted && (
        <button className="primary" onClick={handleSubmit}>
          Finish Attempt
        </button>
      )}

      {submitted && (
        <div className="result-box">
          <p>
            Your score: {score} / {questions.length}
          </p>
          <p>
            Percentage: {((score / questions.length) * 100).toFixed(0)}%
          </p>
          <button onClick={handleReset}>Retake Quiz</button>
        </div>
      )}
    </section>
  );
};

export default Quiz;
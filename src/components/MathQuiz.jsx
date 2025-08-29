import React, { useState } from "react";
import Answer from "./Answer";

function MathQuiz() {
  const [score, setScore] = useState(0);
  const [a, setA] = useState(generateNumber());
  const [b, setB] = useState(generateNumber());

  function generateNumber() {
    return Math.floor(Math.random() * 10) + 1; // случайные числа от 1 до 10
  }

  // Функция проверки ответа
  const updatePoints = (userAnswer) => {
    if (parseInt(userAnswer, 10) === a + b) {
      setScore(score + 1);
    } else {
      setScore(score - 1);
    }
    // Генерируем новый пример
    setA(generateNumber());
    setB(generateNumber());
  };

  return (
    <div style={styles.container}>
      <h1>Math Quiz</h1>
      <h2>
        Сколько будет: {a} + {b} ?
      </h2>
      <h3>Ваш счёт: {score}</h3>
      <Answer updatePoints={updatePoints} />
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
};

export default MathQuiz;

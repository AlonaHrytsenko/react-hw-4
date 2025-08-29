import React, { useState } from "react";

function Answer({ updatePoints }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim() !== "") {
      updatePoints(answer);
      setAnswer(""); // очистка поля после ответа
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="number"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Ваш ответ"
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Проверить
      </button>
    </form>
  );
}

const styles = {
  form: {
    marginTop: "20px",
  },
  input: {
    padding: "8px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginRight: "10px",
    width: "100px",
    textAlign: "center",
  },
  button: {
    padding: "8px 16px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
};

export default Answer;

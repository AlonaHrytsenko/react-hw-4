function CityCard({ city }) {
  if (!city) {
    return <p>Пожалуйста, выберите город из списка.</p>;
  }

  return (
    <div style={styles.card}>
      <h2>{city.name}</h2>
      <img src={city.imageUrl} alt={city.name} style={styles.image} />
      <p>{city.description}</p>
      <h3>Интересные факты:</h3>
      <ul>
        {city.facts.map((fact, index) => (
          <li key={index}>{fact}</li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "16px",
    maxWidth: "600px",
    marginTop: "20px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  },
};

export default CityCard;

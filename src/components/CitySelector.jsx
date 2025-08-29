function CitySelector({ cities, onSelectCity }) {
  return (
    <div>
      <h2>Выберите город:</h2>
      <select onChange={(e) => onSelectCity(e.target.value)}>
        <option value="">-- Выберите --</option>
        {cities.map((city, index) => (
          <option key={index} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;

const Filters = ({ onFilterChange, onSortChange }) => {
  
  const handleGenreChange = (e) => {
    onFilterChange(e.target.value);
  };

  const handleSortChange = (e) => {
    onSortChange(e.target.value);
  };

  return (
    <div>
      <h3>Filtros</h3>
      
      <div>
        <label htmlFor="genre">Filtrar por género:</label>
        <select id="genre" onChange={handleGenreChange} defaultValue="">
          <option value="">Todos los géneros</option>
          <option value="Drama">Drama</option>
          <option value="Comedy">Comedy</option>
          <option value="Action">Action</option>
          <option value="Thriller">Thriller</option>
          <option value="Horror">Horror</option>
          <option value="Science-Fiction">Science-Fiction</option>
          <option value="Romance">Romance</option>
          <option value="Crime">Crime</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Adventure">Adventure</option>
        </select>
      </div>

      <div>
        <label htmlFor="sort">Ordenar por:</label>
        <select id="sort" onChange={handleSortChange} defaultValue="">
          <option value="">Sin ordenar</option>
          <option value="rating-desc">Mejor valoradas</option>
          <option value="rating-asc">Peor valoradas</option>
          <option value="name-asc">Nombre (A-Z)</option>
          <option value="name-desc">Nombre (Z-A)</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
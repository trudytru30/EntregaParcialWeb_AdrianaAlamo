import SerieCard from './SerieCard';

const SeriesList = ({ series, onShowDetail, onToggleFavorite, favorites }) => {
  
  // Si no hay series, mostrar mensaje
  if (!series || series.length === 0) {
    return (
      <div>
        <p>No se encontraron series. Intenta con otra búsqueda.</p>
      </div>
    );
  }

  // Función para verificar si una serie está en favoritos
  const isFavorite = (serieId) => {
    return favorites.some(fav => fav.id === serieId);
  };

  return (
    <div>
      <h2>Resultados de búsqueda ({series.length})</h2>
      <div>
        {series.map((item) => (
          <SerieCard
            key={item.show.id}
            serie={item.show}
            onShowDetail={onShowDetail}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite(item.show.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default SeriesList;
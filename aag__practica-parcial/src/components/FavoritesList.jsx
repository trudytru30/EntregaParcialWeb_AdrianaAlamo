import SerieCard from './SerieCard';

const FavoritesList = ({ favorites, onShowDetail, onToggleFavorite }) => {
  
  // Si no hay favoritos, mostrar mensaje
  if (!favorites || favorites.length === 0) {
    return (
      <div>
        <h2>Mis Favoritos</h2>
        <p>No tienes series favoritas aún. ¡Añade algunas!</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Mis Favoritos ({favorites.length})</h2>
      <div>
        {favorites.map((serie) => (
          <SerieCard
            key={serie.id}
            serie={serie}
            onShowDetail={onShowDetail}
            onToggleFavorite={onToggleFavorite}
            isFavorite={true}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;
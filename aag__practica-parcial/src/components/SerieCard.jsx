const SerieCard = ({ serie, onShowDetail, onToggleFavorite, isFavorite }) => {
  
  // Manejar el click en la tarjeta para ver detalle
  const handleCardClick = () => {
    onShowDetail(serie);
  };

  // Manejar el click en el botón de favorito
  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Evita que se active el click de la tarjeta
    onToggleFavorite(serie);
  };

  // Imagen por defecto si no hay imagen disponible
  const imageUrl = serie.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image';

  return (
    <div onClick={handleCardClick}>
      <img 
        src={imageUrl} 
        alt={serie.name} 
      />
      
      <h3>{serie.name}</h3>
      
      <button onClick={handleFavoriteClick}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
    </div>
  );
};

export default SerieCard;
import { useEffect, useState } from 'react';

const SerieDetailModal = ({ serie, onClose, onToggleFavorite, isFavorite }) => {
  const [detailedSerie, setDetailedSerie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Petición para obtener información detallada
  useEffect(() => {
    if (serie) {
      setLoading(true);
      setError(false);
      
      fetch(`https://api.tvmaze.com/shows/${serie.id}`)
        .then(response => response.json())
        .then(data => {
          setDetailedSerie(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error al obtener detalles:', error);
          setError(true);
          setLoading(false);
        });
    }
  }, [serie]);

  // Si no hay serie seleccionada, no mostrar nada
  if (!serie) return null;

  // Función para cerrar el modal al hacer click en el fondo
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Función para limpiar el HTML del resumen
  const getCleanSummary = (summary) => {
    if (!summary) return 'No hay resumen disponible';
    return summary.replace(/<[^>]*>/g, '');
  };

  return (
    <div onClick={handleBackdropClick}>
      <div>
        <button onClick={onClose}>✕</button>
        
        {loading && <p>Cargando detalles...</p>}
        
        {error && <p>Error al cargar los detalles de la serie</p>}
        
        {detailedSerie && !loading && (
          <>
            <img 
              src={detailedSerie.image?.original || detailedSerie.image?.medium || 'https://via.placeholder.com/300x400?text=No+Image'} 
              alt={detailedSerie.name}
            />
            
            <div>
              <h2>{detailedSerie.name}</h2>
              
              <button onClick={() => onToggleFavorite(serie)}>
                {isFavorite ? '❤️ Quitar de favoritos' : '🤍 Añadir a favoritos'}
              </button>
              
              <div>
                <p><strong>Género:</strong> {detailedSerie.genres?.join(', ') || 'N/A'}</p>
                <p><strong>Lenguaje:</strong> {detailedSerie.language || 'N/A'}</p>
                <p><strong>Estreno:</strong> {detailedSerie.premiered || 'N/A'}</p>
                <p><strong>Estado:</strong> {detailedSerie.status || 'N/A'}</p>
                <p><strong>Calificación:</strong> {detailedSerie.rating?.average || 'N/A'} ⭐</p>
                {detailedSerie.network && (
                  <p><strong>Red:</strong> {detailedSerie.network.name}</p>
                )}
              </div>
              
              <div>
                <h3>Resumen</h3>
                <p>{getCleanSummary(detailedSerie.summary)}</p>
              </div>
              
              {detailedSerie.officialSite && (
                <a href={detailedSerie.officialSite} target="_blank" rel="noopener noreferrer">
                  Sitio oficial
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SerieDetailModal;
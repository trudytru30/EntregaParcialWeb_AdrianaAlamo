
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SeriesList from './components/SeriesList';
import FavoritesList from './components/FavoritesList';
import SerieDetails from './components/SerieDetails';
import Filters from './components/Filters';
import './App.css';

function App() {
  // Estados principales
  const [series, setSeries] = useState([]);
  const [filteredSeries, setFilteredSeries] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedSerie, setSelectedSerie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [genreFilter, setGenreFilter] = useState('');
  const [sortOption, setSortOption] = useState('');

  // Cargar favoritos desde localStorage al montar el componente
  useEffect(() => {
    const storedFavorites = localStorage.getItem('tvmaze-favorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error('Error al cargar favoritos:', error);
      }
    }
  }, []);

  // Guardar favoritos en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem('tvmaze-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Cargar series populares al iniciar la aplicación
  useEffect(() => {
    const loadInitialSeries = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('https://api.tvmaze.com/shows');
        
        if (!response.ok) {
          throw new Error('Error al cargar series');
        }

        const data = await response.json();
        
        // Convertir al formato de búsqueda {show: {...}}
        const formattedData = data.map(show => ({ show }));
        
        // Mostrar las primeras 20 series
        setSeries(formattedData.slice(0, 20));
        
      } catch (error) {
        console.error('Error al cargar series iniciales:', error);
        setError('Error al cargar series iniciales');
      } finally {
        setLoading(false);
      }
    };

    loadInitialSeries();
  }, []);

  // Función para buscar series
  const handleSearch = async (searchTerm) => {
    setLoading(true);
    setError(null);
    setSeries([]); // Limpiar resultados anteriores

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${searchTerm}`
      );
      
      if (!response.ok) {
        throw new Error('Error en la búsqueda');
      }

      const data = await response.json();
      setSeries(data);
      
    } catch (error) {
      console.error('Error al buscar series:', error);
      setError('Hubo un error al buscar series. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // Función para mostrar detalles de una serie
  const handleShowDetail = (serie) => {
    setSelectedSerie(serie);
  };

  // Función para cerrar el modal de detalles
  const handleCloseDetail = () => {
    setSelectedSerie(null);
  };

  // Función para añadir/quitar de favoritos
  const handleToggleFavorite = (serie) => {
    const isFavorite = favorites.some(fav => fav.id === serie.id);

    if (isFavorite) {
      // Quitar de favoritos
      setFavorites(favorites.filter(fav => fav.id !== serie.id));
    } else {
      // Añadir a favoritos
      setFavorites([...favorites, serie]);
    }
  };

  // Verificar si una serie está en favoritos
  const isSerieInFavorites = (serieId) => {
    return favorites.some(fav => fav.id === serieId);
  };

  return (
    <div className="App">
      <header>
        <h1>🎬 Buscador de Series TV</h1>
        <p>Busca tus series favoritas y guárdalas</p>
      </header>

      <main>
        {/* Barra de búsqueda */}
        <SearchBar onSearch={handleSearch} />

        {/* Mensaje de carga */}
        {loading && <p>Buscando series...</p>}

        {/* Mensaje de error */}
        {error && <p>{error}</p>}

        {/* Lista de favoritos */}
        <FavoritesList
          favorites={favorites}
          onShowDetail={handleShowDetail}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Lista de resultados de búsqueda */}
        {series.length > 0 && (
          <SeriesList
            series={series}
            onShowDetail={handleShowDetail}
            onToggleFavorite={handleToggleFavorite}
            favorites={favorites}
          />
        )}

        {/* Modal de detalles */}
        <SerieDetails
          serie={selectedSerie}
          onClose={handleCloseDetail}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={selectedSerie ? isSerieInFavorites(selectedSerie.id) : false}
        />
      </main>
    </div>
  );
}

export default App;
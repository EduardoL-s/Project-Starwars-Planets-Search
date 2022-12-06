import { useState } from 'react';
import PropTypes from 'prop-types';
import AppContext from './AppContext';

function AppProvider({ children }) {
  const [planets, setplanets] = useState([]);

  const planetsApi = async () => {
    const api = await fetch('https://swapi.dev/api/planets');
    const data = await api.json();
    const { results } = data;
    results.forEach((result) => {
      delete result.residents;
    });
    setplanets(results);
  };

  const values = {
    planets,
    planetsApi,
    setplanets,
  };

  return (
    <AppContext.Provider value={ values }>
      { children }
    </AppContext.Provider>
  );
}

AppProvider.propTypes = {
  children: PropTypes.element,
}.isRequired;

export default AppProvider;

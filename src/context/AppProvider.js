import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import AppContext from './AppContext';

function AppProvider({ children }) {
  const [planets, setplanets] = useState([]);
  const [search, setSearch] = useState('');
  const [newColumn, setNewColumn] = useState(['population', 'orbital_period',
    'diameter', 'rotation_period', 'surface_water']);
  const [column, setColumn] = useState(newColumn[0]);
  const [comparison, setComparison] = useState('maior que');
  const [filterValue, setFilterValue] = useState(0);
  const [currentFilters, setCurrentFilters] = useState([]);
  const [removed, setRemoved] = useState('');
  const [planetBackup, setplanetsBackup] = useState([]);

  const planetsApi = async () => {
    const api = await fetch('https://swapi.dev/api/planets');
    const data = await api.json();
    const { results } = data;
    results.forEach((result) => {
      delete result.residents;
    });
    setplanets(results);
    setplanetsBackup(results);
  };

  const filtersInPage = () => {
    const filterEx = `${column} ${comparison} ${filterValue}`;
    setCurrentFilters([...currentFilters, filterEx]);
  };

  const dinamicColumnValue = () => {
    setNewColumn(newColumn.filter((opcao) => opcao !== column));
  };

  const filtersOp = () => {
    switch (comparison) {
    case 'maior que':
      setplanets(planets.filter((planet) => +planet[column] > +filterValue));
      break;
    case 'menor que':
      setplanets(planets.filter((planet) => +planet[column] < filterValue));
      break;
    case 'igual a':
      setplanets(planets.filter((planet) => +planet[column] === +filterValue));
      break;
    default:
      console.log(comparison);
      break;
    }
    filtersInPage();
    dinamicColumnValue();
  };

  useEffect(() => {
    setColumn(newColumn[0]);
  }, [newColumn]);

  const filteredByName = planets.filter((planet) => planet.name.toLowerCase()
    .includes(search.toLowerCase()));

  const removeThisFilter = (event) => {
    const restoredColumn = event.target.name.split(' ');
    setNewColumn([...newColumn, restoredColumn[0]]);
    setCurrentFilters(currentFilters.filter((filtro) => filtro !== event.target.name));
    setRemoved(restoredColumn);
  };

  useEffect(() => {
    currentFilters.forEach((filtro) => {
      const saw = filtro.split(' ');
      if (saw.includes('maior')) {
        setplanets(planetBackup.filter((planet) => +planet[saw[0]] > +saw[3]));
      }
      if (saw.includes('menor')) {
        setplanets(planetBackup.filter((planet) => +planet[saw[0]] < +saw[3]));
      }
      if (saw.includes('igual')) {
        setplanets(planetBackup.filter((planet) => +planet[saw[0]] === +saw[3]));
      }
    });
    if (currentFilters.length === 0) {
      planetsApi();
    }
  }, [removed]);

  const values = {
    planets,
    planetsApi,
    setplanets,
    search,
    setSearch,
    filteredByName,
    column,
    setColumn,
    comparison,
    setComparison,
    filterValue,
    setFilterValue,
    filtersOp,
    newColumn,
    currentFilters,
    setCurrentFilters,
    setNewColumn,
    removeThisFilter,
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

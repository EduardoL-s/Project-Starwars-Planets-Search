import { useContext } from 'react';
import AppContext from '../context/AppContext';

function Filters() {
  const { search, setSearch, column, setColumn, comparison, setComparison, filterValue,
    setFilterValue, filtersOp, newColumn, currentFilters,
    setCurrentFilters, setNewColumn, planetsApi,
    removeThisFilter } = useContext(AppContext);

  return (
    <form>
      <label htmlFor="name-filter">
        <input
          data-testid="name-filter"
          type="text"
          name="name-filter"
          id="name-filter"
          placeholder="Buscar"
          value={ search }
          onChange={ (e) => setSearch(e.target.value) }
        />
      </label>

      <select
        data-testid="column-filter"
        name="column-filter"
        id="column-filter"
        value={ column }
        onChange={ (e) => setColumn(e.target.value) }
      >
        { newColumn.map((coluna) => (
          <option key={ coluna } value={ coluna }>{ coluna }</option>
        ))}
      </select>

      <select
        data-testid="comparison-filter"
        name="comparison-filter"
        id="comparison-filter"
        value={ comparison }
        onChange={ (e) => setComparison(e.target.value) }
      >
        <option value="maior que">maior que</option>
        <option value="menor que">menor que</option>
        <option value="igual a">igual a</option>
      </select>

      <label htmlFor="value-filter">
        <input
          data-testid="value-filter"
          type="number"
          name="value-filter"
          id="value-filter"
          value={ filterValue }
          onChange={ (e) => setFilterValue(e.target.value) }
        />
      </label>

      <button
        data-testid="button-filter"
        name="button-filter"
        type="button"
        onClick={ filtersOp }
      >
        Filtrar
      </button>

      <button
        data-testid="button-remove-filters"
        type="button"
        name="remove-all-filters"
        onClick={ () => {
          setCurrentFilters([]);
          setNewColumn(['population', 'orbital_period',
            'diameter', 'rotation_period', 'surface_water']);
          planetsApi();
        } }
      >
        Remover todas filtragens
      </button>

      { currentFilters.map((filtro) => (
        <div key={ filtro } data-testid="filter">
          <p>{ filtro }</p>
          <button
            type="button"
            name={ filtro }
            value={ filtro }
            onClick={ removeThisFilter }
          >
            X
          </button>
        </div>
      )) }
    </form>
  );
}

export default Filters;

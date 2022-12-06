import React, { useEffect, useContext, useState } from 'react';
import AppContext from '../context/AppContext';

function Table() {
  const { planets, planetsApi } = useContext(AppContext);
  const [search, setSearch] = useState('');

  const filteredByName = planets.filter((planet) => planet.name.toLowerCase()
    .includes(search.toLowerCase()));

  useEffect(() => {
    planetsApi();
  }, []);

  return (
    <>
      <header>
        <label htmlFor="name-filter">
          <input
            data-testid="name-filter"
            type="text"
            name="name-filter"
            placeholder="Buscar"
            value={ search }
            onChange={ (e) => setSearch(e.target.value) }
          />
        </label>
      </header>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Rotation Period</th>
            <th>Orbital Period</th>
            <th>Diameter</th>
            <th>Climate</th>
            <th>Gravity</th>
            <th>Terrain</th>
            <th>Surface Water</th>
            <th>Population</th>
            <th>Films</th>
            <th>Created</th>
            <th>Edited</th>
            <th>URL</th>
          </tr>
        </thead>
        <tbody>
          { filteredByName.map((planet) => (
            <tr key={ planet.name }>
              <td>{ planet.name }</td>
              <td>{ planet.rotation_period }</td>
              <td>{ planet.orbital_period }</td>
              <td>{ planet.diameter }</td>
              <td>{ planet.climate }</td>
              <td>{ planet.gravity }</td>
              <td>{ planet.terrain }</td>
              <td>{ planet.surface_water }</td>
              <td>{ planet.population }</td>
              <td>{ planet.films }</td>
              <td>{ planet.created }</td>
              <td>{ planet.edited }</td>
              <td>{ planet.url }</td>
            </tr>
          )) }
        </tbody>
      </table>
    </>
  );
}

export default Table;

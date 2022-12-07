import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import AppProvider from '../context/AppProvider';
import mockApi from './helpers/mockApi';
import userEvent from '@testing-library/user-event';

describe('Testa a aplicação no geral', () => {
  it('Verifica se a Aplicação funciona como deveria', async () => {
    global.fetch = jest.fn(async () => ({
      json: async () => mockApi,
    }));

    render(
    <AppProvider>
      <App />
    </AppProvider>
    );

  
  const busca = screen.getByTestId('name-filter');
  const column = screen.getByTestId('column-filter');
  const comparison = screen.getByTestId('comparison-filter');
  const value = screen.getByTestId('value-filter');
  const buttonFilter = screen.getByTestId('button-filter');
  const buttonRemoveAllFilters = screen.getByTestId('button-remove-filters');
  
    expect(busca && column && comparison && value && buttonFilter && buttonRemoveAllFilters).toBeInTheDocument();

  const nameTable = screen.getByText('Name');
  const rotationPeriodTable = screen.getByText('Rotation Period');
  const orbitalPeriodTable = screen.getByText('Orbital Period');
  const diameterTable = screen.getByText('Diameter');
  const climateTable = screen.getByText('Climate');
  const gravityTable = screen.getByText('Gravity');
  const terrainTable = screen.getByText('Terrain');
  const surfaceWaterTable = screen.getByText('Surface Water');
  const populationTable = screen.getByText('Population');
  const filmsTable = screen.getByText('Films');
  const createdTable = screen.getByText('Created');
  const editedTable = screen.getByText('Edited');
  const urlTable = screen.getByText('URL');

  expect(nameTable && rotationPeriodTable && orbitalPeriodTable && diameterTable
    && climateTable && gravityTable && terrainTable && surfaceWaterTable 
    && populationTable && filmsTable && createdTable && editedTable 
    && urlTable).toBeInTheDocument();


  const tatooine = await screen.findByText('Tatooine');
  const bespin = await screen.findByText('Bespin');
  const coruscant = await screen.findByText('Coruscant');
  expect(tatooine && bespin && coruscant).toBeInTheDocument();

  userEvent.type(nameTable, 'oo');

  const naboo = await screen.findByText('Naboo');

  expect(tatooine).toBeInTheDocument();
  expect(naboo).toBeInTheDocument();

  userEvent.type(nameTable, '');
  expect(tatooine && bespin && coruscant).toBeInTheDocument();

  const hoth = screen.getByText('Hoth');
  expect(hoth).toBeInTheDocument();

  userEvent.type(value, '1000');
  userEvent.click(buttonFilter);

  expect(hoth).not.toBeInTheDocument();

  const filterSelected = screen.getAllByTestId('filter');
  expect(filterSelected.length).toBe(1);
  expect(tatooine).toBeInTheDocument();

  userEvent.selectOptions(column, 'rotation_period');
  userEvent.selectOptions(comparison, 'igual a');
  userEvent.clear(value);
  userEvent.type(value, '24');
  userEvent.click(buttonFilter);

  const filterSelected2 = screen.getAllByTestId('filter');
  expect(filterSelected2.length).toBe(2);
  expect(tatooine).not.toBeInTheDocument();

  const alderaan = screen.getByText('Alderaan');
  expect(alderaan).toBeInTheDocument();

  userEvent.selectOptions(column, 'diameter');
  userEvent.selectOptions(comparison, 'menor que');
  userEvent.clear(value);
  userEvent.type(value, '12500');
  userEvent.click(buttonFilter);

  expect(alderaan).not.toBeInTheDocument();
  const filterSelected3 = screen.getAllByTestId('filter');
  expect(filterSelected3.length).toBe(3);

  userEvent.click(buttonRemoveAllFilters);

  await waitFor(() => {
    const yavin = screen.getByText('Yavin IV');
    expect(yavin).toBeInTheDocument();
  });

  expect(screen.queryAllByTestId('filter')).toHaveLength(0);
  })

  it('Verifica se o botão para remover filtro funciona como deveria', async () => {
    global.fetch = jest.fn(async () => ({
      json: async () => mockApi,
    }));

    render(
    <AppProvider>
      <App />
    </AppProvider>
    );

    const column = screen.getByTestId('column-filter');
    const comparison = screen.getByTestId('comparison-filter');
    const value = screen.getByTestId('value-filter');
    const buttonFilter = screen.getByTestId('button-filter');
    expect(column && comparison && value && buttonFilter).toBeInTheDocument();

    const yavin = await screen.findByText('Yavin IV');
    expect(yavin).toBeInTheDocument();

    userEvent.clear(value);
    userEvent.type(value, '1000');
    userEvent.click(buttonFilter);

    expect(yavin).not.toBeInTheDocument();

    const filterOne = screen.getByText('population maior que 1000');
    expect(filterOne).toBeInTheDocument();

    const bespin = await screen.findByText('Bespin');
    expect(bespin).toBeInTheDocument();

    userEvent.selectOptions(column, 'rotation_period');
    userEvent.selectOptions(comparison, 'igual a');
    userEvent.clear(value);
    userEvent.type(value, '24');
    userEvent.click(buttonFilter);

    expect(bespin).not.toBeInTheDocument();
    expect(filterOne).toBeInTheDocument();
    const filterTwo = screen.getByText('rotation_period igual a 24');
    expect(filterTwo).toBeInTheDocument();

    const deleteThisFilter = screen.getAllByRole('button', {name: 'X'})
    expect(deleteThisFilter.length).toBe(2);

    userEvent.click(deleteThisFilter[1]);

    const bespin2 = await screen.findByText('Bespin');
    expect(bespin2).toBeInTheDocument();

  });
});

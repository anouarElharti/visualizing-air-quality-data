import React, { useState } from 'react';
import { FilterOptions } from '../types';

interface FiltersProps {
  onFilterChange: (filters: FilterOptions) => void;
  parameters: string[];
  selectedParameter: string;
  onParameterChange: (parameter: string) => void;
}

const Filters: React.FC<FiltersProps> = ({ 
  onFilterChange, 
  parameters, 
  selectedParameter, 
  onParameterChange 
}) => {
  const [filters, setFilters] = useState<FilterOptions>({});

  const handleInputChange = (field: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const emptyFilters: FilterOptions = {};
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <div className="filters-container">
      <h3>Controls</h3>
      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="parameter">Parameter:</label>
          <select
            id="parameter"
            value={selectedParameter}
            onChange={(e) => onParameterChange(e.target.value)}
          >
            {parameters.map((parameter) => (
              <option key={parameter} value={parameter}>
                {parameter.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="startDate">Start Date:</label>
          <input
            type="date"
            id="startDate"
            value={filters.startDate || ''}
            onChange={(e) => handleInputChange('startDate', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="endDate">End Date:</label>
          <input
            type="date"
            id="endDate"
            value={filters.endDate || ''}
            onChange={(e) => handleInputChange('endDate', e.target.value)}
          />
        </div>

        <div className="filter-actions">
          <button onClick={resetFilters} className="reset-button">
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filters;

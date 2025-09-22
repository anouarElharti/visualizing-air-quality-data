import { useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';

export const useAirQualityData = () => {
  const { state, actions } = useAppContext();

  useEffect(() => {
    actions.fetchData();
  }, [state.selectedParameter, state.filters]);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    selectedParameter: state.selectedParameter,
    filters: state.filters,
    viewMode: state.viewMode,
    setSelectedParameter: actions.setSelectedParameter,
    setFilters: actions.setFilters,
    setViewMode: actions.setViewMode,
    refetch: actions.fetchData,
  };
};

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { AppState, AppContextType, AirQualityData, FilterOptions } from '../types';
import { airQualityApi } from '../services/api';

type AppAction =
  | { type: 'SET_DATA'; payload: AirQualityData[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_SELECTED_PARAMETER'; payload: string }
  | { type: 'SET_FILTERS'; payload: FilterOptions }
  | { type: 'SET_VIEW_MODE'; payload: 'table' | 'chart' };

const initialState: AppState = {
  data: [],
  loading: true,
  error: null,
  selectedParameter: 'co',
  filters: {},
  viewMode: 'table',
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_DATA':
      return { ...state, data: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_SELECTED_PARAMETER':
      return { ...state, selectedParameter: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    default:
      return state;
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setData = useCallback((data: AirQualityData[]) => {
    dispatch({ type: 'SET_DATA', payload: data });
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  const setSelectedParameter = useCallback((parameter: string) => {
    dispatch({ type: 'SET_SELECTED_PARAMETER', payload: parameter });
  }, []);

  const setFilters = useCallback((filters: FilterOptions) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);

  const setViewMode = useCallback((mode: 'table' | 'chart') => {
    dispatch({ type: 'SET_VIEW_MODE', payload: mode });
  }, []);

  const fetchData = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      let data: AirQualityData[];
      
      if (state.filters.startDate && state.filters.endDate) {
        data = await airQualityApi.getTimeSeriesData(
          state.selectedParameter,
          state.filters.startDate,
          state.filters.endDate
        );
      } else {
        data = await airQualityApi.getParameterData(state.selectedParameter);
      }
      
      dispatch({ type: 'SET_DATA', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch data. Please try again.' });
      console.error('Error fetching data:', err);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.selectedParameter, state.filters]);

  const contextValue: AppContextType = {
    state,
    actions: {
      setData,
      setLoading,
      setError,
      setSelectedParameter,
      setFilters,
      setViewMode,
      fetchData,
    },
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export interface AirQualityData {
  dateTime: string;
  value: number | null;
}

export interface FilterOptions {
  startDate?: string;
  endDate?: string;
  parameter?: string;
}

export interface AppState {
  data: AirQualityData[];
  loading: boolean;
  error: string | null;
  selectedParameter: string;
  filters: FilterOptions;
  viewMode: 'table' | 'chart';
}

export interface AppContextType {
  state: AppState;
  actions: {
    setData: (data: AirQualityData[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setSelectedParameter: (parameter: string) => void;
    setFilters: (filters: FilterOptions) => void;
    setViewMode: (mode: 'table' | 'chart') => void;
    fetchData: () => Promise<void>;
  };
}

const API_BASE_URL = 'http://localhost:3001';

interface FetchConfig {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}

const fetchWithConfig = async (url: string, config: FetchConfig = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
      ...config,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error('Backend server is not running. Please start the backend server on port 3001.');
    }
    throw error;
  }
};

export const airQualityApi = {
  checkConnection: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/air-quality/parameter?parameter=co`);
      return response.ok;
    } catch {
      return false;
    }
  },

  getTimeSeriesData: async (parameter: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams({ parameter });
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return fetchWithConfig(`/air-quality/timeseries?${params.toString()}`);
  },

  getParameterData: async (parameter: string) => {
    const params = new URLSearchParams({ parameter });
    return fetchWithConfig(`/air-quality/parameter?${params.toString()}`);
  },

  getDateRangeData: async (startDate: string, endDate: string) => {
    const params = new URLSearchParams({ startDate, endDate });
    return fetchWithConfig(`/air-quality/daterange?${params.toString()}`);
  },

  ingestData: async (filePath: string) => {
    return fetchWithConfig('/air-quality/ingest', {
      method: 'POST',
      body: JSON.stringify({ filePath }),
    });
  },
};

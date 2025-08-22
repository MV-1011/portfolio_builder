import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Portfolio, ResumeParseResult } from '../../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface PortfolioState {
  portfolios: Portfolio[];
  currentPortfolio: Portfolio | null;
  resumeData: ResumeParseResult | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PortfolioState = {
  portfolios: [],
  currentPortfolio: null,
  resumeData: null,
  isLoading: false,
  error: null,
};

export const uploadResume = createAsyncThunk(
  'portfolio/uploadResume',
  async (file: File, { getState }) => {
    const state = getState() as { auth: { token: string } };
    const formData = new FormData();
    formData.append('resume', file);
    
    const response = await axios.post(`${API_URL}/resume/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${state.auth.token}`,
      },
    });
    return response.data.data;
  }
);

export const createPortfolio = createAsyncThunk(
  'portfolio/createPortfolio',
  async (portfolioData: Partial<Portfolio>, { getState }) => {
    const state = getState() as { auth: { token: string } };
    const response = await axios.post(`${API_URL}/portfolios`, portfolioData, {
      headers: { Authorization: `Bearer ${state.auth.token}` },
    });
    return response.data;
  }
);

export const fetchPortfolios = createAsyncThunk(
  'portfolio/fetchPortfolios',
  async (_, { getState }) => {
    const state = getState() as { auth: { token: string } };
    const response = await axios.get(`${API_URL}/portfolios`, {
      headers: { Authorization: `Bearer ${state.auth.token}` },
    });
    return response.data;
  }
);

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setCurrentPortfolio: (state, action) => {
      state.currentPortfolio = action.payload;
    },
    clearResumeData: (state) => {
      state.resumeData = null;
    },
    updatePortfolio: (state, action) => {
      if (state.currentPortfolio) {
        state.currentPortfolio = { ...state.currentPortfolio, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadResume.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(uploadResume.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resumeData = action.payload;
      })
      .addCase(uploadResume.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to upload resume';
      })
      .addCase(createPortfolio.fulfilled, (state, action) => {
        state.portfolios.push(action.payload);
        state.currentPortfolio = action.payload;
      })
      .addCase(fetchPortfolios.fulfilled, (state, action) => {
        state.portfolios = action.payload;
      });
  },
});

export const { setCurrentPortfolio, clearResumeData, updatePortfolio } = portfolioSlice.actions;
export default portfolioSlice.reducer;
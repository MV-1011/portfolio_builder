import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Template } from '../../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface TemplateState {
  templates: Template[];
  selectedTemplate: Template | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: TemplateState = {
  templates: [],
  selectedTemplate: null,
  isLoading: false,
  error: null,
};

export const fetchTemplates = createAsyncThunk('template/fetchTemplates', async () => {
  const response = await axios.get(`${API_URL}/templates`);
  return response.data;
});

export const fetchTemplate = createAsyncThunk('template/fetchTemplate', async (id: string) => {
  const response = await axios.get(`${API_URL}/templates/${id}`);
  return response.data;
});

const templateSlice = createSlice({
  name: 'template',
  initialState,
  reducers: {
    selectTemplate: (state, action) => {
      state.selectedTemplate = action.payload;
    },
    clearSelectedTemplate: (state) => {
      state.selectedTemplate = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTemplates.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTemplates.fulfilled, (state, action) => {
        state.isLoading = false;
        state.templates = action.payload;
      })
      .addCase(fetchTemplates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch templates';
      })
      .addCase(fetchTemplate.fulfilled, (state, action) => {
        state.selectedTemplate = action.payload;
      });
  },
});

export const { selectTemplate, clearSelectedTemplate } = templateSlice.actions;
export default templateSlice.reducer;
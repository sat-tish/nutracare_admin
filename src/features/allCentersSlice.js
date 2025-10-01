import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const POST_API_URL = "https://reqres.in/api/users";
const GET_API_URL = "https://jsonplaceholder.typicode.com/users"; // sample users

// Submit form
export const submitForm = createAsyncThunk(
  "allCenters/submitForm",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(POST_API_URL, formData);
      return response.data, alert("form submitted successfully");
    } catch (err) {
      return (
        rejectWithValue(err.response?.data || err.message),
        alert("error in submitting form")
      );
    }
  }
);

// Get users
export const fetchAllCenters = createAsyncThunk(
  "allCenters/fetchAllCenters",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(GET_API_URL);
      return response.data; // assuming response has 'data.data'
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// export const fetchAllCenters = createAsyncThunk(
//   "allCenters/fetchAllCenters",
//   async () => {
//     const res = await axios.get("");
//     return await res.data;
//   }
// );

export const allCentersSlice = createSlice({
  name: "allCenters",
  initialState: {
    loading: false,
    success: false,
    error: null,
    allCenters: [],
  },
  reducers: {
    resetFormState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },

  // name: "allCenters",
  // initialState: {
  //   allCenters: [],
  //   loading: false,
  //   error: null,
  // },
  extraReducers: (builder) => {
    builder
      // POST
      .addCase(submitForm.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(submitForm.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(submitForm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Submit failed";
      })

      // GET
      .addCase(fetchAllCenters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCenters.fulfilled, (state, action) => {
        state.loading = false;
        state.allCenters = action.payload;
      })
      .addCase(fetchAllCenters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      });

    // .addCase(fetchAllCenters.pending, (state) => {
    //   state.loading = true;
    // })
    // .addCase(fetchAllCenters.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.allCenters = action.payload;
    // })
    // .addCase(fetchAllCenters.rejected, (state, action) => {
    //   state.loading = false;
    //   state.error = action.error.message;
    // });
  },
});

export const { resetFormState } = allCentersSlice.actions;
export default allCentersSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import allCenterReducer from "../features/allCentersSlice";
import authReducer from "../features/auth/authSlice";
import allProfessionalsReducer from "../features/allProfessionalsSlice";
import allBlogsReducer from "../features/allBlogsSlice";
import allSuccessStoriesReducer from "../features/allSuccessStoriesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    allCenters: allCenterReducer,
    allProfessionals: allProfessionalsReducer,
    allBlogs: allBlogsReducer,
    allSuccessStories: allSuccessStoriesReducer,
  },
});

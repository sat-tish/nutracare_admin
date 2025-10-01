import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllSuccessStories } from '../features/allSuccessStoriesSlice'; // Adjust path
import CountBox from './CountBox';

const CountBoxSuccessStories = () => {
  const dispatch = useDispatch();
  
    const { allSuccessStories } = useSelector((state) => state.allSuccessStories);
  
    useEffect(() => {
      // Only fetch if not already fetched
      if (allSuccessStories.length === 0) {
        dispatch(fetchAllSuccessStories());
      }
    }, [dispatch, allSuccessStories]);

  return (
    <CountBox name="Total Success Stories" count={allSuccessStories.length} />
  )
}

export default CountBoxSuccessStories

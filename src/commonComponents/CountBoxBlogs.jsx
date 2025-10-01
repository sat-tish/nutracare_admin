import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllBlogs } from '../features/allBlogsSlice'; // Adjust path
import CountBox from './CountBox';

const CountBoxBlogs = () => {
  const dispatch = useDispatch();
  
    const { allBlogs } = useSelector((state) => state.allBlogs);
  
    useEffect(() => {
      // Only fetch if not already fetched
      if (allBlogs.length === 0) {
        dispatch(fetchAllBlogs());
      }
    }, [dispatch, allBlogs]);

  return (
     <CountBox name="Total Blogs" count={allBlogs.length} />
  )
}

export default CountBoxBlogs

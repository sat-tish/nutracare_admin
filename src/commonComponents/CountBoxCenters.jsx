import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllCenters } from '../features/allCentersSlice'; // Adjust path
import CountBox from './CountBox';

const CountBoxCenters = () => {
  const dispatch = useDispatch();

  const { allCenters } = useSelector((state) => state.allCenters);

  useEffect(() => {
    // Only fetch if not already fetched
    if (allCenters.length === 0) {
      dispatch(fetchAllCenters());
    }
  }, [dispatch, allCenters]);

  return (
    
     <CountBox name="Total Centers" count={allCenters.length} />
    
  );
};

export default CountBoxCenters;

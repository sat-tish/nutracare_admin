import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllProfessionals } from '../features/allProfessionalsSlice'; // Adjust path
import CountBox from './CountBox';

const CountBoxProfessionals = () => {
  const dispatch = useDispatch();
  
    const { allProfessionals } = useSelector((state) => state.allProfessionals);
  
    useEffect(() => {
      // Only fetch if not already fetched
      if (allProfessionals.length === 0) {
        dispatch(fetchAllProfessionals());
      }
    }, [dispatch, allProfessionals]);

  return (
     <CountBox name="Total Professionals" count={allProfessionals.length} />
  )
}

export default CountBoxProfessionals

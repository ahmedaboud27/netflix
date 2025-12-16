import React from 'react';
import { useParams } from 'react-router-dom';

const Trailer = ({ movies }) => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === Number(id));

  if (!movie) {
    return <h1 className='tname'>Movie not found</h1>;
  }

  return (
    <div className='trailerc'>
      <h1 className='tname'>{movie.name}</h1>
      <img className='timg' src={movie.image} alt={movie.name} />
      <p className='tdesc'>{movie.desc}</p>
      
    </div>
  );
};

export default Trailer;

import { useEffect, useState } from 'react';
import Places from './Places.jsx';
import ErrorPage from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js';
import { getPlaces } from '../http.js';


export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState('');

  async function fetchPlaces() {
    setIsFetching(true);
    try {
      const places = await getPlaces();
      navigator.geolocation.getCurrentPosition((position) => {
        const sortedPlaces = sortPlacesByDistance(places, position.coords.latitude, position.coords.longitude);
        setAvailablePlaces(sortedPlaces);
        setIsFetching(false)
      })
    } catch (error) {
      setError(error.message)
    }
  }
  useEffect(() => {
    fetchPlaces();
  }, []);

  if (error) {
    return <ErrorPage title={'An error occured'} message={error} />
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
      loadingText={'Fetching Places...'}
    />
  );
}

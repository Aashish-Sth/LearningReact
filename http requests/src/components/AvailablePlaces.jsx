import { useEffect, useState } from "react";
import { fetchPlaces } from "../http.js";
import { sortPlacesByDistance } from "../loc.js";
import Error from "./Error.jsx";
import Places from "./Places.jsx";

export default function AvailablePlaces({ onSelectPlace }) {
  const [error, setError] = useState();
  const [isFetching, setIsFetching] = useState(false);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    async function fethPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchPlaces();
        navigator.geolocation.getCurrentPosition((position) => {
          const sortedLocations = sortPlacesByDistance(
            places,
            position.coords.latitude,
            position.coords.longitude,
          );
          setPlaces(sortedLocations);
          setIsFetching(false);
        });
      } catch (error) {
        setError({
          message:
            error.message || "Couldn't fetch required data try again later",
        });
        setIsFetching(false);
      }
    }

    fethPlaces();
  }, []);
  if (error) {
    return (
      <Error title="Opps an error occured" message={error.message}></Error>
    );
  }
  return (
    <Places
      title="Available Places"
      places={places}
      isLoading={isFetching}
      loadingText={"Fetching data to intialise app."}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}

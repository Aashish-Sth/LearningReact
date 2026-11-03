import { useEffect, useState } from "react";
import Places from "./Places.jsx";

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    async function fethPlaces() {
      setIsFetching(true);
      const response = await fetch("http://localhost:3000/places");
      const resData = await response.json();
      setPlaces(resData.places);
      setIsFetching(false);
    }

    fethPlaces();
  }, []);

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

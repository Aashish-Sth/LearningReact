import { useEffect, useState } from "react";
import Error from "./Error.jsx";
import Places from "./Places.jsx";

export default function AvailablePlaces({ onSelectPlace }) {
  const [error, setError] = useState();
  const [isFetching, setIsFetching] = useState(false);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    async function fethPlaces() {
      setIsFetching(true);
      const response = await fetch("http://localhost:3000/places");
      const resData = await response.json();
      try {
        if (!response.ok) {
          throw new Error("An error occured");
        }
        setPlaces(resData.places);
      } catch (error) {
        setError({
          message:
            error.message || "Couldn't fetch required data try again later",
        });
      }

      setIsFetching(false);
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

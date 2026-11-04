import { useCallback, useEffect, useRef, useState } from "react";

import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import Error from "./components/Error.jsx";
import Modal from "./components/Modal.jsx";
import Places from "./components/Places.jsx";
import { fetchUserPlaces, updatePlaces } from "./http.js";

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);

  const [modalIsOpen, setModalIsOpen] = useState(false);

  const [showError, setShowError] = useState();

  const [error, setError] = useState();

  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    async function fetchUsersPlaces() {
      try {
        setIsFetching(true);
        const data = await fetchUserPlaces();
        setUserPlaces(data);
      } catch (error) {
        setError({ message: error.message || "Failed to fetch your places" });
      }
      setIsFetching(false);
    }
    fetchUsersPlaces();
  }, []);
  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });
    try {
      await updatePlaces([selectedPlace, ...userPlaces]);
    } catch (error) {
      setUserPlaces(userPlaces);
      setShowError({
        message: error.message || "Failed to update user list",
      });
    }
  }

  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      setUserPlaces((prevPickedPlaces) =>
        prevPickedPlaces.filter(
          (place) => place.id !== selectedPlace.current.id,
        ),
      );
      try {
        await updatePlaces(
          userPlaces.filter((place) => place.id !== selectedPlace.current.id),
        );
      } catch (error) {
        setUserPlaces(userPlaces);
        setShowError({ message: error.message || "Failed to delete place" });
      }

      setModalIsOpen(false);
    },
    [userPlaces],
  );

  function closeErrorModel() {
    setShowError(null);
  }

  return (
    <>
      <Modal open={showError} onClose={closeErrorModel}>
        {showError && (
          <Error
            onConfirm={closeErrorModel}
            title={"An error occured"}
            message={showError.message}
          ></Error>
        )}
      </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {error && (
          <Error message={error.message} title={"An error occured"}></Error>
        )}
        {!error && (
          <Places
            title="I'd like to visit ..."
            isLoading={isFetching}
            loadingText={"Fetching ypur places for youu"}
            fallbackText="Select the places you would like to visit below."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;

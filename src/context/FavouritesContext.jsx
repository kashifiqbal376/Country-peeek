import { createContext, useContext, useEffect, useReducer } from "react";

const FavouritesContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      const exists = state.find(
        (c) => c.cca3 === action.payload.cca3
      );

      if (exists) {
        return state.filter(
          (c) => c.cca3 !== action.payload.cca3
        );
      } else {
        return [...state, action.payload];
      }

    default:
      return state;
  }
}

export function FavouritesProvider({ children }) {
  const [favourites, dispatch] = useReducer(
    reducer,
    [],
    () => {
      const saved = localStorage.getItem("favourites");
      return saved ? JSON.parse(saved) : [];
    }
  );

  useEffect(() => {
    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );
  }, [favourites]);

  return (
    <FavouritesContext.Provider
      value={{ favourites, dispatch }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouritesContext);
}
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";

const BookmarksListContext = createContext();
const initialState = {
  BookmarksList: [],
  isLoading: false,
  currentBookmarks: {},
  error: null,
};

function bookmarkReducer(state, action) {
  switch (action.type) {
    case "loading":
      return {
        ...state,
        isLoading: true,
      };
    case "bookmarks/loaded":
      return {
        ...state,
        isLoading: false,
        BookmarksList: action.payload,
      };
    case "bookmark/loaded":
      return {
        ...state,
        isLoading: false,
        currentBookmarks: action.payload,
      };
    case "bookmark/created":
      return {
        ...state,
        isLoading: false,
        currentBookmarks: action.payload,
        BookmarksList:[...state.BookmarksList,action.payload]
      };
    case "bookmark/deleted":
      return {
        ...state,
        isLoading: false,
        BookmarksList: state.BookmarksList.filter((item) => item.id !== action.payload
      ),
      // currentBookmarks:null
      }
    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      throw new Error("unknown action");
  }
}

function BookmarksListProvider({ children }) {
  
  const [{ BookmarksList, isLoading, currentBookmarks }, dispatch] = useReducer(
    bookmarkReducer,
    initialState
  );

  useEffect(() => {
    async function getBookmarksList() {
      dispatch({ type: "loading" });
      try {
        const { data } = await axios.get(`http://localhost:5000/bookmarks/`);
        dispatch({ type: "bookmarks/loaded", payload: data });
      } catch (error) {
        toast.error(error.massage);
        dispatch({
          type: "rejected",
          payload: "an error occurred in loading bookmarks",
        });
      }
    }
    getBookmarksList();
  }, []);

  async function getBookmarks(id) {
    if (Number(id) === currentBookmarks.id) return;
    dispatch({ type: "loading" });
    try {
      const { data } = await axios.get(`http://localhost:5000/bookmarks/${id}`);
      dispatch({ type: "bookmark/loaded", payload: data });
    } catch (error) {
      toast.error(error.massage);
      dispatch({
        type: "rejected",
        payload: "an error occurred in fetching single bookmark",
      });
    }
  }

  async function createBookmark(newBookmark) {
    dispatch({ type: "loading" });
    try {
      const { data } = await axios.post(
        `http://localhost:5000/bookmarks/`,
        newBookmark
      );
      dispatch({ type: "bookmark/created",payload:data });
    } catch (error) {
      toast.error(error.massage);
      dispatch({
        type: "rejected",
        payload: "an error occurred in creating bookmark",
      });
    }
  }

  async function deleteBookmark(id) {
    dispatch({ type: "loading" });
    try {
      await axios.delete(`http://localhost:5000/bookmarks/${id}`);
      dispatch({type:"bookmark/deleted",payload:id})
    } catch (error) {
      toast.error(error.massage);
      dispatch({
        type: "rejected",
        payload: "an error occurred in deleting bookmark",
      })
    }
    }
  

  return (
    <BookmarksListContext.Provider
      value={{
        BookmarksList,
        isLoading,
        currentBookmarks,
        getBookmarks,
        createBookmark,
        deleteBookmark,
      }}
    >
      {children}
    </BookmarksListContext.Provider>
  );

}
export default BookmarksListProvider;

export function useBookmarks() {
  return useContext(BookmarksListContext);
}

import {useNavigate, useParams } from "react-router-dom";
import { useBookmarks } from "../Context/BookmarksListProvider";
import { useEffect } from "react";
import Loader from "../Loader/Loader";
import ReactCountryFlag from "react-country-flag";


function SingleBookmark() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { isLoading, currentBookmarks, getBookmarks } = useBookmarks();

  useEffect(() => {
    getBookmarks(id);
  }, []);

  if (isLoading || !currentBookmarks) return <Loader />;
    
  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn btn--back">
        &larr; Back
      </button>
      <h2>{currentBookmarks.cityName}</h2>
      <div className="bookmarkItem">
        <ReactCountryFlag svg countryCode={currentBookmarks.countryCode} />
        &nbsp; <strong>{currentBookmarks.cityName}</strong>&nbsp;
        <span>{currentBookmarks.country}</span>
      </div>
    </div>
  );
}

export default SingleBookmark
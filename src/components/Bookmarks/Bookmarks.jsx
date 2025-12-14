
import { useBookmarks } from '../Context/BookmarksListProvider';
import ReactCountryFlag from 'react-country-flag';
import { Link } from 'react-router-dom';
import Loader from '../Loader/Loader';
import {HiTrash} from "react-icons/hi";


function Bookmarks() {
    const {
      BookmarksList,
      isLoadingBookmarks,
      currentBookmarks,
      deleteBookmark
    } = useBookmarks();
  
  const handleDelete = async (e,id) => {
    e.preventDefault();
    await deleteBookmark(id);
    

  }
  
  if (isLoadingBookmarks) <Loader />;
  if (!BookmarksList.length) return <strong>there is no bookmarked location.</strong>
    return (
      <div>
        <h2>BookmarksList</h2>
        <div className="bookmarkList">
          {BookmarksList.map((item) => {
            return (
              <Link
                to={`/bookmarks/${item.id}?lat=${item.latitude}&lng=${item.longitude}`}
                key={item.id}
              >
                <div
                  className={`bookmarkItem ${
                    item.id === currentBookmarks.id ? "current-bookmark" : ""
                  }`}
                >
                  <div>
                    <ReactCountryFlag svg countryCode={item.countryCode} />
                    &nbsp; <strong>{item.cityName}</strong>&nbsp;
                    <span>{item.country}</span>
                  </div>
                  <button onClick={(e) => handleDelete(e, item.id)}>
                    <HiTrash className="trash" />
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
}

export default Bookmarks
import Map from '../Map/Map';
import { Outlet } from 'react-router-dom';
import { useBookmarks } from "../Context/BookmarksListProvider";

function BookmarksLayout() {
  const { BookmarksList } = useBookmarks();
  return (
    <div className="appLayout">
      <div className="sidebar">
        <Outlet />
      </div>
      <Map markerLocations={BookmarksList} />
    </div>
  );
}

export default BookmarksLayout;
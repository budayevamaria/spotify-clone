import { useEffect, useState } from "react";
import { ACCESS_TOKEN } from "../utils/consts";
import AlbumItem from "./AlbumItem";

export default function AlbumList() {
  const [album, setAlbum] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchAlbums() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://api.spotify.com/v1/albums/4aawyAB9vmqN3uQ7FjRGTy?market=KZ`,
          {
            method: "GET",
            headers: { Authorization: `Bearer ${ACCESS_TOKEN}` },
          }
        );
        const data = await response.json();
        setAlbum(data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAlbums();
  }, []);

  return (
    <div className="wrapper">
      <h1 className="wrapper-title">Популярные альбомы</h1>
      <div className="album-wrapper">
        {isLoading ? (
          <div className="loader-container">
            <span className="loader"></span>
          </div>
        ) : (
          <div className="album-grid">
            {album && (
              <AlbumItem
                title={album.name}
                author={album.artists[0].name}
                imageUrl={album.images[0].url}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

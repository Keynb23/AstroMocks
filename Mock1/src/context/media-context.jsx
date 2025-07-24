import { createContext, useContext, useState } from "react";
import WomanHelpsMan from '../assets/Office/WomanHelpsMan.jpeg';
import spaceSatellite from '../assets/Space/space-satellite.jpg';
import Earth from '../assets/Space/Earth.jpg';

const MediaContext = createContext();

export function useMedia() {
  return useContext(MediaContext);
}

export function MediaProvider({ children }) {
  const [mediaAssets, setMediaAssets] = useState({
    images: {
      WomanHelpsMan,
      spaceSatellite,
      Earth,
    },
    videos: {},
  });

  const addImage = (key, src) => {
    setMediaAssets((prev) => ({
      ...prev,
      images: { ...prev.images, [key]: src },
    }));
  };

  const addVideo = (key, src) => {
    setMediaAssets((prev) => ({
      ...prev,
      videos: { ...prev.videos, [key]: src },
    }));
  };

  const value = {
    mediaAssets,
    addImage,
    addVideo,
  };

  return (
    <MediaContext.Provider value={value}>
      {children}
    </MediaContext.Provider>
  );
}
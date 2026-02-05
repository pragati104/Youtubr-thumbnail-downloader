import React, { useState } from "react";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import getYouTubeID from "get-youtube-id";
import { toast, ToastContainer } from "react-toastify";
import { urlModel } from "./Config.jsx";

const App = () => {
  const [url, setUrl] = useState("");
  const [thumbnails, setThumbnails] = useState([]);

  const fetchThumbnail = (e) => {
    e.preventDefault();
    const videoId = getYouTubeID(url);
    if (videoId) {
      const model = urlModel.map((item) => {
        return {
          ...item,
          url: `${item.url}/${videoId}/${item.filename}`,
        };
      });
      setThumbnails(model);
    } else {
      toast.error("invalid video url!!!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Youtube thumbnail downloader</h1>
        <form className="space-x-8 mt-8" onSubmit={fetchThumbnail}>
          <input
            type="url"
            className="bg-white p-3 rounded-lg w-[450px] "
            required
            placeholder="Enter Youtube video url"
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="p-3 rounded-lg bg-indigo-600 text-white font-medium">
            <i className="ri-search-line mr-2"></i>
            Search
          </button>
        </form>
      </div>
      <div className="mt-12 grid grid-cols-3 gap-12 w-10/12 mx-auto ">
        {thumbnails.map((item, index) => (
          <div className="bg-white rounded-lg" key={index}>
            <img
              src={item.url}
              alt="thumbnail-image"
              className="w-full h-[250px] object-cover rounded-t-xl"
            />
            <div className="p-3 bg-white rounded-b-xl">
              <h1 className="text-xl font-medium">
                {item.width}x{item.height}
              </h1>
              <a href={item.url} target="_blank">
                <button className=" mt-2 py-2 px-4 rounded-lg bg-green-500 text-white font-medium">
                  <i className="ri-download-line mr-2"></i>
                  Download
                </button>
              </a>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;

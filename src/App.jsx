import { useEffect, useState } from "react";
import "./App.css";
import Greeting from "./components/greeting";
import Imagesdesplayer from "./components/imagesdesplayer";
import Headergamescard from "./components/header";
import _ from "lodash";
import CountDisplayer from "./components/countDisplayer";
import WinDiplayer from "./components/windisplayes";
function App() {
  ///https://api.waifu.pics/many/sfw/happy
  /* this is a get request example
 
useEffect(() => {
    fetch("https://api.waifu.pics/many/sfw/happy")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
      });
  }, []);*/
  // this is a post request example
  ///** */ const [count, setCount] = useState(0);

  const [data, setData] = useState([]);
  const [deficulty, setDeficulty] = useState(null);
  const [clickedImages, setClickedImages] = useState([]);
  const [imgsdisplayed, setImgsdisplayed] = useState([]);
  const [count, setCount] = useState(0);
  const [maxScore, setmaxScore] = useState(0);
  const [winer, setwiner] = useState(false);
  //const [maxScoreformid, setmaxScoreformid] = useState(0);
  // const [maxScoreformax, setmaxScoreformax] = useState(0);
  // const []
  useEffect(() => {
    fetch("https://api.waifu.pics/many/sfw/waifu", {
      method: "POST", // هذا الأهم
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        exclude: [], // أو روابط تريد استبعادها
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setData(data.files);
        console.log("fetched data:", data);
      })
      .catch((err) => console.error(err));
  }, []);

  function handleImageClick(src) {
    if (clickedImages.includes(src)) {
      alert("You clicked this image before! Game Over.");
      setClickedImages([]);
      setDeficulty(null);
      setCount(0);
      setmaxScore((prev) => (count > prev ? count : prev));
      return;
    }
    setClickedImages((prev) => [...prev, src]);
    setCount((prev) => prev + 1);
  }
  useEffect(() => {
    if (data.length > 0) {
      console.log("data loaded:", data);
    }
  }, [data]);
  useEffect(() => {
    if (!data || data.length === 0) return;
    if (deficulty === "easy") {
      setImgsdisplayed(data.slice(0, 4));
    } else if (deficulty === "medium") {
      setImgsdisplayed(data.slice(0, 6));
    } else if (deficulty === "hard") {
      setImgsdisplayed(data.slice(0, 10));
    }
    if (deficulty === null) {
      setClickedImages([]);
    }
    console.log("testing data", data);
  }, [deficulty, data]);
  useEffect(() => {
    if (deficulty === "easy" && count > 3) setwiner(true);
    if (deficulty === "medium" && count > 5) setwiner(true);
    if (deficulty === "hard" && count > 9) setwiner(true);
  }, [count, deficulty]);

  if (winer) {
    return (
      <WinDiplayer
        score={count}
        setDeficulty={setDeficulty}
        setScore={setCount}
        setw={setwiner}
      />
    );
  }
  if (deficulty)
    return (
      <>
        <CountDisplayer count={count} maxcount={maxScore} />
        <Headergamescard setm={setmaxScore} setDeficulty={setDeficulty} />
        {data.length ? (
          <Imagesdesplayer
            imgary={imgsdisplayed}
            deficulty={deficulty}
            handleImageClick={handleImageClick}
            set={setImgsdisplayed}
            clickedImages={clickedImages}
          />
        ) : (
          <h2>Loading...</h2>
        )}
      </>
    );
  else {
    return (
      <>
        <Headergamescard setDeficulty={setDeficulty} />
        <Greeting setDeficulty={setDeficulty} />;
      </>
    );
  }
}

export default App;

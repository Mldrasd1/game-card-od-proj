import _ from "lodash";
import { useState } from "react";
//import { useState } from "react";
export default function Imagesdesplayer({
  imgary = [],
  deficulty,
  handleImageClick,
  set,
  clickedImages,
}) {
  const [flipped, setFlipped] = useState(false);
  let conditionrendering = false;
  if (deficulty === "medium") conditionrendering = true;
  console.log("imgary in desplayer:", imgary);
  return (
    <div className="imgw" id={conditionrendering ? "conddisplay" : ""}>
      {imgary.map((imgsrc, indx) => {
        return (
          <img
            id={flipped ? "flippedimg" : ""}
            key={indx}
            src={imgsrc}
            onClick={(imgsrc) => {
              handleImageClick(imgsrc.target.src);
              //testing if the imges that are diplayed contain at least 1 img that was not clicked before
              let imgaryy = _.shuffle(imgary);
              while (imgaryy.every((img) => clickedImages.includes(img))) {
                imgaryy = _.shuffle(imgary);
              }
              set(imgaryy);
              setFlipped(true);
              setTimeout(() => setFlipped(false), 300);
            }}
          />
        );
      })}
    </div>
  );
}

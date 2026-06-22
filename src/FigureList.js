import { useState } from "react";
import BasicFigure from "./BasicFigure";

function FigureList() {
  const [figures, setFigures] = useState([
    {
      image: "https://picsum.photos/200?1",
      caption: "Nature"
    },
    {
      image: "https://picsum.photos/200?2",
      caption: "Mountain"
    }
  ]);

  const addFigure = () => {
    const newFigure = {
      image: `https://picsum.photos/200?random=${Date.now()}`,
      caption: "New Image"
    };

    setFigures([...figures, newFigure]);
  };

  const removeFigure = () => {
    setFigures(figures.slice(0, -1));
  };

  return (
    <div>
      <h2>Figure Gallery</h2>

      <button onClick={addFigure}>Add Image</button>
      <button onClick={removeFigure}>Remove Image</button>

      <div className="figure-list">
        {figures.map((figure, index) => (
          <BasicFigure
            key={index}
            image={figure.image}
            caption={figure.caption}
          />
        ))}
      </div>
    </div>
  );
}

export default FigureList;
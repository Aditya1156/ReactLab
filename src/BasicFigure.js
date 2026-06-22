function BasicFigure({ image, caption }) {
  return (
    <div className="figure-card">
      <img src={image} alt={caption} className="figure-image" />
      <p>{caption}</p>
    </div>
  );
}

export default BasicFigure;
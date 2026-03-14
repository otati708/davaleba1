function Banner() {
  const handleClick = () => {
    window.open("https://lichess.org", "_blank");
  };

  return (
    <div className="banner">
      <h1> შახმატის სამყარო</h1>
      <p>საუკეთესო ონლაინ შახმატის პლატფორმა</p>
      <button onClick={handleClick} className="banner-btn">
         თამაში Lichess-ზე
      </button>
    </div>
  );
}

export default Banner;
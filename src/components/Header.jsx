function Header() {
  return (
    <>
      <div className="header">
        <img className="logo" src="./images/Logo (29).png" alt="" />
        <div className="ssilki">
          <a className="ssilka" href="">
            Feature
          </a>
          <a className="ssilka" href="">
            Downloand
          </a>
          <a className="ssilka" href="">
            Pricing
          </a>
        </div>
        <div className="userBtns">
          <button className="btnLogin">Login</button>
          <button className="btnSign">Sign Up</button>
        </div>
      </div>
      <nav className="nav">
        <div className="navDiv">
            <h1>Develop Your Life With <span className="oneStep">One Step...</span></h1>
            <p className="parag">Pushing the possibilities of the internet. Good for 
the last software. Make it A software night.</p>
            <label htmlFor=""><input className="inpSend" type="email" /> <button className="btnSend">Send</button></label>
            <img className="groupImg" src="./images/Group 4.png" alt="" />
        </div>
        <img src="./images/laptop image.png" alt="" />
      </nav>
      <img className="our" src="./images/Our claints.png" alt="" />
    </>
  );
}

export default Header;

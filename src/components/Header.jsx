import "./header.css";

const Header = () => {
  return (
    <header>
      <nav>
        <span className="span-logoAndTitle">
          <img src="images/logo.png" alt="Logo" />
          <h2>La pagina de Luis</h2>
        </span>
      </nav>
      <div className="hero">
        <h1>
          Una guia <span className="txt-span-color">espiritual</span> para tu
          vida
        </h1>
        <p>
          Lecturas, reflexiones y enseñanzas para fortalecer tu fe cada dia.
        </p>
        <a href="#" className="btn-primary">
          Comenzar a leer
        </a>
      </div>
    </header>
  );
};

export default Header;

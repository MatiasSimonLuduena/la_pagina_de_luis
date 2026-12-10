import "./reading.css";

const MainReading = () => {
  return (
    <section className="main-reading">
      <div className="main-reading-header">
        <span className="span-logoAndTitle">
          <img src="icons/sol-icon.png" alt="Icono pequeño de un sol" />
          <p>Lectura del dia</p>
        </span>
        <a href="#">Ver mas</a>
      </div>
      <div className="main-reading-content">
        <p>"Confia en el señor con todo tu corazon..."</p>
        <span>Proverbios 3:5</span>
      </div>
    </section>
  );
};

export default MainReading;

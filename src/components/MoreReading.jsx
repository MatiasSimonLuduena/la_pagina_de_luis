import "./reading.css";

const MoreReading = () => {
  return (
    <section className="more-reading">
      <h2>Lecturas</h2>
      <div className="more-reading-content">
        {dataReading.map((reading) => (
          <div className="card" key={reading.id}>
            <img src={reading.img} alt={reading.title} />
            <div className="card-content">
              <h3>{reading.title}</h3>
              <p>{reading.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const dataReading = [
  {
    id: 1,
    title: "Confia en Dios en todo momento",
    description:
      "Confía en Dios en todo momento y experimenta su paz y protección.",
    img: "images/biblia_card.jpg",
  },
  {
    id: 2,
    title: "La importancia de la oración",
    description:
      "La oración es una forma de comunicación con Dios y nos ayuda a mantener una relación cercana con Él.",
    img: "images/oracion_card.jpg",
  },
  {
    id: 3,
    title: "El poder de la fe",
    description:
      "La fe nos da la fuerza para superar los desafíos y confiar en el plan de Dios para nuestras vidas.",
    img: "images/fe_card.jpg",
  },
  {
    id: 4,
    title: "Vivir según los principios de Dios",
    description:
      "Vivir según los principios de Dios nos guía hacia una vida plena y significativa.",
    img: "images/reflexion_card.jpg",
  },
];

export default MoreReading;

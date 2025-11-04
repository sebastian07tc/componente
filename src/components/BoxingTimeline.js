import React from 'react';
import './BoxingTimeline.css';

const BoxingTimeline = () => {
  const timelineEvents = [
    {
      year: "688 A.C.",
      title: "Origen Olímpico",
      description: "El boxeo fue introducido en los antiguos Juegos Olímpicos. Onomasto de Esmirna se convirtió en el primer campeón olímpico de boxeo. Los luchadores usaban tiras de cuero suave llamadas 'himantes' alrededor de sus manos y muñecas.",
      imageUrl: "/images/ancient-boxing.jpg",
      imageAlt: "Representación de boxeadores en una antigua vasija griega"
    },
    {
      year: 1681,
      title: "Los Inicios en Inglaterra",
      description: "Primera pelea de boxeo documentada en Inglaterra entre el mayordomo del Duque de Albemarle y su carnicero. Este evento histórico marcó el inicio del boxeo como deporte organizado en la era moderna.",
      imageUrl: "/images/bare-knuckle.jpg",
      imageAlt: "Ilustración histórica de una pelea de boxeo del siglo XVII"
    },
    {
      year: 1743,
      title: "El Primer Campeón",
      description: "James Figg se convierte en el primer campeón reconocido de boxeo de Inglaterra. Estableció una famosa academia donde enseñaba 'el arte noble de la defensa personal', combinando boxeo, esgrima y uso del bastón.",
      imageUrl: "/images/james-figg.jpg",
      imageAlt: "Retrato de James Figg, primer campeón de boxeo"
    },
    {
      year: 1866,
      title: "Las Reglas de Queensberry",
      description: "El Marqués de Queensberry establece las reglas fundamentales del boxeo moderno. Se introduce el uso obligatorio de guantes, rounds de tres minutos, el ring cuadrado de 24 pies, y la cuenta de 10 segundos para las caídas. Estas reglas revolucionaron el deporte y siguen siendo la base del boxeo actual.",
      imageUrl: "/images/queensberry-rules.jpg",
      imageAlt: "Documento original de las Reglas de Queensberry"
    },
    {
      year: 1892,
      title: "La Primera Gran Pelea con Guantes",
      description: "James J. 'Gentleman Jim' Corbett derrota a John L. Sullivan en 21 asaltos en Nueva Orleans. Esta histórica pelea marcó el fin de la era del boxeo a puño limpio y el inicio de la era moderna con guantes. Corbett revolucionó el deporte con un estilo más técnico y científico.",
      imageUrl: "/images/corbett-sullivan.jpg",
      imageAlt: "Corbett y Sullivan en su histórico enfrentamiento"
    },
    {
      year: 1910,
      title: "El Primer Campeón Afroamericano",
      description: "Jack Johnson hace historia al convertirse en el primer campeón mundial de peso pesado afroamericano al derrotar a James J. Jeffries. La victoria tuvo un enorme impacto social y cultural durante la época de la segregación racial en Estados Unidos.",
      imageUrl: "/images/jack-johnson.jpg",
      imageAlt: "Jack Johnson, el primer campeón mundial de peso pesado afroamericano"
    },
    {
      year: 1921,
      title: "La Primera Transmisión Radial",
      description: "La pelea entre Jack Dempsey y Georges Carpentier hace historia como la primera transmitida por radio y la primera en generar más de un millón de dólares. Más de 300,000 personas escucharon la transmisión, iniciando la era de la radiodifusión deportiva.",
      imageUrl: "/images/dempsey-carpentier.jpg",
      imageAlt: "Jack Dempsey y Georges Carpentier antes de su histórica pelea"
    },
    {
      year: 1938,
      title: "La Pelea por la Democracia",
      description: "Joe Louis, el 'Bombardero Marrón', noquea a Max Schmeling en el primer asalto en una pelea con gran significado político. El combate simbolizó la lucha entre la democracia estadounidense y el nazismo alemán en vísperas de la Segunda Guerra Mundial.",
      imageUrl: "/images/louis-schmeling.jpg",
      imageAlt: "Joe Louis derrotando a Max Schmeling en su histórica revancha"
    },
    {
      year: 1964,
      title: "Nace una Leyenda",
      description: "El joven Cassius Clay, con solo 22 años, conmociona al mundo al derrotar a Sonny Liston por el título mundial de peso pesado. Poco después, Clay se convierte al Islam y adopta el nombre de Muhammad Ali, comenzando una era que trascendería el deporte.",
      imageUrl: "/images/young-ali.jpg",
      imageAlt: "El joven Cassius Clay celebrando su victoria sobre Sonny Liston"
    },
    {
      year: 1971,
      title: "La Pelea del Siglo",
      description: "El histórico enfrentamiento entre Muhammad Ali y Joe Frazier en el Madison Square Garden. Fue la primera derrota de Ali como profesional. Este combate entre dos campeones invictos de peso pesado estableció un récord de ganancias con 2.5 millones de dólares para cada boxeador.",
      imageUrl: "/images/ali-frazier.jpg",
      imageAlt: "Muhammad Ali y Joe Frazier en su primera y legendaria pelea"
    },
    {
      year: 1974,
      title: "Rumble in the Jungle",
      description: "La legendaria pelea en Zaire donde Muhammad Ali recupera el título mundial al noquear a George Foreman. Ali inmortalizó su táctica 'rope-a-dope', agotando a Foreman contra las cuerdas. Este combate, considerado una obra maestra estratégica, fue visto por mil millones de personas.",
      imageUrl: "/images/ali-foreman.jpg",
      imageAlt: "Muhammad Ali contra George Foreman en el histórico Rumble in the Jungle"
    },
    {
      year: 1980,
      title: "El Famoso 'No Más'",
      description: "En la histórica revancha entre Sugar Ray Leonard y Roberto Durán, ocurre uno de los momentos más sorprendentes del boxeo. En el octavo asalto, Durán se da vuelta diciendo 'No más', abandonando la pelea. Este suceso se convirtió en uno de los más controvertidos de la historia.",
      imageUrl: "/images/leonard-duran.jpg",
      imageAlt: "Sugar Ray Leonard y Roberto Durán en la famosa pelea del 'No Más'"
    },
    {
      year: 1987,
      title: "La Guerra de las Estrellas",
      description: "En una magistral demostración táctica, Sugar Ray Leonard sale del retiro para derrotar a Marvin Hagler en una controversial decisión dividida tras 12 intensos asaltos. La pelea es considerada una obra maestra del boxeo técnico.",
      imageUrl: "/images/leonard-hagler.jpg",
      imageAlt: "Sugar Ray Leonard enfrentando a Marvin Hagler"
    },
    {
      year: 1988,
      title: "El Reinado de Iron Mike",
      description: "Mike Tyson destroza a Michael Spinks en solo 91 segundos, unificando todos los títulos mundiales de peso pesado. Esta victoria consolidó a Tyson como 'El hombre más peligroso del planeta' y estableció un récord de ganancias: 13.5 millones de dólares.",
      imageUrl: "/images/tyson-spinks.jpg",
      imageAlt: "Mike Tyson en su demoledora victoria sobre Michael Spinks"
    },
    {
      year: 1996,
      title: "La Mordida del Siglo",
      description: "En uno de los momentos más polémicos del boxeo, Mike Tyson es descalificado por morder la oreja de Evander Holyfield en su segunda pelea. Este escandaloso incidente le costó su licencia de boxeo y una multa de 3 millones de dólares.",
      imageUrl: "/images/tyson-holyfield.jpg",
      imageAlt: "El controversial momento entre Tyson y Holyfield"
    },
    {
      year: 2015,
      title: "El Combate del Siglo XXI",
      description: "El esperado enfrentamiento entre Floyd Mayweather Jr. y Manny Pacquiao, conocido como 'La Pelea del Siglo'. Rompió todos los récords financieros del boxeo, generando más de 600 millones de dólares. Mayweather venció por decisión unánime tras cinco años de negociaciones.",
      imageUrl: "/images/mayweather-pacquiao.jpg",
      imageAlt: "Floyd Mayweather Jr. y Manny Pacquiao en su histórico enfrentamiento"
    },
    {
      year: 2017,
      title: "El Cruce de Deportes",
      description: "El espectacular evento entre Floyd Mayweather Jr. y la estrella de MMA Conor McGregor revolucionó el mundo del deporte. La pelea generó cerca de 700 millones de dólares y permitió a Mayweather retirarse invicto con un récord perfecto de 50-0.",
      imageUrl: "/images/mayweather-mcgregor.jpg",
      imageAlt: "Floyd Mayweather Jr. contra Conor McGregor en su histórica pelea"
    }
  ];

  return (
    <div className="boxing-timeline">
      <h1>Historia del Boxeo</h1>
      <div className="timeline-container">
        {timelineEvents.map((event, index) => (
          <div key={index} className="timeline-event">
            <div className="timeline-date">{event.year}</div>
            <div className="timeline-content">
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              {event.imageUrl && (
                <div className="timeline-image">
                  <img src={event.imageUrl} alt={event.imageAlt} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BoxingTimeline;
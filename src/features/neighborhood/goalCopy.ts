import { learningGoals } from "../../data/goals";
import type { LearningDirection } from "../../data/languageConfig";

const spanish: Record<string, [string,string]> = {
  conversation:["Conversación de todos los días","Habla con más confianza en situaciones cotidianas."],
  travel:["Viajes","Desenvuélvete en aeropuertos, hoteles y restaurantes, y aprende a pedir direcciones."],
  work:["Trabajo","Comunícate con claridad con compañeros, supervisores y clientes."],
  family:["Familia y amistades","Conéctate de forma natural con quienes hablan tu idioma de práctica."],
  social:["Citas y vida social","Gana confianza en conversaciones personales e informales."],
  school:["Estudios","Practica el idioma para clases, tareas y conversaciones académicas."],
  moving:["Mudarte al extranjero","Prepárate para la vida diaria en un lugar donde se habla tu idioma de práctica."],
  business:["Negocios","Practica conversaciones profesionales, reuniones y cómo hacer contactos."],
  fun:["Por diversión","Explora el idioma a tu ritmo y disfruta el proceso."],
};

export function goalCopy(direction: LearningDirection) {
  const en = direction.native === "en";
  return {
    heading: en ? `Why do you want to learn ${direction.learning === "es" ? "Spanish" : "English"}?`
      : `¿Por qué quieres aprender ${direction.learning === "en" ? "inglés" : "español"}?`,
    eyebrow:en?"YOUR JOURNEY":"TU CAMINO",
    body:en?"YACASI will use this to shape your missions, vocabulary, and real-world practice."
      :"YACASI usará tu respuesta para adaptar tus misiones, tu vocabulario y tus prácticas.",
    back:en?"Go back":"Atrás",
    next:en?"Continue":"Continuar",
    choices:learningGoals.map((goal) => {
      const translation=spanish[goal.id];
      return en || !translation ? goal : {...goal,title:translation[0],description:translation[1]};
    }),
  };
}

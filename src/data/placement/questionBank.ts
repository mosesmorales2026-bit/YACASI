import { PlacementQuestion } from "../../domain/placement";
export const placementQuestionBank:PlacementQuestion[]=[
{id:"place-001",category:"comprehension",prompt:{en:"A clerk says: Please bring two forms of identification. What do you need?",es:"Un empleado dice: Traiga dos formas de identificación. ¿Qué necesita?"},responseType:"multiple_choice",maxScore:20,choices:[{id:"a",label:{en:"Two IDs",es:"Dos identificaciones"},score:20},{id:"b",label:{en:"Two payments",es:"Dos pagos"},score:0}]},
{id:"place-002",category:"grammar",prompt:{en:"Choose the most natural sentence.",es:"Seleccione la oración más natural."},responseType:"multiple_choice",maxScore:20,choices:[{id:"a",label:{en:"I need renew my license.",es:"Necesito renovar mi licencia."},score:8},{id:"b",label:{en:"I need to renew my license.",es:"Necesito renovar mi licencia."},score:20}]},
{id:"place-003",category:"vocabulary",prompt:{en:"What does deadline mean?",es:"¿Qué significa deadline?"},responseType:"multiple_choice",maxScore:20,choices:[{id:"a",label:{en:"The final date to finish something",es:"La fecha final para terminar algo"},score:20},{id:"b",label:{en:"A payment receipt",es:"Un recibo de pago"},score:0}]},
{id:"place-004",category:"taskCompletion",prompt:{en:"Explain that your child will miss school because of a medical appointment.",es:"Explique que su hijo faltará a la escuela por una cita médica."},responseType:"free_text",maxScore:20},
{id:"place-005",category:"fluency",prompt:{en:"Describe a problem at work and ask for a solution.",es:"Describa un problema en el trabajo y pida una solución."},responseType:"spoken",maxScore:20}
];
export const PLACEMENT_TOTAL_STEPS=placementQuestionBank.length;

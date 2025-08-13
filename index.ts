// 1. Gestor de tareas con estados
// Crea una interfaz `Tarea` que tenga las propiedades: id, descripción, si está completada, y un estado que solo puede ser "pendiente", "en_progreso" o "finalizada".
// Implementa una función que reciba una lista de tareas y devuelva solo aquellas que estén en progreso o pendientes.
//---------------------------------------------------------
// Definimos un tipo unión para los estados posibles
// type EstadoTarea = "pendiente" | "en_proceso" | "finalizado";

// // Creamos la interfaz Tarea
// interface Tarea {
//   id: number;
//   descripcion: string;
//   estaCompletada: boolean;
//   estado: EstadoTarea;
// }

// // Función para filtrar tareas pendientes o en progreso
// function filtrarTareasActivas(tareas: Tarea[]): Tarea[] {
//   return tareas.filter(
//     (tarea) => tarea.estado === "pendiente" || tarea.estado === "en_proceso"
//   );
// }

// // Ejemplo de uso
// const tareas: Tarea[] = [
//   {
//     id: 1,
//     descripcion: "Hacer la compra",
//     estaCompletada: false,
//     estado: "pendiente",
//   },
//   {
//     id: 2,
//     descripcion: "Estudiar TypeScript",
//     estaCompletada: true,
//     estado: "en_proceso",
//   },
//   {
//     id: 3,
//     descripcion: "Terminar proyecto",
//     estaCompletada: true,
//     estado: "finalizado",
//   },
//   {
//     id: 4,
//     descripcion: "Llamar cliente",
//     estaCompletada: false,
//     estado: "pendiente",
//   },
// ];

// const tareasActivas = filtrarTareasActivas(tareas);
// console.log(tareasActivas);

// 2.Agrupación por tipo de transacción
// Define un tipo Transacción que contenga el monto, el tipo ("ingreso" o "egreso") y la categoría.
// Crea una función que reciba un arreglo de transacciones y retorne un objeto que contenga la suma total agrupada por tipo.
// Ejemplo de salida esperada:
// { ingreso: 350000, egreso: 180000 }

// Define la estructura de una transacción
// interface Transaccion {
//   monto: number;
//   tipo: "ingreso" | "egreso"; // Usamos un "union type" para restringir los valores del tipo
//   categoria: string;
// }
// // Define el tipo de dato que nuestra función retornará
// interface ResumenTransacciones {
//   ingreso: number;
//   egreso: number;
// }

// // La función que recibe el arreglo de Transacciones y retorna el ResumenTransacciones
// function agruparPorTipo(transacciones: Transaccion[]): ResumenTransacciones {
//   // El método 'reduce' es perfecto para esto.
//   // Su valor inicial es el objeto con las sumas en 0.
//   const resumenInicial: ResumenTransacciones = {
//     ingreso: 0,
//     egreso: 0
//   };

//   return transacciones.reduce((acumulador, transaccionActual) => {
//     // Usamos la propiedad `tipo` para saber qué sumar
//     if (transaccionActual.tipo === "ingreso") {
//       acumulador.ingreso += transaccionActual.monto;
//     } else { // Si no es 'ingreso', por el "union type" sabemos que es 'egreso'
//       acumulador.egreso += transaccionActual.monto;
//     }

//     return acumulador;
//   }, resumenInicial);
// }

// // --- Ejemplo de uso ---

// // 3. Crea el arreglo de transacciones (TypeScript validará que cumpla con la interfaz)
// const listaDeTransacciones: Transaccion[] = [
//   { monto: 150000, tipo: "ingreso", categoria: "salario" },
//   { monto: 50000, tipo: "egreso", categoria: "alimentación" },
//   { monto: 200000, tipo: "ingreso", categoria: "venta" },
//   { monto: 130000, tipo: "egreso", categoria: "alquiler" },
// ];

// // 4. Llama a la función y muestra el resultado
// const resultado: ResumenTransacciones = agruparPorTipo(listaDeTransacciones);
// console.log(resultado);
// // Salida esperada: { ingreso: 350000, egreso: 180000 }

// //---------------------------------------------------------------//
// // 3. Sistema de notificaciones

// Define una unión de tipos para representar notificaciones por email, SMS y push. Cada una debe tener propiedades distintas.

// Implementa una función `enviarNotificacion` que reciba una notificación y ejecute una lógica distinta dependiendo del tipo (usando type narrowing).

// Notificación por Email
// interface NotificacionEmail {
//   tipo: "email";
//   destinatario: string;
//   asunto: string;
//   cuerpo: string;
// }

// // Notificación por SMS
// interface NotificacionSMS {
//   tipo: "sms";
//   numero: string;
//   mensaje: string;
// }

// // Notificación Push
// interface NotificacionPush {
//   tipo: "push";
//   dispositivoId: string;
//   titulo: string;
//   contenido: string;
// }

// // Unión de tipos para representar cualquier tipo de notificación
// type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;

// function enviarNotificacion(notificacion: Notificacion): void {
//   // Usamos una sentencia `switch` para el 'type narrowing'
//   switch (notificacion.tipo) {
//     case "email":
//       // Dentro de este caso, TypeScript sabe que 'notificacion' es una NotificacionEmail
//       console.log(`Enviando email a ${notificacion.destinatario}`);
//       console.log(`Asunto: ${notificacion.asunto}`);
//       console.log(`Cuerpo: ${notificacion.cuerpo}`);
//       break;

//     case "sms":
//       // Dentro de este caso, TypeScript sabe que 'notificacion' es una NotificacionSMS
//       console.log(`Enviando SMS al número ${notificacion.numero}`);
//       console.log(`Mensaje: ${notificacion.mensaje}`);
//       break;

//     case "push":
//       // Dentro de este caso, TypeScript sabe que 'notificacion' es una NotificacionPush
//       console.log(`Enviando notificación push al dispositivo ${notificacion.dispositivoId}`);
//       console.log(`Título: ${notificacion.titulo}`);
//       console.log(`Contenido: ${notificacion.contenido}`);
//       break;

//     default:
//       // Esto sirve para manejar cualquier caso inesperado
//       const _notificacionInvalida: never = notificacion;
//       console.error("Tipo de notificación no reconocido:", _notificacionInvalida);
//   }
// }

// // --- Ejemplo de uso ---

// const miEmail: NotificacionEmail = {
//   tipo: "email",
//   destinatario: "usuario@ejemplo.com",
//   asunto: "Bienvenido",
//   cuerpo: "Gracias por registrarte en nuestro servicio."
// };

// const miSMS: NotificacionSMS = {
//   tipo: "sms",
//   numero: "+573123456789",
//   mensaje: "Tu código de verificación es 123456."
// };

// const miPush: NotificacionPush = {
//   tipo: "push",
//   dispositivoId: "abcdef123456",
//   titulo: "Nueva Noticia",
//   contenido: "¡Descubre las últimas novedades!"
// };

// enviarNotificacion(miEmail);
// console.log("---");
// enviarNotificacion(miSMS);
// console.log("---");
// enviarNotificacion(miPush);

// 4. Validación de formularios dinámicos
// Crea una interfaz `CampoFormulario` con las propiedades: nombre, tipo ("texto", "numero", "email") y valor (que puede ser string o number).
// Desarrolla una función que valide una lista de campos y devuelva los nombres de los campos inválidos según su tipo.
// Define la interfaz para un campo de formulario

// interface CampoFormulario {
//   nombre: string;
//   tipo: "texto" | "numero" | "email";
//   valor: string | number;
// }

// // Función que valida una lista de campos y devuelve los nombres de los inválidos
// function validarCampos(campos: CampoFormulario[]): string[] {
//   const camposInvalidos: string[] = [];

//   for (const campo of campos) {
//     // Usamos 'switch' para el 'type narrowing' y aplicar la lógica de validación
//     switch (campo.tipo) {
//       case "texto":
//         // El valor debe ser una cadena no vacía
//         if (typeof campo.valor !== 'string' || campo.valor.trim() === "") {
//           camposInvalidos.push(campo.nombre);
//         }
//         break;

//       case "numero":
//         // El valor debe ser un número válido y no NaN
//         if (typeof campo.valor !== 'number' || isNaN(campo.valor)) {
//           camposInvalidos.push(campo.nombre);
//         }
//         break;

//       case "email":
//         // El valor debe ser una cadena y coincidir con un patrón de email
//         // Esta es una validación simple, se puede mejorar con expresiones regulares más robustas
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (typeof campo.valor !== 'string' || !emailRegex.test(campo.valor)) {
//           camposInvalidos.push(campo.nombre);
//         }
//         break;
//     }
//   }

//   return camposInvalidos;
// }

// // --- Ejemplo de uso ---

// // Lista de campos de formulario con valores de prueba
// const formulario: CampoFormulario[] = [
//   { nombre: "nombreUsuario", tipo: "texto", valor: "Ana" }, // Válido
//   { nombre: "edad", tipo: "numero", valor: 25 }, // Válido
//   { nombre: "correo", tipo: "email", valor: "ana@ejemplo.com" }, // Válido
//   { nombre: "apellido", tipo: "texto", valor: "" }, // Inválido (cadena vacía)
//   { nombre: "telefono", tipo: "numero", valor: "123" as any }, // Inválido (tipo incorrecto)
//   { nombre: "direccion", tipo: "texto", valor: 123 as any }, // Inválido (tipo incorrecto)
//   { nombre: "correoAlterno", tipo: "email", valor: "correo-invalido" } // Inválido (formato incorrecto)
// ];

// // Llama a la función de validación
// const camposInvalidos = validarCampos(formulario);
// console.log("Campos inválidos:", camposInvalidos);
// // Salida esperada: ["apellido", "telefono", "direccion", "correoAlterno"]

//-------------------------------------------------------------//
/* 5. Historial de cambios de usuario
Modela un historial de cambios de un usuario, donde cada cambio puede ser de nombre, correo o contraseña.
Escribe una función que reciba una lista de estos cambios y devuelva un resumen con el número de veces que se cambió cada uno.
Cambio de nombre de usuario */
// interface CambioNombre {
//   tipo: "nombre";
//   fecha: Date;
//   valorAnterior: string;
//   valorNuevo: string;
// }

// // Cambio de correo electrónico
// interface CambioCorreo {
//   tipo: "correo";
//   fecha: Date;
//   valorAnterior: string;
//   valorNuevo: string;
// }

// // Cambio de contraseña
// interface CambioPassword {
//   tipo: "contraseña";
//   fecha: Date;
// }

// // Unión de tipos para representar cualquier tipo de cambio
// type CambioUsuario = CambioNombre | CambioCorreo | CambioPassword;

// // Define la estructura del objeto que retornará la función
// interface ResumenCambios {
//   nombre: number;
//   correo: number;
//   contraseña: number;
// }

// // Función que recibe un historial de cambios y devuelve un resumen
// function resumirCambios(historial: CambioUsuario[]): ResumenCambios {
//   // Inicializamos el objeto de resumen con todas las cuentas en 0
//   const resumen: ResumenCambios = {
//     nombre: 0,
//     correo: 0,
//     contraseña: 0,
//   };

//   // Recorremos el historial y actualizamos el resumen
//   for (const cambio of historial) {
//     // Usamos el 'tipo' de cada cambio para incrementar el contador
//     // TypeScript nos garantiza que la propiedad 'tipo' existe y es uno de los tres valores
//     resumen[cambio.tipo] += 1;
//   }

//   return resumen;
// }

// // --- Ejemplo de uso ---

// // Creamos un historial de cambios para un usuario de ejemplo
// const historialDeAna: CambioUsuario[] = [
//   { tipo: "nombre", fecha: new Date("2023-01-15"), valorAnterior: "Ana G.", valorNuevo: "Ana Garcia" },
//   { tipo: "correo", fecha: new Date("2023-03-22"), valorAnterior: "ana.g@mail.com", valorNuevo: "ana.garcia@mail.com" },
//   { tipo: "contraseña", fecha: new Date("2023-05-10") },
//   { tipo: "nombre", fecha: new Date("2023-07-01"), valorAnterior: "Ana Garcia", valorNuevo: "Ana G. P." },
//   { tipo: "contraseña", fecha: new Date("2023-09-18") },
//   { tipo: "contraseña", fecha: new Date("2023-11-05") },
// ];

// // Llamamos a la función y mostramos el resultado
// const resumenTotal = resumirCambios(historialDeAna);
// console.log(resumenTotal);
// // Salida esperada: { nombre: 2, correo: 1, contraseña: 3 }

// // 6. Sistema de calificaciones por categoría
// // Crea una interfaz `Calificación` con estudianteId, materia, categoría ("tareas", "quices", "examen") y nota.
// // Escribe una función que calcule el promedio por categoría para un estudiante específico.

// // Define la interfaz para una calificación
// interface Calificacion {
//   estudianteId: number;
//   materia: string;
//   categoria: "tareas" | "quices" | "examen";
//   nota: number;
// }
// // Define la estructura del objeto que retornará la función
// interface PromediosPorCategoria {
//   tareas?: number;
//   quices?: number;
//   examen?: number;
// }

// // Define la interfaz para una calificación
// interface Calificacion {
//   estudianteId: number;
//   materia: string;
//   categoria: "tareas" | "quices" | "examen";
//   nota: number;
// }

// // Define la estructura del objeto que retornará la función
// interface PromediosPorCategoria {
//   tareas?: number;
//   quices?: number;
//   examen?: number;
// }

// function calcularPromedioPorCategoria(
//   calificaciones: Calificacion[],
//   estudianteId: number
// ): PromediosPorCategoria {
//   // 1. Filtra las calificaciones para obtener solo las del estudiante especificado
//   const calificacionesDelEstudiante = calificaciones.filter(
//     (c) => c.estudianteId === estudianteId
//   );

//   // 2. Agrupa las notas por categoría y calcula la suma y el conteo
//   const notasAgrupadas = calificacionesDelEstudiante.reduce((acc, cal) => {
//     // Si la categoría aún no existe en el acumulador, la inicializa
//     if (!acc[cal.categoria]) {
//       acc[cal.categoria] = { suma: 0, conteo: 0 };
//     }
//     // Suma la nota y aumenta el contador
//     acc[cal.categoria].suma += cal.nota;
//     acc[cal.categoria].conteo += 1;
//     return acc;
//   }, {} as Record<"tareas" | "quices" | "examen", { suma: number; conteo: number }>);

//   // 3. Calcula el promedio de cada categoría y formatea el resultado
//   const promedios: PromediosPorCategoria = {};

//   // Usamos Object.keys() para obtener las claves de forma segura y tipada
//   for (const categoria of Object.keys(notasAgrupadas) as Array<keyof PromediosPorCategoria>) {
//     const { suma, conteo } = notasAgrupadas[categoria];
//     if (conteo > 0) {
//       promedios[categoria] = suma / conteo;
//     }
//   }

//   return promedios;
// }

// // --- Ejemplo de uso ---

// // Lista de calificaciones de ejemplo
// const listaCalificaciones: Calificacion[] = [
//   { estudianteId: 101, materia: "Matemáticas", categoria: "tareas", nota: 85 },
//   { estudianteId: 102, materia: "Matemáticas", categoria: "tareas", nota: 90 },
//   { estudianteId: 101, materia: "Matemáticas", categoria: "quices", nota: 92 },
//   { estudianteId: 101, materia: "Matemáticas", categoria: "tareas", nota: 78 },
//   { estudianteId: 102, materia: "Historia", categoria: "quices", nota: 88 },
//   { estudianteId: 101, materia: "Matemáticas", categoria: "examen", nota: 95 },
//   { estudianteId: 101, materia: "Historia", categoria: "examen", nota: 90 },
// ];

// // Calcula el promedio para el estudiante con ID 101
// const promediosAna = calcularPromedioPorCategoria(listaCalificaciones, 101);
// console.log(promediosAna);

/*
Salida esperada:
{
  tareas: 81.5,
  quices: 92,
  examen: 92.5
}
*/

// 7. Control de stock con reglas personalizadas
// Define una interfaz `Producto` que incluya id, nombre, cantidad y categoría ("alimentos", "tecnología", "papelería").
// Crea una función que evalúe si un producto tiene bajo stock dependiendo de la categoría:
// - alimentos: menos de 20 unidades
// - tecnología: menos de 5 unidades
// - papelería: menos de 50 unidades

// interface Producto {
//   id: number;
//   nombre: string;
//   cantidad: number;
//   categoria: "alimentos" | "tecnología" | "papelería";
// }

// function esBajoStock(producto: Producto): boolean {
//   switch (producto.categoria) {
//     case "alimentos":
//       return producto.cantidad < 20;
//     case "tecnología":
//       return producto.cantidad < 5;
//     case "papelería":
//       return producto.cantidad < 50;
//     default:
//       return false;
//   }
// }

// const productos: Producto[] = [
//   { id: 1, nombre: "Pan", cantidad: 15, categoria: "alimentos" },
//   { id: 2, nombre: "Laptop", cantidad: 3, categoria: "tecnología" },
//   { id: 3, nombre: "Cuadernos", cantidad: 60, categoria: "papelería" },
//   { id: 4, nombre: "Tinta", cantidad: 45, categoria: "papelería" },
// ];

// productos.forEach((producto) => {
//   const mensaje = `${producto.nombre} - ${producto.cantidad} unidades ${
//     esBajoStock(producto) ? "🔴 Bajo stock" : "✅ Stock suficiente"
//   }`;
//   console.log(mensaje);
// });

//----------------------------------------------------
// 8. Filtro avanzado de usuarios
// Crea una interfaz `Usuario` con nombre, edad, estado activo y rol ("admin", "editor", "visitante").
// Implementa una función que devuelva únicamente los usuarios que sean mayores de edad, estén activos y no tengan el rol de visitante.

// index.ts

interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(
    (u) => u.edad >= 18 && u.activo && u.rol !== "visitante"
  );
}

// Ejemplo de uso
const usuarios: Usuario[] = [
  { nombre: "Carlos", edad: 25, activo: true, rol: "admin" },
  { nombre: "Ana", edad: 17, activo: true, rol: "editor" },
  { nombre: "Luis", edad: 30, activo: false, rol: "editor" },
  { nombre: "Marta", edad: 22, activo: true, rol: "visitante" },
  { nombre: "Sofía", edad: 29, activo: true, rol: "editor" },
];

const resultado = filtrarUsuarios(usuarios);

console.log("Usuarios filtrados:", resultado);


// 
// 9. Conversor de unidades tipado
// Diseña una función que permita convertir entre distintas unidades de medida: "cm", "m", "km", "in" y "ft".
// Usa un tipo unión para representar las unidades posibles y asegúrate de validar correctamente los valores de entrada y salida.

// type Unidad = "cm" | "m" | "km" | "in" | "ft";

// function convertirUnidad(valor: number, desde: Unidad, hasta: Unidad): number {
//   if (valor < 0) {
//     throw new Error("El valor no puede ser negativo");
//   }

//   // Conversión a metros como base
//   let valorEnMetros: number;

//   switch (desde) {
//     case "cm":
//       valorEnMetros = valor / 100;
//       break;
//     case "m":
//       valorEnMetros = valor;
//       break;
//     case "km":
//       valorEnMetros = valor * 1000;
//       break;
//     case "in":
//       valorEnMetros = valor * 0.0254;
//       break;
//     case "ft":
//       valorEnMetros = valor * 0.3048;
//       break;
//     default:
//       throw new Error(`Unidad no válida: ${desde}`);
//   }

//   // Conversión desde metros a la unidad final
//   switch (hasta) {
//     case "cm":
//       return valorEnMetros * 100;
//     case "m":
//       return valorEnMetros;
//     case "km":
//       return valorEnMetros / 1000;
//     case "in":
//       return valorEnMetros / 0.0254;
//     case "ft":
//       return valorEnMetros / 0.3048;
//     default:
//       throw new Error(`Unidad no válida: ${hasta}`);
//   }
// }

// // Ejemplo de uso
// console.log(`100 cm a metros: ${convertirUnidad(100, "cm", "m")} m`);
// console.log(`5 km a pies: ${convertirUnidad(5, "km", "ft")} ft`);
// console.log(`12 in a cm: ${convertirUnidad(12, "in", "cm")} cm`);


// 
// 10. Sistema de pagos con métodos variados
// Modela un tipo `Pago` que tenga una propiedad `método`, que puede ser "tarjeta", "efectivo" o "transferencia".
// Cada método requiere distintos campos:
// - "tarjeta": número de tarjeta y CVV
// - "transferencia": banco y número de cuenta
// - "efectivo": no requiere datos adicionales
// Crea una función que reciba un pago y valide que se hayan ingresado los datos obligatorios dependiendo del método.
// index.ts

// Tipos discriminados para Pago
// type Pago =
//   | { metodo: "tarjeta"; numeroTarjeta: string; cvv: string }
//   | { metodo: "transferencia"; banco: string; numeroCuenta: string }
//   | { metodo: "efectivo" };

// // Función de validación
// function validarPago(pago: Pago): boolean {
//   switch (pago.metodo) {
//     case "tarjeta":
//       if (!pago.numeroTarjeta || !pago.cvv) {
//         console.error("Faltan datos de tarjeta");
//         return false;
//       }
//       return true;

//     case "transferencia":
//       if (!pago.banco || !pago.numeroCuenta) {
//         console.error("Faltan datos de transferencia");
//         return false;
//       }
//       return true;

//     case "efectivo":
//       return true;

//     default:
//       console.error("Método de pago no válido");
//       return false;
//   }
// }

// // Ejemplos de uso
// const pago1: Pago = { metodo: "tarjeta", numeroTarjeta: "1234-5678-9876-5432", cvv: "123" };
// const pago2: Pago = { metodo: "transferencia", banco: "Bancolombia", numeroCuenta: "1234567890" };
// const pago3: Pago = { metodo: "efectivo" };
// const pago4: Pago = { metodo: "tarjeta", numeroTarjeta: "1234-5678-9876-5432", cvv: "" }; // inválido

// console.log("Pago1 válido:", validarPago(pago1));
// console.log("Pago2 válido:", validarPago(pago2));
// console.log("Pago3 válido:", validarPago(pago3));
// console.log("Pago4 válido:", validarPago(pago4));

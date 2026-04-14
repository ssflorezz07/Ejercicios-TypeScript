import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Cola de turnos
const turnos: string[] = [];

// Historial de turnos atendidos
const atendidos: string[] = [];

// Contador
let numeroTurno: number = 1;

function menu(): void {

  console.log("\n===== DIGITURNO BANCO =====");
  console.log("1. Tomar turno");
  console.log("2. Llamar siguiente turno");
  console.log("3. Ver turnos en espera");
  console.log("4. Estadisticas");
  console.log("5. Salir");

  rl.question("Seleccione una opcion: ", (opcion: string) => {

    if (opcion === "1") {

      const turno: string = "T" + numeroTurno;

      turnos.push(turno);

      console.log("Su turno es:", turno);

      numeroTurno++;

      menu();
    }

    else if (opcion === "2") {

      if (turnos.length === 0) {
        console.log("No hay turnos en espera");
      } else {

        const actual: string | undefined = turnos.at(0);

        console.log("Atendiendo turno:", actual);

        turnos.shift();

        if (actual !== undefined) {
          atendidos.push(actual);
        }
      }

      menu();
    }

    else if (opcion === "3") {

      console.log("\nTURNOS EN ESPERA:");

      if (turnos.length === 0) {
        console.log("No hay turnos");
      }

      turnos.forEach((t: string) => console.log(t));

      menu();
    }

    else if (opcion === "4") {

      console.log("\nESTADISTICAS");

      const numeros: number[] = atendidos.map((t: string) =>
        Number(t.replace("T", ""))
      );

      const pares: number[] = numeros.filter((n: number) => n % 2 === 0);

      const existeMayor5: boolean = numeros.some((n: number) => n > 5);

      const suma: number = numeros.reduce(
        (acc: number, n: number) => acc + n, 0
      );

      console.log("Turnos atendidos:", atendidos.length);
      console.log("Turnos pares:", pares.length);
      console.log("Existe turno mayor a 5:", existeMayor5);
      console.log("Suma de turnos:", suma);

      menu();
    }

    else if (opcion === "5") {

      console.log("Sistema finalizado");
      rl.close();
    }

    else {

      console.log("Opcion invalida");
      menu();
    }

  });
}

// Ejemplos simples para usar otras funciones de arrays
const ejemplo: string[] = ["A", "B", "C"];

ejemplo.unshift("Inicio");
ejemplo.pop();

const incluyeB: boolean = ejemplo.includes("B");
const indiceB: number = ejemplo.indexOf("B");

ejemplo.splice(1, 1);

console.log("");

menu();
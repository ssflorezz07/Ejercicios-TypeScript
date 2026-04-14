import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

interface Reserva {
  codigo: string;
  cliente: string;
  habitacion: number;
}

// Habitaciones disponibles
let habitaciones: number[] = [101, 102, 103, 104, 105];

// Reservas activas
const reservas: Reserva[] = [];

// Historial
const historial: string[] = [];

// Contador de códigos
let contador: number = 1;


// MENÚ
function menu(): void {

  console.log("\n=== HOTEL RESERVAS ===");
  console.log("1. Ver habitaciones disponibles");
  console.log("2. Hacer reserva");
  console.log("3. Ver reservas");
  console.log("4. Cancelar reserva");
  console.log("5. Estadísticas");
  console.log("6. Salir");

  rl.question("Seleccione una opción: ", (opcion: string) => {

    if (opcion === "1") {
      verHabitaciones();
    }
    else if (opcion === "2") {
      hacerReserva();
    }
    else if (opcion === "3") {
      verReservas();
    }
    else if (opcion === "4") {
      cancelarReserva();
    }
    else if (opcion === "5") {
      estadisticas();
    }
    else if (opcion === "6") {
      console.log("Sistema cerrado");
      rl.close();
    }
    else {
      console.log("Opción inválida");
      menu();
    }

  });
}


// VER HABITACIONES
function verHabitaciones(): void {

  console.log("\nHabitaciones disponibles:", habitaciones.length);

  habitaciones.map((h: number) => {
    console.log("Habitación:", h);
  });

  menu();
}


// HACER RESERVA
function hacerReserva(): void {

  rl.question("Nombre del cliente: ", (nombre: string) => {

    console.log("\nHabitaciones disponibles:");

    habitaciones.forEach((h: number) => {
      console.log(h);
    });

    rl.question("Seleccione habitación: ", (num: string) => {

      const habitacion: number = Number(num);

      if (habitaciones.includes(habitacion)) {

        const codigo: string = "RES" + contador;
        contador++;

        const reserva: Reserva = {
          codigo: codigo,
          cliente: nombre,
          habitacion: habitacion
        };

        reservas.push(reserva);

        historial.unshift("Reserva creada " + codigo);

        const indice: number = habitaciones.indexOf(habitacion);
        habitaciones.splice(indice, 1);

        console.log("\nReserva realizada");
        console.log("Código:", codigo);

        menu();

      } else {

        console.log("Habitación no disponible");
        menu();
      }

    });

  });
}


// VER RESERVAS
function verReservas(): void {

  if (reservas.length === 0) {

    console.log("No hay reservas");

  } else {

    reservas.forEach((r: Reserva) => {
      console.log("Código:", r.codigo, "Cliente:", r.cliente, "Habitación:", r.habitacion);
    });

    console.log("\nPrimera reserva registrada:");
    console.log(reservas.at(0));
  }

  menu();
}


// CANCELAR RESERVA
function cancelarReserva(): void {

  rl.question("Ingrese código de reserva: ", (codigo: string) => {

    const existe: boolean = reservas.some((r: Reserva) => {
      return r.codigo === codigo;
    });

    if (existe) {

      const buscar: Reserva[] = reservas.filter((r: Reserva) => {
        return r.codigo === codigo;
      });

      const habitacionDevuelta: number = buscar[0].habitacion;

      habitaciones.push(habitacionDevuelta);

      const indice: number = reservas.indexOf(buscar[0]);
      reservas.splice(indice, 1);

      historial.unshift("Reserva cancelada " + codigo);

      console.log("Reserva cancelada");

    } else {

      console.log("Código no encontrado");
    }

    menu();
  });
}


// ESTADÍSTICAS
function estadisticas(): void {

  console.log("\n=== ESTADÍSTICAS ===");

  const total: number = reservas.reduce((acum: number, r: Reserva) => {
    return acum + 1;
  }, 0);

  console.log("Reservas activas:", total);

  if (historial.length > 3) {
    historial.pop();
  }

  if (historial.length > 5) {
    historial.shift();
  }

  console.log("\nHistorial reciente:");

  historial.forEach((h: string) => {
    console.log(h);
  });

  menu();
}


// Iniciar sistema
menu();
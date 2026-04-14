import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

interface Cuenta {
  numero: string;
  saldo: number;
}

interface Movimiento {
  tipo: string;
  valor: number;
}

const cuentas: Cuenta[] = [
  { numero: "1001", saldo: 500000 },
  { numero: "1002", saldo: 300000 },
  { numero: "1003", saldo: 800000 }
];

const movimientos: Movimiento[] = [];

// =====================
// CUENTAS DISPONIBLES
// =====================

function mostrarCuentasDisponibles(): void {
  console.log("\n===== CUENTAS DISPONIBLES =====");
  cuentas.forEach((c: Cuenta) => {
    console.log("Numero de cuenta: " + c.numero);
  });
  console.log("================================");
}

// =====================
// MENÚ PRINCIPAL
// =====================

function menu(): void {

  mostrarCuentasDisponibles();

  console.log("\n===== CAJERO AUTOMATICO =====");
  console.log("1. Consultar saldo");
  console.log("2. Retirar dinero");
  console.log("3. Consignar dinero");
  console.log("4. Transferir");
  console.log("5. Historial");
  console.log("6. Salir");

  rl.question("Seleccione una opcion: ", (opcion: string) => {
    switch (opcion.trim()) {
      case "1": consultarSaldo(); break;
      case "2": retirar(); break;
      case "3": consignar(); break;
      case "4": transferir(); break;
      case "5": historial(); break;
      case "6":
        console.log("Sistema finalizado");
        rl.close();
        break;
      default:
        console.log("Opcion invalida");
        menu();
    }
  });
}

// =====================
// FUNCIONES
// =====================

function buscarCuenta(numero: string): Cuenta | null {
  const encontrada: Cuenta | undefined = cuentas.find(
    (c: Cuenta) => c.numero === numero.trim()
  );
  return encontrada ?? null;
}

function consultarSaldo(): void {
  rl.question("Ingrese numero de cuenta: ", (numero: string) => {
    const cuenta: Cuenta | null = buscarCuenta(numero);
    if (cuenta) {
      console.log("Cuenta:", cuenta.numero);
      console.log("Saldo actual: $" + cuenta.saldo);
    } else {
      console.log("Cuenta no encontrada");
    }
    menu();
  });
}

function retirar(): void {
  rl.question("Numero de cuenta: ", (numero: string) => {
    const cuenta: Cuenta | null = buscarCuenta(numero);
    if (!cuenta) {
      console.log("Cuenta no encontrada");
      menu();
      return;
    }
    rl.question("Cantidad a retirar: ", (input: string) => {
      const cantidad: number = Number(input.trim());
      if (isNaN(cantidad) || cantidad <= 0) {
        console.log("Cantidad invalida");
      } else if (cuenta.saldo >= cantidad) {
        cuenta.saldo -= cantidad;
        movimientos.push({ tipo: "Retiro", valor: cantidad });
        console.log("Retiro exitoso. Saldo restante: $" + cuenta.saldo);
      } else {
        console.log("Saldo insuficiente. Saldo actual: $" + cuenta.saldo);
      }
      menu();
    });
  });
}

function consignar(): void {
  rl.question("Numero de cuenta: ", (numero: string) => {
    const cuenta: Cuenta | null = buscarCuenta(numero);
    if (!cuenta) {
      console.log("Cuenta no encontrada");
      menu();
      return;
    }
    rl.question("Cantidad a consignar: ", (input: string) => {
      const cantidad: number = Number(input.trim());
      if (isNaN(cantidad) || cantidad <= 0) {
        console.log("Cantidad invalida");
      } else {
        cuenta.saldo += cantidad;
        movimientos.push({ tipo: "Consignacion", valor: cantidad });
        console.log("Consignacion exitosa. Nuevo saldo: $" + cuenta.saldo);
      }
      menu();
    });
  });
}

function transferir(): void {
  rl.question("Cuenta origen: ", (origen: string) => {
    const cuentaOrigen: Cuenta | null = buscarCuenta(origen);
    if (!cuentaOrigen) {
      console.log("Cuenta origen no encontrada");
      menu();
      return;
    }
    rl.question("Cuenta destino: ", (destino: string) => {
      const cuentaDestino: Cuenta | null = buscarCuenta(destino);
      if (!cuentaDestino) {
        console.log("Cuenta destino no encontrada");
        menu();
        return;
      }
      rl.question("Cantidad a transferir: ", (input: string) => {
        const cantidad: number = Number(input.trim());
        if (isNaN(cantidad) || cantidad <= 0) {
          console.log("Cantidad invalida");
        } else if (cuentaOrigen.saldo >= cantidad) {
          cuentaOrigen.saldo -= cantidad;
          cuentaDestino.saldo += cantidad;
          movimientos.push({ tipo: "Transferencia", valor: cantidad });
          console.log("Transferencia realizada con exito");
          console.log("Saldo cuenta origen: $" + cuentaOrigen.saldo);
          console.log("Saldo cuenta destino: $" + cuentaDestino.saldo);
        } else {
          console.log("Saldo insuficiente. Saldo actual: $" + cuentaOrigen.saldo);
        }
        menu();
      });
    });
  });
}

function historial(): void {
  console.log("\n=== HISTORIAL DE MOVIMIENTOS ===");
  if (movimientos.length === 0) {
    console.log("No hay movimientos registrados");
  } else {
    movimientos.forEach((m: Movimiento) => {
      console.log(m.tipo + " - $" + m.valor);
    });
    const total: number = movimientos.reduce(
      (acc: number, m: Movimiento) => acc + m.valor, 0
    );
    console.log("Total dinero movido: $" + total);
  }
  menu();
}

// Inicia el sistema
menu();
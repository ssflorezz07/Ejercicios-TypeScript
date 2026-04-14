import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tipos: string[] = ["norte", "sur", "occidental", "oriental"];
const precios: number[] = [20000, 20000, 50000, 40000];
let ventas: string[] = [];

function menu(): void {
  console.log("\n===== VENTA DE BOLETAS ESTADIO =====");
  console.log("1. Ver tipos de boletas");
  console.log("2. Comprar boleta");
  console.log("3. Cancelar ultima compra");
  console.log("4. Ver ventas");
  console.log("5. Estadisticas");
  console.log("6. Salir");

  rl.question("Seleccione una opcion: ", (opcion: string) => {
    switch (opcion.trim()) {
      case "1": verBoletas(); break;
      case "2": comprarBoleta(); break;
      case "3": cancelarUltima(); break;
      case "4": verVentas(); break;
      case "5": estadisticas(); break;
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

function verBoletas(): void {
  console.log("\nBOLETAS DISPONIBLES:");
  tipos.forEach((t: string, i: number) => {
    console.log((i + 1) + ". " + t + " - $" + precios[i]);
  });
  menu();
}

function comprarBoleta(): void {
  console.log("\nTipos disponibles: " + tipos.join(", "));
  rl.question("Escriba el tipo de boleta: ", (tipo: string) => {
    const tipoLimpio: string = tipo.trim().toLowerCase();
    if (tipos.includes(tipoLimpio)) {
      const pos: number = tipos.indexOf(tipoLimpio);
      ventas.push(tipoLimpio);
      console.log("Boleta comprada:", tipoLimpio, "- $" + precios[pos]);
    } else {
      console.log("Tipo de boleta no existe");
    }
    menu();
  });
}

function cancelarUltima(): void {
  if (ventas.length === 0) {
    console.log("No hay compras para cancelar");
  } else {
    const cancelada: string | undefined = ventas.pop();
    console.log("Compra cancelada:", cancelada);
  }
  menu();
}

function verVentas(): void {
  console.log("\nBOLETAS VENDIDAS:");
  if (ventas.length === 0) {
    console.log("No hay ventas registradas");
  } else {
    ventas.forEach((v: string) => console.log("-", v));
  }
  menu();
}

function estadisticas(): void {
  console.log("\nESTADISTICAS");

  const preciosVendidos: number[] = ventas.map((v: string) => {
    const i: number = tipos.indexOf(v);
    return precios[i] ?? 0;
  });

  const total: number = preciosVendidos.reduce(
    (suma: number, p: number) => suma + p, 0
  );

  const caras: number[] = preciosVendidos.filter((p: number) => p > 30000);

  const hayOccidental: boolean = ventas.some((v: string) => v === "occidental");

  console.log("Total ventas:", ventas.length);
  console.log("Dinero total: $" + total);
  console.log("Boletas caras vendidas:", caras.length);
  console.log("Se vendio occidental:", hayOccidental);

  menu();
}

menu();
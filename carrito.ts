import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// =====================
// INTERFACES
// =====================

interface Producto {
  nombre: string;
  precio: number;
}

interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

// =====================
// DATOS
// =====================

// Productos disponibles en la tienda
const productosDisponibles: Producto[] = [
  { nombre: "Manzana",   precio: 1000 },
  { nombre: "Pan",       precio: 2500 },
  { nombre: "Leche",     precio: 3200 },
  { nombre: "Arroz",     precio: 4500 },
  { nombre: "Huevos",    precio: 5000 }
];

// Carrito vacío al inicio
const carrito: ItemCarrito[] = [];


// =====================
// FUNCIONES
// =====================

// Muestra los productos disponibles numerados
function verProductos(): void {
  console.log("\n--- PRODUCTOS DISPONIBLES ---");
  productosDisponibles.forEach((p: Producto, i: number) => {
    console.log(i + 1 + ". " + p.nombre + " - $" + p.precio);
  });
}

// Muestra lo que hay en el carrito
function verCarrito(): void {
  console.log("\n--- TU CARRITO ---");

  if (carrito.length === 0) {
    console.log("El carrito está vacío");
    return;
  }

  carrito.forEach((item: ItemCarrito) => {
    console.log(
      "- " + item.producto.nombre +
      " x" + item.cantidad +
      " = $" + item.producto.precio * item.cantidad
    );
  });
}

// Agrega un producto al carrito
function agregarProducto(): void {
  verProductos();

  rl.question("\nEscriba el número del producto: ", (input: string) => {

    const numero: number = Number(input);

    // Verifica que el número sea válido
    if (numero < 1 || numero > productosDisponibles.length || isNaN(numero)) {
      console.log("Número inválido");
      menu();
      return;
    }

    const productoElegido: Producto = productosDisponibles[numero - 1];

    rl.question("¿Cuántas unidades desea agregar? ", (inputCantidad: string) => {

      const cantidad: number = Number(inputCantidad);

      if (cantidad <= 0 || isNaN(cantidad)) {
        console.log("Cantidad inválida");
        menu();
        return;
      }

      // Revisa si el producto ya está en el carrito
      const yaEnCarrito: ItemCarrito | undefined = carrito.find(
        (item: ItemCarrito) => item.producto.nombre === productoElegido.nombre
      );

      if (yaEnCarrito) {
        // Si ya existe, solo aumenta la cantidad
        yaEnCarrito.cantidad += cantidad;
      } else {
        // Si no existe, lo agrega como nuevo item
        carrito.push({ producto: productoElegido, cantidad: cantidad });
      }

      console.log("✓ " + productoElegido.nombre + " agregado al carrito");
      menu();
    });
  });
}

// Quita un producto del carrito
function quitarProducto(): void {
  verCarrito();

  if (carrito.length === 0) {
    menu();
    return;
  }

  rl.question("\nEscriba el nombre del producto a quitar: ", (nombre: string) => {

    // Busca el índice del producto en el carrito
    const indice: number = carrito.findIndex(
      (item: ItemCarrito) => item.producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (indice === -1) {
      console.log("Ese producto no está en el carrito");
    } else {
      // splice elimina el elemento en esa posición
      const eliminado: ItemCarrito[] = carrito.splice(indice, 1);
      console.log("✓ " + eliminado[0].producto.nombre + " quitado del carrito");
    }

    menu();
  });
}

// Finaliza la compra y muestra el total
function finalizarCompra(): void {

  console.log("\n===== RESUMEN DE COMPRA =====");

  if (carrito.length === 0) {
    console.log("No hay productos en el carrito");
    menu();
    return;
  }

  verCarrito();

  // reduce suma todos los precios
  const total: number = carrito.reduce(
    (acumulado: number, item: ItemCarrito) =>
      acumulado + item.producto.precio * item.cantidad,
    0
  );

  console.log("\nTOTAL A PAGAR: $" + total);
  console.log("¡Gracias por su compra!");

  // Vacía el carrito después de pagar
  carrito.splice(0, carrito.length);

  menu();
}


// =====================
// MENÚ PRINCIPAL
// =====================

function menu(): void {

  console.log("\n===== CARRITO DE COMPRAS =====");
  console.log("1. Ver productos disponibles");
  console.log("2. Agregar producto al carrito");
  console.log("3. Quitar producto del carrito");
  console.log("4. Ver carrito");
  console.log("5. Finalizar compra");
  console.log("6. Salir");

  rl.question("Seleccione una opción: ", (opcion: string) => {

    if (opcion === "1") {
      verProductos();
      menu();
    }
    else if (opcion === "2") {
      agregarProducto();
    }
    else if (opcion === "3") {
      quitarProducto();
    }
    else if (opcion === "4") {
      verCarrito();
      menu();
    }
    else if (opcion === "5") {
      finalizarCompra();
    }
    else if (opcion === "6") {
      console.log("¡Hasta luego!");
      rl.close();
    }
    else {
      console.log("Opción inválida");
      menu();
    }

  });
}

// Inicia el programa
menu();
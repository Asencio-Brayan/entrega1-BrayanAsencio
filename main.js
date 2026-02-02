
// SIMULADOR DE COMPRAS

// Constantes y variables
const DESCUENTO_MINIMO = 200;     // si el total supera esto, hay descuento
const PORCENTAJE_DESC = 0.10;     // 10%
let carrito = [];                // array de objetos { nombre, precio, cantidad }

// Productos disponibles (array)
const productos = [
  { id: 1, nombre: "Mouse", precio: 50 },
  { id: 2, nombre: "Teclado", precio: 120 },
  { id: 3, nombre: "Audífonos", precio: 90 },
  { id: 4, nombre: "Monitor", precio: 600 }
];


// 1) ENTRADA: pedir datos

function pedirProducto() {
  console.clear();
  console.log("=== LISTA DE PRODUCTOS ===");
  for (let i = 0; i < productos.length; i++) {
    console.log(`${productos[i].id}. ${productos[i].nombre} - S/ ${productos[i].precio}`);
  }

  let idElegido = Number(prompt(
    "Elige un producto por ID:\n" +
    "Revisa la consola para ver la lista.\n\n" +
    "Ejemplo: escribe 1 para Mouse."
  ));

  if (isNaN(idElegido)) {
    alert(" Debes ingresar un número válido.");
    return null;
  }

  let productoEncontrado = null;
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === idElegido) {
      productoEncontrado = productos[i];
      break;
    }
  }

  if (!productoEncontrado) {
    alert(" No existe un producto con ese ID.");
    return null;
  }

  let cantidad = Number(prompt(
    `¿Cuántas unidades de ${productoEncontrado.nombre} deseas?\n` +
    "Ingresa un número entero mayor que 0."
  ));

  if (isNaN(cantidad) || cantidad <= 0) {
    alert(" Cantidad inválida. Debe ser mayor que 0.");
    return null;
  }

  return { producto: productoEncontrado, cantidad: cantidad };
}


// 2) PROCESAMIENTO: cálculos

function calcularTotal(carritoActual) {
  let total = 0;

  for (let i = 0; i < carritoActual.length; i++) {
    total += carritoActual[i].precio * carritoActual[i].cantidad;
  }

  return total;
}

function aplicarDescuento(total) {
  if (total >= DESCUENTO_MINIMO) {
    const descuento = total * PORCENTAJE_DESC;
    const totalFinal = total - descuento;
    return { aplica: true, descuento: descuento, totalFinal: totalFinal };
  } else {
    return { aplica: false, descuento: 0, totalFinal: total };
  }
}

// 3) SALIDA: mostrar resultados

function mostrarResumen(carritoActual) {
  console.clear();
  console.log("=== RESUMEN DEL CARRITO ===");

  if (carritoActual.length === 0) {
    console.log("Carrito vacío.");
    alert("🛒 Tu carrito está vacío. Revisa la consola.");
    return;
  }

  for (let i = 0; i < carritoActual.length; i++) {
    const item = carritoActual[i];
    console.log(
      `${i + 1}) ${item.nombre} | S/ ${item.precio} | Cant: ${item.cantidad} | Subtotal: S/ ${item.precio * item.cantidad}`
    );
  }

  const total = calcularTotal(carritoActual);
  const resultadoDesc = aplicarDescuento(total);

  console.log("--------------------------");
  console.log(`Total: S/ ${total}`);

  if (resultadoDesc.aplica) {
    console.log(`Descuento (${PORCENTAJE_DESC * 100}%): -S/ ${resultadoDesc.descuento}`);
    console.log(`Total final: S/ ${resultadoDesc.totalFinal}`);
    alert(
      "✅ Compra con descuento aplicada.\n\n" +
      `Total: S/ ${total}\n` +
      `Descuento: S/ ${resultadoDesc.descuento}\n` +
      `Total final: S/ ${resultadoDesc.totalFinal}\n\n` +
      "Revisa la consola para el detalle."
    );
  } else {
    alert(
      "ℹ️ No aplica descuento.\n\n" +
      `Total: S/ ${total}\n` +
      `Descuento mínimo: S/ ${DESCUENTO_MINIMO}\n\n` +
      "Revisa la consola para el detalle."
    );
  }
}


// Función principal (invoca todo)

function iniciarSimulador() {
  alert(
    "Bienvenido al simulador de compras 🛍️\n\n" +
    "IMPORTANTE:\n" +
    "- La lista de productos y el resumen se ven en la CONSOLA.\n" +
    "- Usaremos prompts para ingresar datos.\n\n" +
    "Abre la consola (F12) antes de continuar."
  );

  let continuar = true;

  while (continuar) {
    const pedido = pedirProducto();

    if (pedido) {
      carrito.push({
        nombre: pedido.producto.nombre,
        precio: pedido.producto.precio,
        cantidad: pedido.cantidad
      });

      console.log(" Producto agregado al carrito:", pedido.producto.nombre);
    }

    continuar = confirm("¿Deseas agregar otro producto?");
  }

  mostrarResumen(carrito);

  const reiniciar = confirm("¿Quieres reiniciar el simulador (vaciar carrito y empezar de nuevo)?");
  if (reiniciar) {
    carrito = [];
    iniciarSimulador();
  } else {
    alert("Fin del simulador. Revisa la consola para ver el resumen final.");
  }
}


// INVOCACIÓN (llamada inicial)

iniciarSimulador();

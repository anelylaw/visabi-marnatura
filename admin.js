
const CLAVE_PEDIDOS = "marnatura_pedidos";

function obtenerPedidos() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_PEDIDOS)) || [];
  } catch (error) {
    console.error("No se pudieron leer los pedidos:", error);
    return [];
  }
}

function formatoMoneda(cantidad) {
  return Number(cantidad || 0).toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN"
  });
}

function mostrarPedidos() {
  const pedidos = obtenerPedidos();
  const tabla = document.getElementById("lista-pedidos");

  document.getElementById("total-pedidos").textContent = pedidos.length;

  const pendientes = pedidos.filter(
    pedido => pedido.estadoPedido !== "Entregado"
  ).length;

  document.getElementById("pedidos-pendientes").textContent = pendientes;

  const importe = pedidos.reduce(
    (suma, pedido) => suma + Number(pedido.total || 0),
    0
  );

  document.getElementById("importe-total").textContent =
    formatoMoneda(importe);

  tabla.replaceChildren();

  if (pedidos.length === 0) {
    const fila = document.createElement("tr");
    const celda = document.createElement("td");
    celda.colSpan = 6;
    celda.textContent = "No hay pedidos registrados.";
    fila.appendChild(celda);
    tabla.appendChild(fila);
    return;
  }

  pedidos.forEach((pedido, indice) => {
    const fila = document.createElement("tr");

    const productos = Array.isArray(pedido.productos)
      ? pedido.productos.map(producto => {
          const nombre = producto.nombre || producto.name || producto.id || "Producto";
          const cantidad = producto.cantidad || 1;
          return `${nombre} (x${cantidad})`;
        }).join(", ")
      : "Sin detalle";

    const datos = [
      pedido.folio || "Sin folio",
      pedido.cliente || "Sin nombre",
      productos,
      formatoMoneda(pedido.total),
      pedido.metodoPago || "No especificado"
    ];

    datos.forEach(valor => {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });

    const celdaEstado = document.createElement("td");
    const selector = document.createElement("select");

    ["Recibido", "En preparación", "Enviado", "Entregado"].forEach(estado => {
      const opcion = document.createElement("option");
      opcion.value = estado;
      opcion.textContent = estado;
      selector.appendChild(opcion);
    });

    selector.value = pedido.estadoPedido || "Recibido";

    selector.addEventListener("change", () => {
      const pedidosActualizados = obtenerPedidos();
      pedidosActualizados[indice].estadoPedido = selector.value;
      localStorage.setItem(
        CLAVE_PEDIDOS,
        JSON.stringify(pedidosActualizados)
      );
      mostrarPedidos();
    });

    celdaEstado.appendChild(selector);
    fila.appendChild(celdaEstado);
    tabla.appendChild(fila);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarPedidos();

  document
    .getElementById("actualizar-pedidos")
    .addEventListener("click", mostrarPedidos);
});

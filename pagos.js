
/* =================================
   VISABI MARNATURA
   CARRITO Y REGISTRO DE PEDIDOS
   DEMOSTRACION LOCAL
================================= */

const productos = {
  M001: {
    nombre: "Producto herbal de muestra",
    precio: 120
  },
  M002: {
    nombre: "Mezcla botánica de muestra",
    precio: 150
  }
};

let carrito = [];

function formatoDinero(cantidad) {
  return cantidad.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN"
  });
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total-carrito");

  if (!lista || !total) return;

  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.textContent = "Tu carrito está vacío.";
  }

  carrito.forEach((item, indice) => {
    const fila = document.createElement("div");
    fila.className = "item-carrito";

    const descripcion = document.createElement("span");
    descripcion.textContent =
      `${item.nombre} x ${item.cantidad} - ` +
      formatoDinero(item.precio * item.cantidad);

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";

    eliminar.addEventListener("click", () => {
      carrito.splice(indice, 1);
      mostrarCarrito();
    });

    fila.append(descripcion, eliminar);
    lista.appendChild(fila);
  });

  const importe = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  total.textContent = formatoDinero(importe);
}

function agregarProducto(codigo) {
  const producto = productos[codigo];

  if (!producto) return;

  const existente = carrito.find(
    item => item.codigo === codigo
  );

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      codigo,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  }

  mostrarCarrito();
}

function obtenerPedidos() {
  return JSON.parse(
    localStorage.getItem("marnatura_pedidos") || "[]"
  );
}

function registrarPedido(evento) {
  evento.preventDefault();

  if (carrito.length === 0) {
    alert("Agrega al menos un producto.");
    return;
  }

  const nombre = document
    .getElementById("nombreCliente").value.trim();

  const metodo = document
    .getElementById("metodoPago").value;

  if (!nombre || !metodo) {
    alert("Completa los datos del pedido.");
    return;
  }

  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  const pedidos = obtenerPedidos();

  const pedido = {
    folio: "MAR-" + Date.now(),
    cliente: nombre,
    productos: carrito.map(item => ({ ...item })),
    total,
    metodoPago: metodo,
    estadoPago: "Pendiente",
    estadoPedido: "Recibido",
    fecha: new Date().toLocaleString("es-MX")
  };

  try {
    pedidos.push(pedido);

    localStorage.setItem(
      "marnatura_pedidos",
      JSON.stringify(pedidos)
    );

    document.getElementById(
      "confirmacionPedido"
    ).textContent =
      "Pedido registrado. Folio: " + pedido.folio +
      ". Pago pendiente de confirmación.";

    carrito = [];
    mostrarCarrito();

    document.getElementById("formularioPedido").reset();

  } catch (error) {
    alert("No fue posible guardar el pedido.");
  }
}

document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll("[data-agregar]")
    .forEach(boton => {
      boton.addEventListener("click", () => {
        agregarProducto(boton.dataset.agregar);
      });
    });

  const formulario = document.getElementById(
    "formularioPedido"
  );

  if (formulario) {
    formulario.addEventListener(
      "submit",
      registrarPedido
    );
  }

  mostrarCarrito();
});

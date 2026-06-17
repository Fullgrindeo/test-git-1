// Referencias al DOM
const inputNombre   = document.getElementById("inputNombre");
const inputCantidad = document.getElementById("inputCantidad");
const inputPrecio   = document.getElementById("inputPrecio");
const boton         = document.getElementById("btnAgregar");
const items         = document.getElementById("items");
const checkIVA      = document.getElementById("checkIVA");
const btnModo       = document.getElementById("btnModo");

// Array donde guardamos los artículos
let articulos = [];

// ── Evento del botón agregar ──
boton.addEventListener("click", agregarArticulo);

// ── Evento del checkbox IVA ──
checkIVA.addEventListener("change", calcularTotales);

// ── Evento del botón modo oscuro ──
// Alterna la clase "oscuro" en el body (los estilos están en styles.css)
btnModo.addEventListener("click", function() {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        btnModo.textContent = "☀️ Modo Claro";
    } else {
        btnModo.textContent = "🌙 Modo Oscuro";
    }
});

// ── Agrega un artículo a la lista ──
function agregarArticulo() {
    const nombre   = inputNombre.value.trim();
    const cantidad = parseInt(inputCantidad.value);
    const precio   = parseFloat(inputPrecio.value);

    if (nombre === "") {
        alert("Ingresa el nombre del artículo");
        return;
    }

    articulos.push({ nombre, cantidad, precio });

    inputNombre.value   = "";
    inputCantidad.value = "1";
    inputPrecio.value   = "0";

    renderizarTabla();
    calcularTotales();
}

// ── Dibuja las filas de la tabla desde el array ──
function renderizarTabla() {
    items.innerHTML = "";

    for (let i = 0; i < articulos.length; i++) {
        const a        = articulos[i];
        const subtotal = a.cantidad * a.precio;

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${a.nombre}</td>
            <td>${a.cantidad}</td>
            <td>${a.precio}</td>
            <td>${subtotal}</td>
            <td><button onclick="eliminarArticulo(${i})">Eliminar</button></td>
        `;
        items.appendChild(fila);
    }
}

// ── Elimina un artículo por su posición en el array ──
function eliminarArticulo(indice) {
    if (confirm("¿Eliminar este artículo?")) {
        articulos.splice(indice, 1);
        renderizarTabla();
        calcularTotales();
    }
}

// ── Calcula y muestra subtotal, IVA y total ──
function calcularTotales() {
    let subtotal = 0;

    for (let i = 0; i < articulos.length; i++) {
        subtotal += articulos[i].cantidad * articulos[i].precio;
    }

    const iva   = checkIVA.checked ? subtotal * 0.19 : 0;
    const total = subtotal + iva;

    document.getElementById("subtotal").textContent = subtotal;
    document.getElementById("iva").textContent      = iva;
    document.getElementById("total").textContent    = total;
}

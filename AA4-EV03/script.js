// Datos de los productos (los 6 del mockup)
const productos = [
  { id: 1, tono: "Verde Bosque", marca: "Pinturas Lab", categoria: "Exterior", color: "#1e5a3c", precio: 100000, desc: "Pintura lavable para exteriores tipo 1" },
  { id: 2, tono: "Vinotinto", marca: "Pinturas Lab", categoria: "Pintura de aceite", color: "#7b1e3a", precio: 85000, desc: "Pintura de aceite lavable para interiores tipo 2" },
  { id: 3, tono: "Gris Oscuro", marca: "Pinturas Lab", categoria: "Interior", color: "#5d6d7e", precio: 50000, desc: "Pintura no lavable para interiores tipo 3" },
  { id: 4, tono: "Blanco", marca: "Pinturas Lab", categoria: "Madera", color: "#ecf0f1", precio: 130000, desc: "Pintura acrílica para tráfico y pisos de secado rápido" },
  { id: 5, tono: "Azul Noche", marca: "Pinturas Lab", categoria: "Exterior", color: "#1e3264", precio: 145000, desc: "Pintura súper lavable para exteriores tipo 1" },
  { id: 6, tono: "Crema", marca: "Pinturas Lab", categoria: "Estuco", color: "#d9b99b", precio: 105000, desc: "Pintura para fachadas tipo 2" }
];

let carrito = [];
let favoritos = [];
const $ = (id) => document.getElementById(id);
const moneda = (n) => "$" + n.toLocaleString("es-CO");

// Imagen de tarrito de pintura (SVG generado)
function imagenTarro(color, tono) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'>" +
    "<rect width='200' height='160' fill='#fdf1e4'/>" +
    "<path d='M60 38 Q100 6 140 38' fill='none' stroke='#888' stroke-width='3'/>" +
    "<rect x='48' y='38' width='104' height='12' rx='4' fill='#c8c8c8'/>" +
    "<rect x='52' y='49' width='96' height='90' rx='6' fill='#333'/>" +
    "<rect x='62' y='60' width='76' height='50' rx='4' fill='white'/>" +
    "<text x='100' y='76' font-size='9' font-family='Arial' font-weight='bold' fill='#7b1e3a' text-anchor='middle'>Pinturas Lab</text>" +
    "<text x='100' y='94' font-size='10' font-family='Arial' fill='#333' text-anchor='middle'>" + tono + "</text>" +
    "<rect x='62' y='116' width='76' height='10' rx='3' fill='" + color + "' stroke='#999' stroke-width='0.5'/></svg>";
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// Leer lo que el usuario marcó en los filtros
function valoresMarcados(nombre) {
  return Array.from(document.querySelectorAll('input[name="' + nombre + '"]:checked')).map((i) => i.value);
}

// Catálogo con filtros de categoría, marca y precio
function mostrarProductos() {
  const categorias = valoresMarcados("categoria");
  const rangos = valoresMarcados("precio").map((r) => r.split("-").map(Number));
  const marca = $("marca").value;

  const lista = productos.filter((p) =>
    (categorias.length === 0 || categorias.includes(p.categoria)) &&
    (marca === "todas" || p.marca === marca) &&
    (rangos.length === 0 || rangos.some(([min, max]) => p.precio >= min && p.precio <= max))
  );

  $("productos").innerHTML = lista.map((p) =>
    `<article class="tarjeta">
       <button class="fav" data-fav="${p.id}" aria-label="Marcar favorito">${favoritos.includes(p.id) ? "♥" : "♡"}</button>
       <div class="fila">
         <img src="${imagenTarro(p.color, p.tono)}" alt="Tarro de pintura color ${p.tono}">
         <div class="info">
           <h3>Pintura Lab</h3>
           <p class="color">Color: ${p.tono}</p>
           <p class="desc">${p.desc}</p>
         </div>
       </div>
       <p class="precio">${moneda(p.precio)}</p>
       <button class="boton" data-id="${p.id}">Agregar al carrito</button>
     </article>`).join("");

  $("resultado").textContent = lista.length + (lista.length === 1 ? " producto" : " productos");
  $("sin-resultados").hidden = lista.length > 0;
}

// Carrito de compras
function agregar(id) {
  const item = carrito.find((c) => c.id === id);
  if (item) { item.cantidad++; }
  else { carrito.push({ ...productos.find((p) => p.id === id), cantidad: 1 }); }
  mostrarCarrito();
}

function quitar(id) {
  carrito = carrito.filter((c) => c.id !== id);
  mostrarCarrito();
}

function mostrarCarrito() {
  const vacio = carrito.length === 0;
  $("carrito-vacio").hidden = !vacio;
  $("tabla-carrito").hidden = vacio;
  $("vaciar").hidden = vacio;
  $("tabla-carrito").querySelector("tbody").innerHTML = carrito.map((c) =>
    `<tr>
       <td>Pintura Lab - ${c.tono}</td>
       <td>${c.cantidad}</td>
       <td>${moneda(c.precio * c.cantidad)}</td>
       <td><button class="quitar" data-quitar="${c.id}" aria-label="Quitar ${c.tono}">✖</button></td>
     </tr>`).join("");
  $("total").textContent = moneda(carrito.reduce((s, c) => s + c.precio * c.cantidad, 0));
  $("contador").textContent = carrito.reduce((s, c) => s + c.cantidad, 0);
}

// Favoritos (corazón)
function alternarFavorito(id) {
  if (favoritos.includes(id)) { favoritos = favoritos.filter((f) => f !== id); }
  else { favoritos.push(id); }
  mostrarProductos();
}

// Validación del formulario de contacto
function validarContacto(e) {
  e.preventDefault();
  const nombre = $("nombre").value.trim();
  const correo = $("correo").value.trim();
  const mensaje = $("mensaje").value.trim();

  $("error-nombre").textContent = nombre.length < 3 ? "Escribe tu nombre (mínimo 3 letras)." : "";
  $("error-correo").textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ? "" : "Escribe un correo válido.";
  $("error-mensaje").textContent = mensaje.length < 10 ? "El mensaje debe tener mínimo 10 caracteres." : "";

  const valido = !document.querySelector(".error:not(:empty)");
  $("exito").hidden = !valido;
  if (valido) { $("form-contacto").reset(); }
}

// Eventos
$("form-filtros").addEventListener("submit", (e) => { e.preventDefault(); mostrarProductos(); });
$("form-filtros").addEventListener("change", mostrarProductos);
$("limpiar").addEventListener("click", () => { $("form-filtros").reset(); mostrarProductos(); });
$("productos").addEventListener("click", (e) => {
  if (e.target.dataset.id) { agregar(Number(e.target.dataset.id)); }
  if (e.target.dataset.fav) { alternarFavorito(Number(e.target.dataset.fav)); }
});
$("tabla-carrito").addEventListener("click", (e) => {
  if (e.target.dataset.quitar) { quitar(Number(e.target.dataset.quitar)); }
});
$("vaciar").addEventListener("click", () => { carrito = []; mostrarCarrito(); });
$("form-contacto").addEventListener("submit", validarContacto);
$("btn-menu").addEventListener("click", () => $("menu").classList.toggle("abierto"));
$("menu").addEventListener("click", () => $("menu").classList.remove("abierto"));

mostrarProductos();
mostrarCarrito();

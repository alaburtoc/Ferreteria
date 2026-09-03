// ==========================================
// PRODUCTOS - FERRETERÍA LOS MAESTROS
// ==========================================


// ------------------------------------------
// 1. ARRAY DE PRODUCTOS
// ------------------------------------------

const productos = [
    {
        id: 1,
        nombre: "Martillo Carpintero Bauker",
        precio: 8500,
        stock: 20,
        categoria: "Herramientas manuales",
        imagen: "img/martillocarpintero.png"
    },

    {
        id: 2,
        nombre: "Set 6 Destornilladores",
        precio: 12990,
        stock: 12,
        categoria: "Herramientas manuales",
        imagen: "img/destornilladores.png"
    },

    {
        id: 3,
        nombre: "Serrucho Profesional",
        precio: 15490,
        stock: 9,
        categoria: "Herramientas manuales",
        imagen: "img/serrucho.png"
    },

    {
        id: 4,
        nombre: "Llave Ajustable 12 pulgadas",
        precio: 9990,
        stock: 15,
        categoria: "Herramientas manuales",
        imagen: "img/llaveajustable.png"
    },

    {
        id: 5,
        nombre: "Taladro Percutor Eléctrico 13 mm 900 W",
        precio: 47990,
        stock: 10,
        categoria: "Herramientas eléctricas",
        imagen: "img/taladro.png"
    },

    {
        id: 6,
        nombre: "Set de Herramientas",
        precio: 29990,
        stock: 8,
        categoria: "Herramientas manuales",
        imagen: "img/setherramientas.png"
    },

    {
        id: 7,
        nombre: "Caja Organizadora",
        precio: 25000,
        stock: 6,
        categoria: "Organización",
        imagen: "img/caja.png"
    }
];



// ------------------------------------------
// 2. OBTENER ELEMENTOS DEL HTML
// ------------------------------------------

const contenedorProductos =
    document.querySelector("#contenedorProductos");

const buscador =
    document.querySelector("#buscador");

const categoria =
    document.querySelector("#categoria");

const cantidadCarrito =
    document.querySelector("#cantidadCarrito");



// ------------------------------------------
// 3. CARGAR CARRITO DESDE LOCALSTORAGE
// ------------------------------------------

let carrito =
    JSON.parse(localStorage.getItem("carrito")) || [];



// ------------------------------------------
// 4. MOSTRAR PRODUCTOS EN PANTALLA
// ------------------------------------------

function mostrarProductos(listaProductos) {

    // Primero limpiamos el contenedor
    contenedorProductos.innerHTML = "";


    // Recorremos cada producto del array
    listaProductos.forEach(producto => {

        contenedorProductos.innerHTML += `
            <article class="producto-card">

                <div class="producto-img">
                    <img
                        src="${producto.imagen}"
                        alt="${producto.nombre}"
                    >
                </div>

                <h2>
                    ${producto.nombre}
                </h2>

                <p class="precio">
                    $${producto.precio.toLocaleString("es-CL")}
                </p>

                <p>
                    Stock: ${producto.stock}
                </p>

                <button
                    class="btn-agregar"
                    data-id="${producto.id}"
                    ${producto.stock === 0 ? "disabled" : ""}
                >
                    Agregar al carrito
                </button>

            </article>
        `;
    });

}



// ------------------------------------------
// 5. FILTRAR PRODUCTOS
// ------------------------------------------

function filtrarProductos() {

    const textoBuscado =
        buscador.value.toLowerCase().trim();

    const categoriaSeleccionada =
        categoria.value;


    const productosFiltrados =
        productos.filter(producto => {

            // Revisamos si coincide el nombre
            const coincideNombre =
                producto.nombre
                    .toLowerCase()
                    .includes(textoBuscado);


            // Revisamos si coincide la categoría
            const coincideCategoria =
                categoriaSeleccionada === "todos" ||
                producto.categoria === categoriaSeleccionada;


            return coincideNombre && coincideCategoria;

        });


    // Mostramos solamente los productos encontrados
    mostrarProductos(productosFiltrados);

}



// ------------------------------------------
// 6. EVENTO DEL BUSCADOR
// ------------------------------------------

buscador.addEventListener("input", function () {

    filtrarProductos();

});



// ------------------------------------------
// 7. EVENTO DEL SELECT DE CATEGORÍAS
// ------------------------------------------

categoria.addEventListener("change", function () {

    filtrarProductos();

});



// ------------------------------------------
// 8. ESCUCHAR BOTONES "AGREGAR AL CARRITO"
// ------------------------------------------

contenedorProductos.addEventListener(
    "click",
    function (event) {

        // Revisamos si se hizo clic en el botón
        if (
            event.target.classList.contains("btn-agregar")
        ) {

            // Obtenemos el id del producto
            const id =
                Number(event.target.dataset.id);


            // Llamamos la función del carrito
            agregarAlCarrito(id);

        }

    }
);



// ------------------------------------------
// 9. AGREGAR PRODUCTO AL CARRITO
// ------------------------------------------

function agregarAlCarrito(id) {

    // Buscar el producto según su id
    const producto =
        productos.find(producto => producto.id === id);


    // Si no existe, terminamos
    if (!producto) {
        return;
    }


    // Revisar si ya está agregado al carrito
    const productoEnCarrito =
        carrito.find(item => item.id === id);


    if (productoEnCarrito) {

        // Revisar que no supere el stock disponible
        if (productoEnCarrito.cantidad < producto.stock) {

            productoEnCarrito.cantidad++;

        } else {

            alert("No hay más stock disponible de este producto.");

            return;

        }

    } else {

        // Si no estaba en el carrito, lo agregamos
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });

    }


    // Guardar carrito
    guardarCarrito();


    // Actualizar número del carrito
    actualizarCantidadCarrito();


    alert(
        producto.nombre + " fue agregado al carrito."
    );

}



// ------------------------------------------
// 10. GUARDAR CARRITO EN LOCALSTORAGE
// ------------------------------------------

function guardarCarrito() {

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

}



// ------------------------------------------
// 11. ACTUALIZAR CONTADOR DEL CARRITO
// ------------------------------------------

function actualizarCantidadCarrito() {

    const cantidadTotal =
        carrito.reduce(
            function (total, producto) {

                return total + producto.cantidad;

            },
            0
        );


    cantidadCarrito.textContent =
        cantidadTotal;

}



// ------------------------------------------
// 12. MOSTRAR LOS PRODUCTOS AL CARGAR LA PÁGINA
// ------------------------------------------

mostrarProductos(productos);


// Mostrar también la cantidad guardada del carrito
actualizarCantidadCarrito();

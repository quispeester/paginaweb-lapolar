const contenedorProductos = document.getElementById("productos");
const buscador = document.getElementById("buscador");


function mostrarProductos(lista){

    if(!contenedorProductos){
        return;
    }


    contenedorProductos.innerHTML = "";


    if(lista.length === 0){

        contenedorProductos.innerHTML = `
            <div class="producto">
                <div class="producto-contenido">
                    <h3>No se encontraron productos</h3>
                    <p>Prueba con otra búsqueda.</p>
                </div>
            </div>
        `;

        return;
    }


    lista.forEach(producto=>{


        const tarjeta = document.createElement("div");

        tarjeta.className = "producto";


        tarjeta.innerHTML = `

            <img 
            src="${producto.imagen}"
            alt="${producto.nombre}"
            loading="lazy"
            onerror="this.onerror=null;this.src='img/productos/default.jpg';"
            >


            <div class="producto-contenido">

                <h3>
                    ${producto.nombre}
                </h3>


                <p class="categoria">
                    ${producto.categoria}
                </p>


                <p class="precio">
                    ${producto.precio} Bs.
                </p>


                <button 
                class="btn"
                onclick="agregarCarrito(${producto.id})">
                    Agregar al carrito
                </button>

            </div>

        `;


        contenedorProductos.appendChild(tarjeta);


    });


}



function filtrarCategoria(categoria){


    if(categoria === "Todos"){

        mostrarProductos(productos);

        return;

    }


    const resultado = productos.filter(producto=>

        producto.categoria === categoria

    );


    mostrarProductos(resultado);


}




function buscarProducto(){


    const texto = buscador.value.toLowerCase();


    const resultado = productos.filter(producto=>

        producto.nombre
        .toLowerCase()
        .includes(texto)

    );


    mostrarProductos(resultado);


}



function ordenarProductos(tipo){


    let lista = [...productos];


    if(tipo === "menor"){

        lista.sort((a,b)=>
            a.precio-b.precio
        );

    }


    if(tipo === "mayor"){

        lista.sort((a,b)=>
            b.precio-a.precio
        );

    }


    if(tipo === "az"){

        lista.sort((a,b)=>

            a.nombre.localeCompare(
                b.nombre
            )

        );

    }


    mostrarProductos(lista);


}



if(buscador){

    buscador.addEventListener(
        "input",
        buscarProducto
    );

}



document.addEventListener(
"DOMContentLoaded",
()=>{

    mostrarProductos(productos);

});
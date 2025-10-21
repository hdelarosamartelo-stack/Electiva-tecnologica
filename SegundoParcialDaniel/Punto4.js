const IVA = 0.19; 

let productos = [];
let continuar = true;

while (continuar) {
    let precio, cantidad;

    do {
        precio = parseFloat(prompt("Ingresar precio del producto:"));
        if (isNaN(precio) || precio <= 0) {
            alert("Error. El precio tiene que ser un numero entero positivo.");
        }
    } while (isNaN(precio) || precio <= 0);

    do {
        cantidad = parseInt(prompt("Ingresar cantidad de unidades:"));
        if (isNaN(cantidad) || cantidad <= 0) {
            alert("Error. La cantidad tiene que ser un número entero positivo.");
        }
    } while (isNaN(cantidad) || cantidad <= 0);

    let totalParcial = precio * cantidad;

    productos.push({
        precio: precio,
        cantidad: cantidad,
        totalParcial: totalParcial
    });

    let respuesta = prompt("¿Desea ingresar otro producto? (s/n):").toLowerCase();
    if (respuesta !== 's') {
        continuar = false;
    }
}

let subtotal = 0;
console.log("Resumen Total:");
productos.forEach((producto, index) => {
    console.log(`Producto ${index + 1}: Precio = $${producto.precio.toFixed(2)}, Cantidad = ${producto.cantidad}, Total Parcial = $${producto.totalParcial.toFixed(2)}`);
    subtotal += producto.totalParcial;
});

let iva = subtotal * IVA;
let totalPagar = subtotal + iva;

console.log(`\nSubtotal: $${subtotal.toFixed(2)}`);
console.log(`IVA (19%): $${iva.toFixed(2)}`);
console.log(`Total para pagar: $${totalPagar.toFixed(2)}`);

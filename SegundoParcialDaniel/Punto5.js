let inventario = [];

function actualizarStatus(stock) {
  return stock > 0 ? "Disponible" : "Agotado";
}

function agregarProductos(codigo, nombre, precio, stock) {
 
  const existe = inventario.some(producto => producto.codigo === codigo);
  if (existe) {
    console.log(`Ya existe un mismo producto con el código ${codigo}.`);
    return;
  }

  const nuevoProducto = {
    codigo,
    nombre,
    precio,
    stock,
    estado: actualizarStatus(stock)
  };

  inventario.push(nuevoProducto);
  console.log(`Producto "${nombre}" fue agregado.`);
}

function actualizarStock(codigo, nuevoStock) {
  const producto = inventario.find(producto => producto.codigo === codigo);

  if (!producto) {
    console.log(`No se pudo hallar un producto con el código ${codigo}.`);
    return;
  }

  producto.stock = nuevoStock;
  producto.estado = actualizarStatus(nuevoStock);

  console.log(`Stock del producto "${producto.nombre}" actualizar a ${nuevoStock}.`);
}

function listarProductos() {
  if (inventario.length === 0) {
    console.log("No se encuentran productos en el inventorio.");
    return;
  }

  const listaOrdenada = [...inventario].sort((a, b) => a.nombre.localeCompare(b.nombre));

  console.log("Lista de productos:");
  listaOrdenada.forEach(producto => {
    console.log(`Código: ${producto.codigo} | Nombre: ${producto.nombre} | Precio: $${producto.precio} | Stock: ${producto.stock} | Estado: ${producto.estado}`);
  });
}

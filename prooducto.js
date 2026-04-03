//////////EJERCICIO 2.1
////////////// Clase Producto
class Producto {
  constructor(nombre, precio, categoria) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
  }

  calcularTotal() {
    let iva = this.precio * 0.19;
    let total = this.precio + iva;
    return total;
  }

  aplicarDescuento(porcentaje) {
    let descuento = (this.precio * porcentaje) / 100;
    let nuevoPrecio = this.precio - descuento;
    return nuevoPrecio;
  }

  resumen() {
    return "Nombre: " + this.nombre + ", Categoria: " + this.categoria + ", Precio base: $" + this.precio;
  }

  tarjeta() {
    let precioConIVA = this.calcularTotal();
    return "Producto: " + this.nombre + " | Categoria: " + this.categoria + " | Precio con IVA: $" + precioConIVA;
  }
}

let producto1 = new Producto("Panal De  Huevos", 18000, "Canasta Familiar");
let producto2 = new Producto("Proteina Bi Pro", 140000, "Deporte");

console.log(producto1.tarjeta());
console.log(producto2.tarjeta());

console.log("Total con IVA producto1:", producto1.calcularTotal());
console.log("Total con IVA producto2:", producto2.calcularTotal());

let precioDescuento1 = producto1.aplicarDescuento(5); // 5% de descuento
let precioDescuento2 = producto2.aplicarDescuento(10); // 10% de descuento

console.log("Precio con descuento producto1:", precioDescuento1);
console.log("Precio con descuento producto2:", precioDescuento2);

console.log("Precio original producto1:", producto1.precio);
console.log("Precio original producto2:", producto2.precio);

////////////////////////Ejercicio 2.2

// Clase ProductoDigital 
class ProductoDigital extends Producto {
  constructor(nombre, precio, licencia) {
    super(nombre, precio, "Digital");
    this.licencia = licencia;
  }

  calcularTotal() {
    return this.precio;
  }

  
  tarjeta() {
    return "Producto Digital: " + this.nombre + " | Licencia: " + this.licencia + " | Precio: $" + this.precio;
  }
}



let productoDigital = new ProductoDigital("Curso de JavaScript y Python", 7000000, "de por vida");


console.log(productoDigital.tarjeta());


console.log("Total sin IVA producto digital:", productoDigital.calcularTotal());


console.log("Comparación de tarjetas:");
console.log("Normal ->", producto1.tarjeta());
console.log("Digital ->", productoDigital.tarjeta());

///EJERCICIO 2.3
export { Producto, ProductoDigital };
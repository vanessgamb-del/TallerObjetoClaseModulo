
//EJERCICIO 1.1
// Clase Usuario
class Usuario {
  constructor(nombre, email, rol = "cliente") {
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
    this.activo = true; // siempre empieza en true
  }

  saludo() {
    return "Hola, soy " + this.nombre + " y mi rol es " + this.rol;
  }

  desactivar() {
    this.activo = false;
    return "El usuario " + this.nombre + " fue desactivado.";
  }

  resumen() {
    let estado = this.activo ? "activa" : "inactiva";
    return "Nombre: " + this.nombre + ", Email: " + this.email + ", Rol: " + this.rol + ", Cuenta: " + estado;
  }
}


let usuario1 = new Usuario("Vanessa", "vane@gmail.com", "Admin");
let usuario2 = new Usuario("Hannes", "haness@gmail.com"); // 

// Los métodos
console.log(usuario1.saludo());
console.log(usuario1.resumen());

console.log(usuario2.saludo());
console.log(usuario2.resumen());


console.log(usuario1.desactivar());
console.log(usuario1.resumen());

//EJERCICIO 1.2 Clase extendida UsuarioVIP
class UsuarioVIP extends Usuario {
  constructor(nombre, email, membresia) {
    // Llamamos al constructor del padre con el rol fijo "cliente VIP"
    super(nombre, email, "cliente VIP");
    this.membresia = membresia;
  }

  // Sobrescribimos el método saludo
  saludo() {
    return super.saludo() + " y tengo una membresía " + this.membresia;
  }

  beneficios() {
    if (this.membresia === "Gold") {
      return "Tienes acceso a descuentos y soporte prioritario.";
    } else if (this.membresia === "Platinum") {
      return "Tienes beneficios exclusivos, soporte 24/7 y eventos especiales.";
    } else {
      return "Membresía básica, con algunos beneficios.";
    }
  }
}

// Crear instancia de UsuarioVIP
let usuarioVip1 = new UsuarioVIP("Hanna", "hanna@gmail.com", "Gold");

console.log(usuarioVip1.saludo());       // saludo sobrescrito
console.log(usuarioVip1.resumen());      // heredado de Usuario
console.log(usuarioVip1.beneficios());   // método nuevo

console.log(usuarioVip1.desactivar());   // heredado de Usuario
console.log(usuarioVip1.resumen());      // muestra que fue desactivado

//EJERCICIO 1.3 Exportar clases para que otros archivos puedan usarlas
export { Usuario, UsuarioVIP };
// Ejercicio 9 - Sistema de reservas turísticas

// ---------- CLASE PADRE ----------
class Reserva {
    // ENCAPSULAMIENTO: datos privados con #
    #codigo
    #cliente
    #fecha
    #precio
    #cancelada = false

    constructor(codigo, cliente, fecha, precio) {
        if (precio <= 0) {
            throw new Error("El precio debe ser mayor que cero")
        }
        let f = new Date(fecha)
        if (isNaN(f.getTime())) {
            throw new Error("La fecha " + fecha + " no es válida")
        }
        if (f < new Date()) {
            throw new Error("La fecha " + fecha + " ya pasó")
        }
        this.#codigo = codigo
        this.#cliente = cliente
        this.#fecha = fecha
        this.#precio = precio
    }

    get codigo() { return this.#codigo }
    get cliente() { return this.#cliente }
    get fecha() { return this.#fecha }
    get precio() { return this.#precio }
    get cancelada() { return this.#cancelada }

    cancelar() {
        if (this.#cancelada) {
            throw new Error("La reserva " + this.#codigo + " ya está cancelada")
        }
        this.#cancelada = true
        return this.calcularCosto() * this.porcentajeReembolso()
    }

    // POLIMORFISMO: el costo y las condiciones de cancelación cambian según el tipo
    calcularCosto() { return this.#precio }
    porcentajeReembolso() { return 0 }
    condicionCancelacion() { return "Sin condiciones" }
    tipo() { return "Reserva" }
}

// ---------- HERENCIA: clases hijas ----------
class ReservaHabitacion extends Reserva {
    #noches

    constructor(codigo, cliente, fecha, precio, noches) {
        super(codigo, cliente, fecha, precio)
        this.#noches = noches
    }

    // Precio por noche multiplicado por las noches
    calcularCosto() { return this.precio * this.#noches }
    porcentajeReembolso() { return 1 }
    condicionCancelacion() { return "Cancelación gratuita, reembolso del 100%" }
    tipo() { return "Habitación" }
}

class ReservaRecorrido extends Reserva {
    #personas

    constructor(codigo, cliente, fecha, precio, personas) {
        super(codigo, cliente, fecha, precio)
        this.#personas = personas
    }

    // Precio por persona multiplicado por las personas
    calcularCosto() { return this.precio * this.#personas }
    porcentajeReembolso() { return 0.5 }
    condicionCancelacion() { return "Al cancelar se reembolsa solo el 50%" }
    tipo() { return "Recorrido" }
}

// ---------- ARREGLO: reservas de la agencia ----------
class Agencia {
    #cupos
    #reservas = []

    constructor(cupos) {
        this.#cupos = cupos
    }

    reservasActivas() {
        let contador = 0
        for (let i = 0; i < this.#reservas.length; i++) {
            if (!this.#reservas[i].cancelada) {
                contador = contador + 1
            }
        }
        return contador
    }

    reservar(reserva) {
        for (let i = 0; i < this.#reservas.length; i++) {
            if (this.#reservas[i].codigo === reserva.codigo) {
                throw new Error("La reserva " + reserva.codigo + " ya existe")
            }
        }
        if (this.reservasActivas() >= this.#cupos) {
            throw new Error("No hay cupos disponibles")
        }
        this.#reservas.push(reserva)
    }

    cancelarReserva(codigo) {
        for (let i = 0; i < this.#reservas.length; i++) {
            if (this.#reservas[i].codigo === codigo) {
                return this.#reservas[i].cancelar()
            }
        }
        throw new Error("La reserva " + codigo + " no existe")
    }

    mostrarDisponibles() {
        for (let i = 0; i < this.#reservas.length; i++) {
            let r = this.#reservas[i]
            if (!r.cancelada) {
                console.log(r.tipo() + " | " + r.codigo + " | " + r.cliente + " | " + r.fecha + " | costo: " + r.calcularCosto())
            }
        }
        console.log("Cupos libres: " + (this.#cupos - this.reservasActivas()))
    }
}

// ============ PRUEBAS ============
let agencia = new Agencia(2)
let hotel = new ReservaHabitacion("R1", "Ana", "2030-05-10", 150000, 2)
let tour = new ReservaRecorrido("R2", "Luis", "2030-06-01", 80000, 3)

console.log("--- Caso válido ---")
agencia.reservar(hotel)
agencia.reservar(tour)
agencia.mostrarDisponibles()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log(hotel.tipo() + " -> costo: " + hotel.calcularCosto() + " | " + hotel.condicionCancelacion())
console.log(tour.tipo() + " -> costo: " + tour.calcularCosto() + " | " + tour.condicionCancelacion())

console.log("--- Casos de error ---")
try {
    agencia.reservar(new ReservaRecorrido("R3", "Pedro", "2030-07-01", 80000, 1))
} catch (error) {
    console.log("Cupos agotados -> " + error.message)
}

try {
    agencia.reservar(new ReservaRecorrido("R2", "Pedro", "2030-07-01", 80000, 1))
} catch (error) {
    console.log("Reserva duplicada -> " + error.message)
}

try {
    new ReservaHabitacion("R4", "Pedro", "2020-01-01", 150000, 1)
} catch (error) {
    console.log("Fecha pasada -> " + error.message)
}

try {
    new ReservaHabitacion("R5", "Pedro", "2030-07-01", 0, 1)
} catch (error) {
    console.log("Precio inválido -> " + error.message)
}

try {
    agencia.cancelarReserva("R9")
} catch (error) {
    console.log("Cancelación inexistente -> " + error.message)
}

console.log("--- Cancelación ---")
console.log("Reembolso de la habitación R1 (esperado 300000): " + agencia.cancelarReserva("R1"))
agencia.mostrarDisponibles()
try {
    agencia.cancelarReserva("R1")
} catch (error) {
    console.log("Cancelar dos veces -> " + error.message)
}

console.log("--- Encapsulamiento ---")
tour.precio = 1 // se ignora
console.log("Precio después de intentar cambiarlo directamente:", tour.precio)

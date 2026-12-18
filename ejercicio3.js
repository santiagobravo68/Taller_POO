// Ejercicio 3 - Sistema de transporte

// ---------- CLASE PADRE ----------
class Vehiculo {
    // ENCAPSULAMIENTO: datos privados con #
    #placa
    #capacidad
    #estado

    constructor(placa, capacidad) {
        if (capacidad <= 0) {
            throw new Error("La capacidad debe ser mayor que cero")
        }
        this.#placa = placa
        this.#capacidad = capacidad
        this.#estado = "disponible"
    }

    get placa() { return this.#placa }
    get capacidad() { return this.#capacidad }
    get estado() { return this.#estado }

    ocupar() {
        if (this.#estado === "ocupado") {
            throw new Error("El vehículo " + this.#placa + " está ocupado")
        }
        this.#estado = "ocupado"
    }

    liberar() {
        this.#estado = "disponible"
    }

    // POLIMORFISMO: cada vehículo calcula el costo del viaje distinto
    calcularCosto(km) { return 0 }
    tipo() { return "Vehículo" }
}

// ---------- HERENCIA: clases hijas ----------
class Automovil extends Vehiculo {
    calcularCosto(km) { return km * 2000 }
    tipo() { return "Automóvil" }
}

class Motocicleta extends Vehiculo {
    calcularCosto(km) { return km * 1200 }
    tipo() { return "Motocicleta" }
}

class Bicicleta extends Vehiculo {
    calcularCosto(km) { return km * 500 }
    tipo() { return "Bicicleta" }
}

// ---------- ARREGLOS: vehículos y viajes ----------
class Empresa {
    #vehiculos = []
    #viajes = []

    agregarVehiculo(vehiculo) {
        for (let i = 0; i < this.#vehiculos.length; i++) {
            if (this.#vehiculos[i].placa === vehiculo.placa) {
                throw new Error("La placa " + vehiculo.placa + " ya está registrada")
            }
        }
        this.#vehiculos.push(vehiculo)
    }

    buscarVehiculo(placa) {
        for (let i = 0; i < this.#vehiculos.length; i++) {
            if (this.#vehiculos[i].placa === placa) {
                return this.#vehiculos[i]
            }
        }
        throw new Error("El vehículo " + placa + " no existe")
    }

    asignarViaje(placa, km, pasajeros) {
        let vehiculo = this.buscarVehiculo(placa)
        if (km <= 0) {
            throw new Error("Los kilómetros deben ser mayores que cero, el costo no puede ser negativo")
        }
        if (pasajeros > vehiculo.capacidad) {
            throw new Error("Los pasajeros superan la capacidad del vehículo " + placa)
        }
        vehiculo.ocupar()
        let costo = vehiculo.calcularCosto(km)
        this.#viajes.push({ placa: placa, km: km, costo: costo })
        return costo
    }

    finalizarViaje(placa) {
        this.buscarVehiculo(placa).liberar()
    }

    mostrarViajes() {
        for (let i = 0; i < this.#viajes.length; i++) {
            let v = this.#viajes[i]
            console.log("Viaje " + (i + 1) + " | placa: " + v.placa + " | km: " + v.km + " | costo: " + v.costo)
        }
    }
}

// ============ PRUEBAS ============
let empresa = new Empresa()
let carro = new Automovil("ABC123", 4)
let moto = new Motocicleta("XYZ99", 2)
let bici = new Bicicleta("BIC01", 1)
empresa.agregarVehiculo(carro)
empresa.agregarVehiculo(moto)
empresa.agregarVehiculo(bici)

console.log("--- Caso válido ---")
console.log("Estado antes del viaje:", carro.estado)
console.log("Costo del viaje de 10 km en automóvil:", empresa.asignarViaje("ABC123", 10, 3))
console.log("Estado durante el viaje:", carro.estado)
empresa.mostrarViajes()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Automóvil, 10 km:", carro.calcularCosto(10))
console.log("Motocicleta, 10 km:", moto.calcularCosto(10))
console.log("Bicicleta, 10 km:", bici.calcularCosto(10))

console.log("--- Casos de error ---")
try {
    new Automovil("DEF456", 0)
} catch (error) {
    console.log("Capacidad inválida -> " + error.message)
}

try {
    empresa.agregarVehiculo(new Motocicleta("XYZ99", 2))
} catch (error) {
    console.log("Placa repetida -> " + error.message)
}

try {
    empresa.asignarViaje("ABC123", 5, 2)
} catch (error) {
    console.log("Vehículo ocupado -> " + error.message)
}

try {
    empresa.asignarViaje("XYZ99", -5, 1)
} catch (error) {
    console.log("Kilómetros negativos -> " + error.message)
}

try {
    empresa.asignarViaje("XYZ99", 5, 3)
} catch (error) {
    console.log("Pasajeros de más -> " + error.message)
}

console.log("--- Encapsulamiento ---")
carro.estado = "disponible" // se ignora
console.log("Estado después de intentar cambiarlo directamente:", carro.estado)
empresa.finalizarViaje("ABC123")
console.log("Estado después de finalizar el viaje con el método:", carro.estado)

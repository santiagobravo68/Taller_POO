// Ejercicio 8 - Servicios de reparación del hogar

// ---------- CLASE PADRE ----------
class Servicio {
    // ENCAPSULAMIENTO: datos privados con #
    #codigo
    #descripcion
    #tarifaBase

    constructor(codigo, descripcion, tarifaBase) {
        if (tarifaBase < 0) {
            throw new Error("La tarifa base no puede ser negativa")
        }
        this.#codigo = codigo
        this.#descripcion = descripcion
        this.#tarifaBase = tarifaBase
    }

    get codigo() { return this.#codigo }
    get descripcion() { return this.#descripcion }
    get tarifaBase() { return this.#tarifaBase }

    // POLIMORFISMO: el costo se calcula distinto según el tipo de trabajo
    calcularCosto(horas) { return this.#tarifaBase * horas }
    tipo() { return "Servicio" }
}

// ---------- HERENCIA: clases hijas ----------
class Electricidad extends Servicio {
    // Tarifa por hora más 20000 de revisión de seguridad
    calcularCosto(horas) { return this.tarifaBase * horas + 20000 }
    tipo() { return "Electricidad" }
}

class Plomeria extends Servicio {
    // Tarifa por hora más 15000 de materiales
    calcularCosto(horas) { return this.tarifaBase * horas + 15000 }
    tipo() { return "Plomería" }
}

class Mantenimiento extends Servicio {
    // Tarifa por hora más 10000 de visita
    calcularCosto(horas) { return this.tarifaBase * horas + 10000 }
    tipo() { return "Mantenimiento" }
}

// ---------- ARREGLOS: servicios y órdenes ----------
class Taller {
    #servicios = []
    #ordenes = []

    agregarServicio(servicio) {
        this.#servicios.push(servicio)
    }

    buscarServicio(codigo) {
        for (let i = 0; i < this.#servicios.length; i++) {
            if (this.#servicios[i].codigo === codigo) {
                return this.#servicios[i]
            }
        }
        throw new Error("El servicio " + codigo + " no existe")
    }

    crearOrden(codigoOrden, cliente, codigoServicio, horas) {
        if (cliente === undefined || cliente === "") {
            throw new Error("La orden " + codigoOrden + " no tiene cliente")
        }
        // Recorro las órdenes para evitar repetidas
        for (let i = 0; i < this.#ordenes.length; i++) {
            if (this.#ordenes[i].codigoOrden === codigoOrden) {
                throw new Error("La orden " + codigoOrden + " ya está registrada")
            }
        }
        let servicio = this.buscarServicio(codigoServicio)
        let costo = servicio.calcularCosto(horas)
        this.#ordenes.push({ codigoOrden: codigoOrden, cliente: cliente, servicio: servicio.tipo(), costo: costo })
        return costo
    }

    mostrarOrdenes() {
        for (let i = 0; i < this.#ordenes.length; i++) {
            let o = this.#ordenes[i]
            console.log("Orden " + o.codigoOrden + " | " + o.cliente + " | " + o.servicio + " | costo: " + o.costo)
        }
    }
}

// ============ PRUEBAS ============
let taller = new Taller()
let luz = new Electricidad("S1", "Cambio de tomacorrientes", 30000)
let agua = new Plomeria("S2", "Arreglo de fuga", 25000)
let mant = new Mantenimiento("S3", "Pintura de pared", 20000)
taller.agregarServicio(luz)
taller.agregarServicio(agua)
taller.agregarServicio(mant)

console.log("--- Caso válido ---")
console.log("Costo orden O1 (electricidad, 2 horas), esperado 80000: " + taller.crearOrden("O1", "Ana", "S1", 2))
console.log("Costo orden O2 (plomería, 3 horas), esperado 90000: " + taller.crearOrden("O2", "Luis", "S2", 3))
taller.mostrarOrdenes()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Electricidad, 1 hora:", luz.calcularCosto(1))
console.log("Plomería, 1 hora:", agua.calcularCosto(1))
console.log("Mantenimiento, 1 hora:", mant.calcularCosto(1))

console.log("--- Casos de error ---")
try {
    new Plomeria("S9", "Servicio raro", -1000)
} catch (error) {
    console.log("Tarifa negativa -> " + error.message)
}

try {
    taller.crearOrden("O3", "", "S1", 1)
} catch (error) {
    console.log("Orden sin cliente -> " + error.message)
}

try {
    taller.crearOrden("O4", "Pedro", "S99", 1)
} catch (error) {
    console.log("Servicio inexistente -> " + error.message)
}

try {
    taller.crearOrden("O1", "Pedro", "S1", 1)
} catch (error) {
    console.log("Orden repetida -> " + error.message)
}

console.log("--- Encapsulamiento ---")
luz.tarifaBase = 1 // se ignora
console.log("Tarifa después de intentar cambiarla directamente:", luz.tarifaBase)

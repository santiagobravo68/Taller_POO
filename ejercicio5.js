// Ejercicio 5 - Gestión de empleados y nómina

// ---------- CLASE PADRE ----------
class Empleado {
    // ENCAPSULAMIENTO: datos privados con #
    #id
    #nombre
    #valorBase

    constructor(id, nombre, valorBase) {
        if (id === undefined || id === "" || nombre === undefined || nombre === "") {
            throw new Error("Faltan datos: la identificación y el nombre son obligatorios")
        }
        if (valorBase < 0) {
            throw new Error("El salario o la tarifa no puede ser negativo")
        }
        this.#id = id
        this.#nombre = nombre
        this.#valorBase = valorBase
    }

    get id() { return this.#id }
    get nombre() { return this.#nombre }
    get valorBase() { return this.#valorBase }

    // POLIMORFISMO: el pago se calcula distinto según el tipo de vinculación
    calcularPago() { return this.#valorBase }
    tipo() { return "Empleado" }
}

// ---------- HERENCIA: clases hijas ----------
class EmpleadoPlanta extends Empleado {
    // Al salario se le descuenta el 8% (salud y pensión)
    calcularPago() { return this.valorBase - this.valorBase * 0.08 }
    tipo() { return "Planta" }
}

class Contratista extends Empleado {
    #horas

    constructor(id, nombre, tarifa, horas) {
        super(id, nombre, tarifa)
        if (horas <= 0) {
            throw new Error("Las horas trabajadas deben ser mayores que cero")
        }
        this.#horas = horas
    }

    // Se paga la tarifa por hora multiplicada por las horas trabajadas
    calcularPago() { return this.valorBase * this.#horas }
    tipo() { return "Contratista" }
}

// ---------- ARREGLO: nómina ----------
class Nomina {
    #empleados = []

    agregarEmpleado(empleado) {
        for (let i = 0; i < this.#empleados.length; i++) {
            if (this.#empleados[i].id === empleado.id) {
                throw new Error("La identificación " + empleado.id + " ya está registrada")
            }
        }
        this.#empleados.push(empleado)
    }

    mostrarPagos() {
        for (let i = 0; i < this.#empleados.length; i++) {
            let e = this.#empleados[i]
            console.log(e.tipo() + " | " + e.nombre + " | pago: " + e.calcularPago())
        }
    }

    totalNomina() {
        let total = 0
        for (let i = 0; i < this.#empleados.length; i++) {
            total = total + this.#empleados[i].calcularPago()
        }
        return total
    }
}

// ============ PRUEBAS ============
let nomina = new Nomina()
let carlos = new EmpleadoPlanta("101", "Carlos", 2000000)
let marta = new Contratista("202", "Marta", 50000, 40)
nomina.agregarEmpleado(carlos)
nomina.agregarEmpleado(marta)

console.log("--- Caso válido ---")
nomina.mostrarPagos()
console.log("Pago esperado de Carlos: 1840000 | obtenido: " + carlos.calcularPago())
console.log("Pago esperado de Marta: 2000000 | obtenido: " + marta.calcularPago())
console.log("Total de la nómina:", nomina.totalNomina())

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Planta con valor base 1000000:", new EmpleadoPlanta("301", "Prueba", 1000000).calcularPago())
console.log("Contratista con tarifa 1000000 y 1 hora:", new Contratista("302", "Prueba", 1000000, 1).calcularPago())

console.log("--- Casos de error ---")
try {
    new EmpleadoPlanta("303", "Luis", -500000)
} catch (error) {
    console.log("Salario negativo -> " + error.message)
}

try {
    nomina.agregarEmpleado(new EmpleadoPlanta("101", "Otro", 1500000))
} catch (error) {
    console.log("Identificación duplicada -> " + error.message)
}

try {
    new EmpleadoPlanta("304", "", 1500000)
} catch (error) {
    console.log("Datos faltantes -> " + error.message)
}

try {
    new Contratista("305", "Ana", 40000, 0)
} catch (error) {
    console.log("Horas en cero -> " + error.message)
}

console.log("--- Encapsulamiento ---")
carlos.valorBase = 99999999 // se ignora
console.log("Salario después de intentar cambiarlo directamente:", carlos.valorBase)

// Ejercicio 1 - Sistema de cuentas bancarias

class Cuenta {
    // ENCAPSULAMIENTO: datos privados con #
    #numero
    #titular
    #saldo

    constructor(numero, titular, saldo) {
        this.#numero = numero
        this.#titular = titular
        this.#saldo = saldo
    }

    // Getters: solo se pueden consultar desde afuera
    get numero() { return this.#numero }
    get titular() { return this.#titular }
    get saldo() { return this.#saldo }

    consignar(valor) {
        if (valor <= 0) {
            throw new Error("El valor a consignar debe ser mayor que cero")
        }
        this.#saldo = this.#saldo + valor
    }

    retirar(valor) {
        if (valor <= 0) {
            throw new Error("El valor a retirar debe ser mayor que cero")
        }
        // POLIMORFISMO: cada tipo de cuenta tiene su propia regla
        if (valor > this.saldoDisponible()) {
            throw new Error("Retiro no permitido: el máximo es " + this.saldoDisponible())
        }
        this.#saldo = this.#saldo - valor
    }

    saldoDisponible() { return this.#saldo }
    tipo() { return "Cuenta" }
}

// ---------- HERENCIA: clases hijas ----------
class CuentaAhorros extends Cuenta {
    // Debe quedar mínimo 10000 en la cuenta
    saldoDisponible() { return this.saldo - 10000 }
    tipo() { return "Ahorros" }
}

class CuentaCorriente extends Cuenta {
    // Permite sobregiro de hasta 500000
    saldoDisponible() { return this.saldo + 500000 }
    tipo() { return "Corriente" }
}

// ---------- ARREGLO de cuentas ----------
class Banco {
    #cuentas = []

    agregarCuenta(cuenta) {
        // Recorro el arreglo para ver si ya existe una cuenta con ese número
        for (let i = 0; i < this.#cuentas.length; i++) {
            if (this.#cuentas[i].numero === cuenta.numero) {
                throw new Error("La cuenta " + cuenta.numero + " ya existe")
            }
        }
        this.#cuentas.push(cuenta)
    }

    buscarCuenta(numero) {
        // Recorro el arreglo hasta encontrar la cuenta
        for (let i = 0; i < this.#cuentas.length; i++) {
            if (this.#cuentas[i].numero === numero) {
                return this.#cuentas[i]
            }
        }
        throw new Error("La cuenta " + numero + " no existe")
    }

    consultarSaldos() {
        for (let i = 0; i < this.#cuentas.length; i++) {
            let c = this.#cuentas[i]
            console.log(c.tipo() + " | " + c.numero + " | " + c.titular + " | saldo: " + c.saldo)
        }
    }
}

// ============ PRUEBAS ============
let banco = new Banco()
banco.agregarCuenta(new CuentaAhorros("1001", "Ana", 100000))
banco.agregarCuenta(new CuentaCorriente("2001", "Luis", 50000))

console.log("--- Caso válido ---")
let ana = banco.buscarCuenta("1001")
ana.consignar(20000)
ana.retirar(30000)
banco.consultarSaldos()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Disponible en ahorros:", ana.saldoDisponible())
console.log("Disponible en corriente:", banco.buscarCuenta("2001").saldoDisponible())

console.log("--- Casos de error ---")
try {
    ana.consignar(-500)
} catch (error) {
    console.log("Consignar -500 -> " + error.message)
}

try {
    ana.retirar(95000)
} catch (error) {
    console.log("Retirar más del disponible -> " + error.message)
}

try {
    banco.agregarCuenta(new CuentaAhorros("1001", "Otro", 0))
} catch (error) {
    console.log("Cuenta repetida -> " + error.message)
}

try {
    banco.buscarCuenta("9999")
} catch (error) {
    console.log("Cuenta inexistente -> " + error.message)
}

console.log("--- Encapsulamiento ---")
ana.saldo = 99999999 // se ignora
console.log("Saldo después de intentar cambiarlo directamente:", ana.saldo)

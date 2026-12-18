// Ejercicio 7 - Pedidos de un restaurante

// ---------- CLASE PADRE ----------
class ItemMenu {
    // ENCAPSULAMIENTO: datos privados con #
    #nombre
    #precio
    #disponible = true

    constructor(nombre, precio) {
        if (precio < 0) {
            throw new Error("El precio no puede ser negativo")
        }
        this.#nombre = nombre
        this.#precio = precio
    }

    get nombre() { return this.#nombre }
    get precio() { return this.#precio }
    get disponible() { return this.#disponible }

    agotar() {
        this.#disponible = false
    }

    // POLIMORFISMO: el precio final se calcula distinto según la categoría
    calcularPrecioFinal(adicional) { return this.#precio + adicional }
    tipo() { return "Producto" }
}

// ---------- HERENCIA: clases hijas ----------
class Plato extends ItemMenu {
    // Los platos pagan 8% de impuesto al consumo
    calcularPrecioFinal(adicional) {
        return Math.round((this.precio + adicional) * 1.08)
    }
    tipo() { return "Plato" }
}

class Bebida extends ItemMenu {
    // Las bebidas no pagan impuesto
    calcularPrecioFinal(adicional) { return this.precio + adicional }
    tipo() { return "Bebida" }
}

// ---------- ARREGLO: menú del restaurante ----------
class Restaurante {
    #menu = []

    agregarItem(item) {
        this.#menu.push(item)
    }

    buscarItem(nombre) {
        for (let i = 0; i < this.#menu.length; i++) {
            if (this.#menu[i].nombre === nombre) {
                return this.#menu[i]
            }
        }
        throw new Error("El producto " + nombre + " no existe en el menú")
    }
}

// ---------- ARREGLO: pedido de una mesa ----------
class Pedido {
    #mesa
    #lineas = []

    constructor(mesa) {
        this.#mesa = mesa
    }

    agregarProducto(item, cantidad, adicional) {
        if (cantidad <= 0) {
            throw new Error("La cantidad debe ser mayor que cero")
        }
        if (!item.disponible) {
            throw new Error("El producto " + item.nombre + " está agotado")
        }
        let subtotal = item.calcularPrecioFinal(adicional) * cantidad
        this.#lineas.push({ nombre: item.nombre, cantidad: cantidad, subtotal: subtotal })
    }

    calcularTotal() {
        if (this.#lineas.length === 0) {
            throw new Error("El pedido de la mesa " + this.#mesa + " está vacío")
        }
        let total = 0
        for (let i = 0; i < this.#lineas.length; i++) {
            total = total + this.#lineas[i].subtotal
        }
        return total
    }

    mostrar() {
        for (let i = 0; i < this.#lineas.length; i++) {
            let l = this.#lineas[i]
            console.log("Mesa " + this.#mesa + " | " + l.nombre + " x" + l.cantidad + " | subtotal: " + l.subtotal)
        }
    }
}

// ============ PRUEBAS ============
let restaurante = new Restaurante()
let bandeja = new Plato("Bandeja paisa", 30000)
let limonada = new Bebida("Limonada", 8000)
let jugo = new Bebida("Jugo de mora", 6000)
restaurante.agregarItem(bandeja)
restaurante.agregarItem(limonada)
restaurante.agregarItem(jugo)
jugo.agotar()

console.log("--- Caso válido ---")
let pedido = new Pedido(5)
pedido.agregarProducto(restaurante.buscarItem("Bandeja paisa"), 1, 5000)
pedido.agregarProducto(restaurante.buscarItem("Limonada"), 2, 0)
pedido.mostrar()
console.log("Total esperado: 53800 | Total obtenido: " + pedido.calcularTotal())

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Plato de 10000 con adicional de 2000:", new Plato("Prueba", 10000).calcularPrecioFinal(2000))
console.log("Bebida de 10000 con adicional de 2000:", new Bebida("Prueba", 10000).calcularPrecioFinal(2000))

console.log("--- Casos de error ---")
try {
    new Plato("Plato raro", -5000)
} catch (error) {
    console.log("Precio negativo -> " + error.message)
}

try {
    pedido.agregarProducto(jugo, 1, 0)
} catch (error) {
    console.log("Producto agotado -> " + error.message)
}

try {
    pedido.agregarProducto(limonada, 0, 0)
} catch (error) {
    console.log("Cantidad inválida -> " + error.message)
}

try {
    let pedidoVacio = new Pedido(7)
    pedidoVacio.calcularTotal()
} catch (error) {
    console.log("Pedido vacío -> " + error.message)
}

try {
    restaurante.buscarItem("Pizza")
} catch (error) {
    console.log("Producto que no existe -> " + error.message)
}

console.log("--- Encapsulamiento ---")
bandeja.precio = 1 // se ignora
console.log("Precio después de intentar cambiarlo directamente:", bandeja.precio)

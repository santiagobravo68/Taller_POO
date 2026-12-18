// Ejercicio 2 - Tienda y carrito de compras

// ---------- CLASE PADRE ----------
class Producto {
    // ENCAPSULAMIENTO: datos privados con #
    #id
    #nombre
    #precio

    constructor(id, nombre, precio) {
        if (precio < 0) {
            throw new Error("El precio no puede ser negativo")
        }
        this.#id = id
        this.#nombre = nombre
        this.#precio = precio
    }

    get id() { return this.#id }
    get nombre() { return this.#nombre }
    get precio() { return this.#precio }

    // POLIMORFISMO: cada tipo de producto calcula su costo final distinto
    calcularCostoFinal() { return this.#precio }
    tipo() { return "Producto" }
}

// ---------- HERENCIA: clases hijas ----------
class ProductoFisico extends Producto {
    // Se cobra el precio más 5000 de envío
    calcularCostoFinal() { return this.precio + 5000 }
    tipo() { return "Físico" }
}

class ProductoDigital extends Producto {
    // No tiene envío y tiene 10% de descuento
    calcularCostoFinal() { return this.precio - this.precio * 0.1 }
    tipo() { return "Digital" }
}

// ---------- ARREGLO: carrito de compras ----------
class Carrito {
    #items = []

    agregar(producto, cantidad) {
        if (cantidad <= 0) {
            throw new Error("La cantidad debe ser mayor que cero")
        }
        // Recorro el arreglo para ver si el producto ya está en el carrito
        for (let i = 0; i < this.#items.length; i++) {
            if (this.#items[i].producto.id === producto.id) {
                throw new Error("El producto " + producto.nombre + " ya está en el carrito")
            }
        }
        this.#items.push({ producto: producto, cantidad: cantidad })
    }

    quitar(id) {
        for (let i = 0; i < this.#items.length; i++) {
            if (this.#items[i].producto.id === id) {
                this.#items.splice(i, 1)
                return
            }
        }
        throw new Error("El producto " + id + " no está en el carrito")
    }

    calcularTotal() {
        let total = 0
        for (let i = 0; i < this.#items.length; i++) {
            let item = this.#items[i]
            total = total + item.producto.calcularCostoFinal() * item.cantidad
        }
        return total
    }

    mostrar() {
        for (let i = 0; i < this.#items.length; i++) {
            let item = this.#items[i]
            console.log(item.producto.tipo() + " | " + item.producto.nombre + " | cantidad: " + item.cantidad + " | costo final c/u: " + item.producto.calcularCostoFinal())
        }
    }
}

// ============ PRUEBAS ============
let cuaderno = new ProductoFisico("F1", "Cuaderno", 10000)
let ebook = new ProductoDigital("D1", "Libro digital", 20000)
let mouse = new ProductoFisico("F2", "Mouse", 50000)
let carrito = new Carrito()

console.log("--- Caso válido ---")
carrito.agregar(cuaderno, 2)
carrito.agregar(ebook, 1)
carrito.mostrar()
console.log("Total esperado: 48000 | Total obtenido: " + carrito.calcularTotal())
carrito.quitar("D1")
console.log("Después de quitar el libro digital, total esperado: 30000 | Total obtenido: " + carrito.calcularTotal())

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Costo final físico de 20000:", new ProductoFisico("X1", "Prueba", 20000).calcularCostoFinal())
console.log("Costo final digital de 20000:", new ProductoDigital("X2", "Prueba", 20000).calcularCostoFinal())

console.log("--- Casos de error ---")
try {
    new ProductoFisico("F9", "Producto raro", -100)
} catch (error) {
    console.log("Precio negativo -> " + error.message)
}

try {
    carrito.agregar(mouse, 0)
} catch (error) {
    console.log("Cantidad en cero -> " + error.message)
}

try {
    carrito.agregar(cuaderno, 1)
} catch (error) {
    console.log("Producto duplicado -> " + error.message)
}

try {
    carrito.quitar("Z99")
} catch (error) {
    console.log("Quitar producto inexistente -> " + error.message)
}

console.log("--- Encapsulamiento ---")
cuaderno.precio = 1 // se ignora
console.log("Precio después de intentar cambiarlo directamente:", cuaderno.precio)

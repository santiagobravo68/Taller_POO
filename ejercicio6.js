// Ejercicio 6 - Biblioteca y préstamos

// ---------- CLASE PADRE ----------
class Recurso {
    // ENCAPSULAMIENTO: datos privados con #
    #codigo
    #titulo
    #disponible = true

    constructor(codigo, titulo) {
        this.#codigo = codigo
        this.#titulo = titulo
    }

    get codigo() { return this.#codigo }
    get titulo() { return this.#titulo }
    get disponible() { return this.#disponible }

    prestar() {
        if (!this.#disponible) {
            throw new Error("El recurso " + this.#titulo + " no está disponible")
        }
        this.#disponible = false
    }

    devolver() {
        if (this.#disponible) {
            throw new Error("El recurso " + this.#titulo + " no tiene un préstamo activo")
        }
        this.#disponible = true
    }

    // POLIMORFISMO: el plazo de préstamo cambia según el tipo de recurso
    plazoPrestamo() { return 0 }
    tipo() { return "Recurso" }
}

// ---------- HERENCIA: clases hijas ----------
class LibroImpreso extends Recurso {
    plazoPrestamo() { return 15 }
    tipo() { return "Libro impreso" }
}

class RecursoDigital extends Recurso {
    plazoPrestamo() { return 7 }
    tipo() { return "Recurso digital" }
}

// ---------- ARREGLOS: recursos y préstamos ----------
class Biblioteca {
    #recursos = []
    #prestamos = []

    agregarRecurso(recurso) {
        for (let i = 0; i < this.#recursos.length; i++) {
            if (this.#recursos[i].codigo === recurso.codigo) {
                throw new Error("El código " + recurso.codigo + " ya está registrado")
            }
        }
        this.#recursos.push(recurso)
    }

    buscarRecurso(codigo) {
        for (let i = 0; i < this.#recursos.length; i++) {
            if (this.#recursos[i].codigo === codigo) {
                return this.#recursos[i]
            }
        }
        throw new Error("El recurso " + codigo + " no existe")
    }

    buscarPorTitulo(texto) {
        let encontrados = []
        for (let i = 0; i < this.#recursos.length; i++) {
            let titulo = this.#recursos[i].titulo.toLowerCase()
            if (titulo.indexOf(texto.toLowerCase()) !== -1) {
                encontrados.push(this.#recursos[i])
            }
        }
        if (encontrados.length === 0) {
            throw new Error("No se encontraron resultados para: " + texto)
        }
        return encontrados
    }

    prestarRecurso(codigo, usuario) {
        let recurso = this.buscarRecurso(codigo)
        recurso.prestar()
        this.#prestamos.push({ codigo: codigo, usuario: usuario, dias: recurso.plazoPrestamo() })
        return recurso.titulo + " prestado a " + usuario + " por " + recurso.plazoPrestamo() + " días"
    }

    devolverRecurso(codigo) {
        let recurso = this.buscarRecurso(codigo)
        recurso.devolver()
        return recurso.titulo + " devuelto correctamente"
    }

    mostrarRecursos() {
        for (let i = 0; i < this.#recursos.length; i++) {
            let r = this.#recursos[i]
            let estado = "no disponible"
            if (r.disponible) {
                estado = "disponible"
            }
            console.log(r.tipo() + " | " + r.codigo + " | " + r.titulo + " | " + estado)
        }
    }
}

// ============ PRUEBAS ============
let biblioteca = new Biblioteca()
let libro = new LibroImpreso("L1", "Cien años de soledad")
let digital = new RecursoDigital("D1", "Introducción a JavaScript")
biblioteca.agregarRecurso(libro)
biblioteca.agregarRecurso(digital)

console.log("--- Caso válido ---")
console.log(biblioteca.prestarRecurso("L1", "Ana"))
console.log(biblioteca.prestarRecurso("D1", "Luis"))
biblioteca.mostrarRecursos()
console.log(biblioteca.devolverRecurso("L1"))
let resultados = biblioteca.buscarPorTitulo("javascript")
console.log("Búsqueda 'javascript' encontró:", resultados[0].titulo)

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Plazo del libro impreso:", libro.plazoPrestamo(), "días")
console.log("Plazo del recurso digital:", digital.plazoPrestamo(), "días")

console.log("--- Casos de error ---")
try {
    biblioteca.prestarRecurso("D1", "Pedro")
} catch (error) {
    console.log("Préstamo de recurso no disponible -> " + error.message)
}

try {
    biblioteca.devolverRecurso("L1")
} catch (error) {
    console.log("Devolución sin préstamo -> " + error.message)
}

try {
    biblioteca.agregarRecurso(new LibroImpreso("L1", "Otro libro"))
} catch (error) {
    console.log("Código duplicado -> " + error.message)
}

try {
    biblioteca.buscarPorTitulo("física cuántica")
} catch (error) {
    console.log("Búsqueda sin resultados -> " + error.message)
}

console.log("--- Encapsulamiento ---")
digital.disponible = true // se ignora
console.log("Disponible después de intentar cambiarlo directamente:", digital.disponible)

// Ejercicio 4 - Agenda de citas médicas

// ---------- CLASE PADRE ----------
class Profesional {
    // ENCAPSULAMIENTO: datos privados con #
    #id
    #nombre
    #disponibilidad

    constructor(id, nombre, disponibilidad) {
        this.#id = id
        this.#nombre = nombre
        this.#disponibilidad = disponibilidad
    }

    get id() { return this.#id }
    get nombre() { return this.#nombre }
    get disponibilidad() { return this.#disponibilidad }

    // POLIMORFISMO: cada profesional tiene una duración de consulta distinta
    duracionConsulta() { return 0 }
    tipo() { return "Profesional" }
}

// ---------- HERENCIA: clases hijas ----------
class MedicoGeneral extends Profesional {
    duracionConsulta() { return 20 }
    tipo() { return "Medicina general" }
}

class Especialista extends Profesional {
    #especialidad

    constructor(id, nombre, disponibilidad, especialidad) {
        super(id, nombre, disponibilidad)
        this.#especialidad = especialidad
    }

    duracionConsulta() { return 45 }
    tipo() { return "Especialista en " + this.#especialidad }
}

// ---------- ARREGLOS: profesionales y citas ----------
class Agenda {
    #profesionales = []
    #citas = []

    agregarProfesional(profesional) {
        for (let i = 0; i < this.#profesionales.length; i++) {
            if (this.#profesionales[i].id === profesional.id) {
                throw new Error("El profesional " + profesional.id + " ya está registrado")
            }
        }
        this.#profesionales.push(profesional)
    }

    buscarProfesional(id) {
        for (let i = 0; i < this.#profesionales.length; i++) {
            if (this.#profesionales[i].id === id) {
                return this.#profesionales[i]
            }
        }
        throw new Error("El profesional " + id + " no existe")
    }

    agendarCita(id, paciente, fecha, hora) {
        let profesional = this.buscarProfesional(id)
        let f = new Date(fecha)
        if (isNaN(f.getTime())) {
            throw new Error("La fecha " + fecha + " no es válida")
        }
        // Recorro las citas para ver si ya hay una en ese mismo horario
        for (let i = 0; i < this.#citas.length; i++) {
            let c = this.#citas[i]
            if (c.id === id && c.fecha === fecha && c.hora === hora) {
                throw new Error("El horario " + fecha + " " + hora + " ya está ocupado con " + profesional.nombre)
            }
        }
        this.#citas.push({ id: id, paciente: paciente, fecha: fecha, hora: hora })
        return "Cita agendada con " + profesional.nombre + " el " + fecha + " a las " + hora + " (dura " + profesional.duracionConsulta() + " minutos)"
    }

    mostrarCitas() {
        for (let i = 0; i < this.#citas.length; i++) {
            let c = this.#citas[i]
            console.log(c.paciente + " | " + this.buscarProfesional(c.id).nombre + " | " + c.fecha + " " + c.hora)
        }
    }
}

// ============ PRUEBAS ============
let agenda = new Agenda()
let general = new MedicoGeneral("M1", "Dra. Pérez", "Lunes a viernes")
let cardiologo = new Especialista("E1", "Dr. Gómez", "Martes y jueves", "Cardiología")
agenda.agregarProfesional(general)
agenda.agregarProfesional(cardiologo)

console.log("--- Caso válido ---")
console.log(agenda.agendarCita("M1", "Juan", "2026-11-05", "10:00"))
console.log(agenda.agendarCita("E1", "Sara", "2026-11-05", "10:00"))
agenda.mostrarCitas()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log(general.tipo() + ":", general.duracionConsulta(), "minutos")
console.log(cardiologo.tipo() + ":", cardiologo.duracionConsulta(), "minutos")

console.log("--- Casos de error ---")
try {
    agenda.agendarCita("M1", "Pedro", "2026-11-05", "10:00")
} catch (error) {
    console.log("Horario ocupado -> " + error.message)
}

try {
    agenda.agendarCita("M1", "Pedro", "2026-13-45", "11:00")
} catch (error) {
    console.log("Fecha inválida -> " + error.message)
}

try {
    agenda.agendarCita("M9", "Pedro", "2026-11-05", "11:00")
} catch (error) {
    console.log("Profesional inexistente -> " + error.message)
}

try {
    agenda.agregarProfesional(new MedicoGeneral("M1", "Otro médico", "Sábados"))
} catch (error) {
    console.log("Registro duplicado -> " + error.message)
}

console.log("--- Encapsulamiento ---")
general.disponibilidad = "Nunca" // se ignora
console.log("Disponibilidad después de intentar cambiarla directamente:", general.disponibilidad)

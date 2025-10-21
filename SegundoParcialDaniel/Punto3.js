const estudiantes = [
    {
        cedula: "0951234567",
        apellidos: "García Pérez",
        nombres: "María José",
        programaAcademico: "Ingeniería en Sistemas",
        materias: ["Algoritmo", "Cálculo", "Inglés"],
        promedioNota: 8.75
    },
    {
        cedula: "0987654321",
        apellidos: "Martínez López",
        nombres: "Carlos Andrés",
        programaAcademico: "Medicina",
        materias: ["Química", "Biología", "Inglés"],
        promedioNota: 9.10
    },
    {
        cedula: "0912345678",
        apellidos: "Rodríguez Sánchez",
        nombres: "Ana Lucía",
        programaAcademico: "Derecho",
        materias: ["Humanidades", "Procesal", "Inglés"],
        promedioNota: 8.95
    },
    {
        cedula: "0976543210",
        apellidos: "Torres Zambrano",
        nombres: "Diego Alejandro",
        programaAcademico: "Arquitectura",
        materias: ["Diseño", "Cálculo", "Inglés"],
        promedioNota: 8.50
    },
    {
        cedula: "0998765432",
        apellidos: "Vera Castillo",
        nombres: "Sofía Valentina",
        programaAcademico: "Psicología",
        materias: ["Psicología", "Sociales", "Humanidades"],
        promedioNota: 9.25
    }
];

function agregarEstudiante(estudiante) {
    estudiantes.push(estudiante);
}

function listarEstudiantes() {
    estudiantes.sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    return estudiantes;
}

function EstudiantePorCedula(cedula) {
    return estudiantes.find(estudiante => estudiante.cedula === cedula);
}

function actualizarEstudiante(cedula, nuevosDatos) {
    let estudiante = EstudiantePorCedula(cedula);
    if (estudiante) {
        Object.assign(estudiante, nuevosDatos);
        return estudiante;
    }
    return null; 
}


function eliminarEstudiante(cedula) {
    const index = estudiantes.findIndex(estudiante => estudiante.cedula === cedula);
    if (index !== -1) {
        estudiantes.splice(index, 1);
        return true; 
    }
    return false; 
}

console.log("Lista de estudiantes por apellidos:");
console.log(listarEstudiantes());

console.log("Buscar el estudiante con cédula 0987654321:");
console.log(EstudiantePorCedula("0987654321"));

console.log("Actualizar el estudiante con cédula 0912345678:");
console.log(actualizarEstudiante("0912345678", { promedioNota: 9.00 }));

console.log("Eliminar el estudiante con cédula 0976543210:");
console.log(eliminarEstudiante("0976543210"));

console.log("Lista final de los estudiantes:");
console.log(listarEstudiantes());

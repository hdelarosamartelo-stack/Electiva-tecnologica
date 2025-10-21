function buscarEstudiante(cedula) {
    const estudiante = estudiantes.find(est => est.cedula === cedula);

    if (estudiante) {
        return estudiante;
    } else {
        return `No se encontró estudiante con la cédula ${cedula}.`;
    }
}

const resultado = buscarEstudiante("0987654321");
console.log(resultado);

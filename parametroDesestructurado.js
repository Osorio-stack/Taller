let persona={
    nombre:'Daniel',
    edad:19
}

function mostrarInfo({nombre, edad}){
    return `Nombre: ${nombre}, Edad: ${edad}`;
}

let personota=mostrarInfo(persona);

console.log(personota);

/*
1.	¿Qué significa desestructurar en el parámetro?
Significa extraer propiedades del objeto directamente en los parámetros de la función.
2.	¿Qué ventaja tiene esta técnica?
Hace el código más limpio y evita escribir objeto.propiedad dentro de la función
*/
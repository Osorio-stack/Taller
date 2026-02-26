let persona = {
  nombre: "Cr7",
  edad: 19,
  direccion: {
    ciudad: "Totoro",
    pais: "Colombia"
  }
};


let copia = {...persona,direccion: {
    ...persona.direccion,
    ciudad: "Piendamo"
  }
};

console.log(persona.direccion.ciudad); 
console.log(copia.direccion.ciudad);   

/*
1. ¿Por qué se debe copiar también el objeto interno?
Porque si no, ambos objetos compartirían la misma referencia del objeto interno.

2. ¿Qué pasa si no lo haces?
Al modificar la propiedad interna, también cambiaría en el objeto original.
*/

// Clase funciona como un set de instrucciones o un plano para crear el objeto
class Pasajero {
    #precioBase = 5000 // se usa # para que el valor no se modifique desde fuera

    // el constructor funciona como la caja de herramientas que seran utilizadas al crear un objeto
    constructor(nombre, edad, destino, tieneTNE) {
        //this. define que solo se utilizaran estos parametros al crear estos objetos especificos
        this.nombre = nombre;
        this.edad = edad;
        this.destino = destino;
        this.tieneTNE = tieneTNE;
    }
// en este caso la clase Pasajero utiliza los datos que recibe el constructor y los this le indican como procesar los datos
// solo para esta clase, si hubiera otra clase usando this con el mismo nombre no habria problemas y que al crear objetos
// solo se toma en cuneta las instrucciones dentro de el.

    // calcularTarifaafinal es una funcion, pero al estar dentro de la clase se le llama metodo, funciona exactamente igual
    // lo que hace aqui es calcular el valor del pasaje
    calcularTarifaFinal() {
        let precioConDescuento = this.#precioBase;

        //  if y else se utilizan para que al calcular la tarifa final se apliquen condiciones que hacen que el precio base
        // varie segun el descuetno aplicado cuando coresponde
        if (this.edad >= 65) {
            precioConDescuento = this.#precioBase * 0.50; // multiplicado el valor base por 0.50 ya que es und escuento del 50%
        } else if (this.tieneTNE) {
            precioConDescuento = this.#precioBase * 0.80; // multiplicado por 0.80 por descuento del 20%, el 80 % es lo que queda por pagar
        }
        return precioConDescuento; // es pedirle a la fucnion (metodo) que envie el resultado para ser utilizado fuera de la clase

    }
}


class SistemaDeVentas {
    constructor() {
        this.listaPasajeros = []; // la clase crea SistemaDeVentas, esta tiene la forma de una lista de pasajeros
                                  // se usa un arreglo vacio [] que la clase ira llenando al procesar los datos 1 por 1
                                  // aplicando las instrucciones a continuacion
    }

    // metodo que utilizara el SistemaDeVentas para determinar si un pasajero es valido para ser añadido
    // a la lista de pasajeros
    registrarPasajero(pasajero) {

        // si el pasajero no cumple con tener un destino valido entonces no se agrega a la lista
        if (pasajero.destino !== "Rancagua") {
            // da un mensaje en consola de que pasajeros no son viables para la lista
            console.log(`❌ ERROR: Pasajero ${pasajero.nombre} rechazado. Va a ${pasajero.destino}, solo se acepta Rancagua.`);

            // si el pasajero cumple con un destino valido se añade a la lista
        } else {
            this.listaPasajeros.push(pasajero);
        }
    }

    // metodo que se usara para crear las boletas
    procesarBoletas() {
        // Si no existen pasajeros validos se muestra el siguiente mensaje
        if (this.listaPasajeros.length === 0) {
            console.log("No hay pasajeros registrados para el destino Rancagua.");
            return; //este return se usa como freno para que no se continue procesando el resto de esta funcion
        }

        // se crea un bucle con for...of para que se calcule una boleta para cada pasajero validado en la lista hasta
        // que no queden mas
        for (const pasajero of this.listaPasajeros) {
            const { nombre, destino } = pasajero;
            let total = pasajero.calcularTarifaFinal();

            console.log(`------------------------------`);
            console.log(`BOLETA VIRTUAL`);
            console.log(`Pasajero: ${nombre}`);
            console.log(`Destino: ${destino}`);
            console.log(`Total a Pagar: $${total}`);
        }

        // al terminar con la parte anterior se añade este mensaje para dar el numero de pasajeros validos
        console.log(`==========================================`);
        console.log(` Bus con ${this.listaPasajeros.length} pasajeros a Rancagua.`);
        console.log(`==========================================`);
    }
}


// se usa esta variable para agregar nuevos pasajeros con new
const listaGeneral= [
    new Pasajero("Angelo",      39,"Rancagua", false),
    new Pasajero("Sofía",       67,"Santiago", false),
    new Pasajero("Carlos",      21,"Santiago", true),
    new Pasajero("Ana",         70,"Rancagua", false),
    new Pasajero("Marcelo",     31,"Santiago", false),
    new Pasajero("Rodrigo",     67,"Rancagua", false),
    new Pasajero("Gabriela",    21,"Santiago", true),
    new Pasajero("Jazmin",      70,"Rancagua", false),
    new Pasajero("Sebastian",   39,"Rancagua", false),
    new Pasajero("Ivan",        67,"Rancagua", false),
    new Pasajero("Christopher", 21,"Santiago", true),
    new Pasajero("Roxxana",     70,"Rancagua", false),
];


//----------- inicio de procesos -----------

//  variable para iniciar la clase del sistema de ventas
const terminalSantiago = new SistemaDeVentas();

// ciclo para procesar los pasajeros y ver si se añaden a la lista
for (const pasajero of listaGeneral) {
    terminalSantiago.registrarPasajero(pasajero);
}

// mostrar las boletas virtuales de los que sí lograron añadirse
console.log("\n============================================");
console.log("======= PROCESANDO BOLETAS VIRTUALES =======");
console.log("============================================");
terminalSantiago.procesarBoletas();


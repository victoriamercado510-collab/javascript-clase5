//ejercicio 1

let edad = 21
if (edad >= 18) {
    console.log("es mayor de edad")
}
//ejercicio 2
let nota= 9
if(nota>=6){
    console.log("aprobado")
}else{
        console.log("desaprobado")
    } 
//ejercicio 3
    let usuario = "admin"
    let password = "1234"
    if(usuario === "admin"){
        if(password === "1234"){
            console.log("acceso concedido")
        }else{
            console.log("acceso denegado")
        }
    }else{
        console.log("acceso denegado")
    }

//ejercicio 4
let numero = 5
let mostrar= (numero % 2 === 0) ? "es par" : "es impar"
console.log(mostrar)

//ejercicio 5
let dia = 3
switch(dia){
    case 1:
        console.log("lunes")
        break
    case 2:
        console.log("martes")
        break
    case 3:
        console.log("miércoles")
        break
 default:        console.log("otro dia")
        break
}

//ejercicio 6
let edad=19
let esMayor = edad >= 18
console.log(esMayor)
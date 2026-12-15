import { cargarDatosJSON,generarCookieLema,pintarCabecera,pintarFooter, recuperarCookie,pintarOpiniones} from "./auxiliar.js"
import { crearDato, readDato, readDatos,guardarDatos } from "./crud.js"

onload=async()=>{
    //OPINIONES
    const OPINIONES=await cargarDatosJSON("../datos/opinionesUsuarios.json")
    //GENERACION DE LA COOKIE PARA PINTAR LOGO
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    //CARGA DE LOS USUARIOS PARA GUARDAR EN LOCALSTORAGE
    const USUARIOSINICIALES = await cargarDatosJSON("../datos/usuarios.json")
    //SI NO EXISTE EN EL LOCAL STORAGE  LOS DATOS LOS GUARDAMOS
    if(!readDatos("usuarios",localStorage)){
        guardarDatos("usuarios",localStorage,JSON.stringify(USUARIOSINICIALES))
    }
    //REDES PARA PINTAR EL FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
    //PINTAR FOOTER Y HEADER
    document.querySelector("header").appendChild(pintarCabecera(LEMA,[],null,"../htmls/login.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("main").appendChild(pintarOpiniones(OPINIONES,"GYMTRACKER"))
    //SOLO SI VALIDAR DATOS ES TRUE SE CREA EL USUARIO Y REDIRIGIMOS A LOGIN SI NO SE MUESTRAN LOS ERRORES
    //MEDIANTE UNA FUNCION LLAMADA IMPLEMENTAR ERRORES (ESTA DENTRO DE VALIDAR DATOS)
    document.querySelector("#registrar").addEventListener("click",(Event)=>{
        Event.preventDefault()
        if(validarDatos()){
            let usuarios = readDatos("usuarios",localStorage)
            crearDato("usuarios",localStorage,generarUsuario(usuarios))
            window.location="../htmls/login.html"
        }
    })
}
//GENERA EL OBJETO USUARIO PARA CREARLO Y GUARDARLO EN LOCAL STORAGE
function generarUsuario(usuarios){
    const NOMBRE = document.querySelector("#nombre").value
    const APELLIDOS = document.querySelector("#apellidos").value
    const USUARIONOMBRE = document.querySelector("#usuario").value.trim().toLowerCase()
    const EMAIL = document.querySelector("#email").value.trim().toLowerCase()
    const PASSWORD = document.querySelector("#password").value
    
    let id=0;
    for (const usuario of usuarios){
        if(usuario.id_usuario>id)
            id=usuario.id_usuario
    }
    id++;
    let hoy=new Date()
    let fechaArray=[hoy.getFullYear(),hoy.getMonth()+1,hoy.getDate()]
    hoy=fechaArray.join("-")
    let usuario ={ "id_usuario": id,
        "usuario": USUARIONOMBRE,
        "nombre": NOMBRE,
        "apellidos": APELLIDOS,
        "email": EMAIL,
        "contraseña": PASSWORD,
        "fechaRegistro":hoy
    }
    return usuario
}
//VALIDA LOS DATOS EVITANDO COSAS DUPLICADAS ENTRE USUARIOS (EMAIL,NOMBREUSUARIO)
function validarDatos(){
    const CAJANOMBRE = document.querySelector("#nombre")
    const CAJAAPELLIDOS = document.querySelector("#apellidos")
    const CAJAUSUARIONOMBRE = document.querySelector("#usuario")
    const CAJAEMAIL = document.querySelector("#email")
    const CAJAPASSWORD = document.querySelector("#password")
    const CAJACONFIRMARPASSWORD = document.querySelector("#confirmarPassword")
    limpiarErrores([CAJANOMBRE,CAJAAPELLIDOS,CAJAUSUARIONOMBRE,CAJAEMAIL,CAJAPASSWORD,CAJACONFIRMARPASSWORD])
    let esNombreValido = validarNombre(CAJANOMBRE)
    if(!esNombreValido){
        implementarErrores(CAJANOMBRE,"Introduzca un nombre")
    }
    let esApellidoValido = validarNombre(CAJAAPELLIDOS)
    if(!esApellidoValido){
        implementarErrores(CAJAAPELLIDOS,"Introduzca un nombre")
    }
    let existeElMail;
    const PATRONEMAIL =/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(PATRONEMAIL.test(CAJAEMAIL.value.trim().toLowerCase())){
        existeElMail=readDato("usuarios",localStorage,"email",CAJAEMAIL.value.trim().toLowerCase())
        if(existeElMail){
            implementarErrores(CAJAEMAIL,"Introduzca un mail valido")
        }
    }else{
        existeElMail=true;
        implementarErrores(CAJAEMAIL,"Introduzca un mail valido")
    }
    let esContrasenaValida =validarContraseñas(CAJAPASSWORD,CAJACONFIRMARPASSWORD)
    let usuario = readDato("usuarios",localStorage,"usuario",CAJAUSUARIONOMBRE.value.trim().toLowerCase())
    
    if(usuario || CAJAUSUARIONOMBRE.value.trim() == ""){
        implementarErrores(CAJAUSUARIONOMBRE,"Usuario invalido")
    }

    let valido = (!existeElMail && esContrasenaValida && (!usuario&&CAJAUSUARIONOMBRE.value.trim() != "")  && esNombreValido && esApellidoValido)

    return valido;
}
//MOSTRAR ERRORES EN PANTALLA
function implementarErrores(documento,texto){
    documento.style.border="solid 2px red"
    documento.placeholder=texto
}
//COMPARA CONTRASEÑA CON CONFIRMARCONTRASEÑA
function validarContraseñas(documento1,documento2){
    if(documento1.value.trim() == "" || documento1.value != documento2.value){
        implementarErrores(documento1,"Las contraseñas deben coincidir")
        implementarErrores(documento2,"Las contraseñas deben coincidir")
        return false
    }
    return true;
}
//PARA LIMPIAR LOS ERRORES CADA VEZ Q HACEMOS CLICK ASI ASEGURAMOS Q SIEMPRE SE MUESTREN
//LAS COSAS ERRONEAS 
function limpiarErrores(elementos){
   elementos.forEach(element => {
     element.style.border="none"
   });
}
//Q NO SEA UN NOOMBRE O APPELLDIO EN BLANCO
function validarNombre(documento){
    return documento.value.trim() != ""
}
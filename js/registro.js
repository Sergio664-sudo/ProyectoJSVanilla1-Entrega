import { cargarDatosJSON,generarCookieLema,pintarCabecera,pintarFooter, recuperarCookie} from "./auxiliar.js"
import { crearDato, readDato, readDatos } from "./crud.js"

onload=async()=>{
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    let usuarios = readDatos("usuarios",localStorage) ?? []
    const REDES = await cargarDatosJSON("../datos/redes.json")
    
    document.querySelector("header").appendChild(pintarCabecera(LEMA,[],null,"../htmls/login.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))

    document.querySelector("#registrar").addEventListener("click",(Event)=>{
        Event.preventDefault()
        if(validarDatos(usuarios)){
            crearDato("usuarios",localStorage,generarUsuario(usuarios))
            window.location="../htmls/login.html"
        }
    })
}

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

function validarDatos(usuarios){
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
    const PATRONEMAIL =/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    let esMailValido= validarMail(PATRONEMAIL,CAJAEMAIL,usuarios)
    let esContrasenaValida =validarContraseñas(CAJAPASSWORD,CAJACONFIRMARPASSWORD)
    let usuario = readDato("usuarios",localStorage,"usuario",CAJAUSUARIONOMBRE.value.trim().toLowerCase())
    
    if(usuario || CAJAUSUARIONOMBRE.value.trim() == ""){
        implementarErrores(CAJAUSUARIONOMBRE,"Usuario invalido")
    }

    let valido = (esMailValido && esContrasenaValida && (!usuario&&CAJAUSUARIONOMBRE.value.trim() != "")  && esNombreValido && esApellidoValido)

    return valido;
}

function implementarErrores(documento,texto){
    documento.style.border="solid 2px red"
    documento.placeholder=texto
}

function validarMail(patron,documento){
    if(!patron.test(documento.value)){
        implementarErrores(documento,"Introduzca un email valido")
        return false
    }
    let existe=readDato("usuarios",localStorage,"email",documento.value.trim().toLowerCase())
    if(existe){
        implementarErrores(documento,"Email ya registrado.")
        return false
    } 
    return true
}

function validarContraseñas(documento1,documento2){
    if(documento1.value.trim() == "" || documento1.value != documento2.value){
        implementarErrores(documento1,"Las contraseñas deben coincidir")
        implementarErrores(documento2,"Las contraseñas deben coincidir")
        return false
    }
    return true;
}
function limpiarErrores(elementos){
   elementos.forEach(element => {
     element.style.border="none"
   });
}

function validarNombre(documento){
    return documento.value.trim() != ""
}
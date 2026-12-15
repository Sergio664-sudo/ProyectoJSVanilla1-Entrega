import { cargarDatosJSON,generarCookieLema,pintarCabecera,pintarFooter, recuperarCookie,pintarOpiniones } from "./auxiliar.js"
import { guardarDatos,readDatos} from "./crud.js"
onload=async()=>{
    //CARGAR OPIONES
    const OPINIONES=await cargarDatosJSON("../datos/opinionesUsuarios.json")
    //Generacion del lema pagina
    generarCookieLema()
    const LEMA =recuperarCookie("lema")
    //CARGA DE REDES PARA PINTAR FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
    //CARGA DE LOS USUARIOS PARA GUARDAR EN LOCALSTORAGE
    const USUARIOSINICIALES = await cargarDatosJSON("../datos/usuarios.json")
    //SI NO EXISTE EN EL LOCAL STORAGE  LOS DATOS LOS GUARDAMOS
    if(!readDatos("usuarios",localStorage)){
       guardarDatos("usuarios",localStorage,JSON.stringify(USUARIOSINICIALES))
    }
    //GUARDO TODOS LOS USUARIOS PARA VALIDAR QUE EL USUARIO INTRODUCIDO ES VALIDO
    const USUARIOS = readDatos("usuarios",localStorage)
    //PINTAR FOOTER HEADER OPIONIONES
    document.querySelector("header").appendChild(pintarCabecera(LEMA,[],null,"../htmls/login.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("main").appendChild(pintarOpiniones(OPINIONES,"GYMTRACKER"))
    //AUTENTICACION DEL USUARIO SI ESTA EN EL SERVIDOR INICIAMOS SESION CON EL USUARIO LO GUARDAMOS EN SESSIONSTORAGE
    document.querySelector("#entrar").addEventListener("click",(Event)=>{
        Event.preventDefault()
        let usuario = credencialesValidas(USUARIOS)
        if(!usuario){
            alert("Usuario incorrecto")
        }else{
            guardarDatos("usuario",sessionStorage,JSON.stringify(usuario))
            window.location="./rutinas.html"
        }
    })
}
//BUSQUEDA DE USUARIO Y ELIMINACION DE CONTRASEÑA PARA GUARDARLO EN EL SESSIONSTORAGE
function credencialesValidas(USUARIOS){
    const NOMBREUSUARIO = document.querySelector("#usuario").value
    const CONTRASEÑA = document.querySelector("#password").value
    let usuarioEncontrado= USUARIOS.find(usuario=>usuario.usuario.trim().toLowerCase()===NOMBREUSUARIO.trim().toLowerCase()
                            && usuario.contraseña === CONTRASEÑA)
    if (!usuarioEncontrado)return false;                        
    const {contraseña, ...usuarioSinPass} = usuarioEncontrado
    return usuarioSinPass;                     
}





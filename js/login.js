import { cargarDatosJSON,generarCookieLema,pintarCabecera,pintarFooter, recuperarCookie } from "./auxiliar.js"
import { guardarDatos,readDatos} from "./crud.js"
onload=async()=>{
    
    generarCookieLema()
    const LEMA =recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIOSINICIALES = await cargarDatosJSON("../datos/usuarios.json")
    if(!readDatos("usuarios",localStorage)){
       guardarDatos("usuarios",localStorage,JSON.stringify(USUARIOSINICIALES))
    }
    
    const USUARIOS = readDatos("usuarios",localStorage)
    document.querySelector("header").appendChild(pintarCabecera(LEMA,[],null,"../htmls/login.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    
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





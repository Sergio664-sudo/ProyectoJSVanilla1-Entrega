import { cargarDatosJSON,generarCookieLema,pintarCabecera,pintarFooter, recuperarCookie } from "./auxiliar.js"


onload=async()=>{
    generarCookieLema()
    const LEMA =recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIOSINICIALES = await cargarDatosJSON("../datos/usuarios.json")

    if(!localStorage.getItem("usuarios")){
        localStorage.setItem("usuarios",JSON.stringify(USUARIOSINICIALES))
    }
    
    const USUARIOS = JSON.parse(localStorage.getItem("usuarios"))

    document.querySelector("header").appendChild(pintarCabecera(LEMA,[],null,"../htmls/login.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    
    document.querySelector("#entrar").addEventListener("click",(Event)=>{
        Event.preventDefault()
        let usuario = existeUsuario(USUARIOS)
        if(!usuario){
            alert("Usuario incorrecto")
        }else{
            sessionStorage.setItem("usuario",JSON.stringify(usuario))
            window.location="./rutinas.html"
        }
    })
}
//BUSQUEDA DE USUARIO Y ELIMINACION DE CONTRASEÑA PARA GUARDARLO EN EL SESSIONSTORAGE
function existeUsuario(USUARIOS){
    const NOMBREUSUARIO = document.querySelector("#usuario").value
    const CONTRASEÑA = document.querySelector("#password").value
    let usuarioEncontrado= USUARIOS.find(usuario=>usuario.usuario.trim().toLowerCase()===NOMBREUSUARIO.trim().toLowerCase()
                            && usuario.contraseña === CONTRASEÑA)
    if (!usuarioEncontrado)return false;                        
    
    const {contraseña, ...usuarioSinPass} = usuarioEncontrado

    return usuarioSinPass;                     
}





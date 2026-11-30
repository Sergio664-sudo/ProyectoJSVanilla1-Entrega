export class PerfilFicha extends HTMLElement{
    constructor(){
        super()
        //USUARIO PARA EXTRAER LA INFORMACION Y PINTAR LA FICHA
        this.perfil={}
        //CAMPO NOMBRE USUARIO
        this.nombreUsuario=""
        //CAMPO PHOTO
        this.photo=""
    }
    template(){
        const DIVPRINCIPAL = document.createElement("div")
        const DIVNOMBRE= document.createElement("div")
        const H1NOMBREUSUARIO = document.createElement("h1")
        H1NOMBREUSUARIO.textContent=`Bienvenido, ${this.perfil[this.nombreUsuario]}.`
       
        DIVNOMBRE.appendChild(H1NOMBREUSUARIO)
        const DIVINFOCONTENEDOR = document.createElement("div") 
        if(this.photo != ""){
            const DIVPHOTO = document.createElement("div")
            const PHOTO = document.createElement("img")
            PHOTO.src =this.perfil[this.photo]
            DIVPHOTO.appendChild(PHOTO)
            DIVINFOCONTENEDOR.appendChild(DIVPHOTO)
        }
        const DIVINFO = document.createElement("div")
        
        Object.entries(this.perfil).forEach(([clave , valor])=>{
            const PARRAFO = document.createElement("p")
            PARRAFO.textContent = `${clave} : ${valor}.`
            DIVINFO.appendChild(PARRAFO)
        })
        DIVINFOCONTENEDOR.appendChild(DIVINFO)
        DIVPRINCIPAL.append(DIVNOMBRE,DIVINFOCONTENEDOR)
        return DIVPRINCIPAL
    }
    connectedCallback(){
        this.replaceChildren(this.template())
    }
}
customElements.define("perfil-app",PerfilFicha)
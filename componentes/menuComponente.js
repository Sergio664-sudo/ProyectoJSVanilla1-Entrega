export class MenuComponente extends HTMLElement{
    constructor(){
        super()
        //Informacion del usuario
        this.usuario=null
        //LOGO de la empresa
        this.logo=""
        //OPCIONES DEL NAVEGADOR
        this.navegador =[]
        //LEMA
        this.lema=""
        //MENSAJE PERSONALIZADO
        this.mensaje=""
        //ENLACE INDEX
        this.index=""
    }   

    

    template(){
        //ESTRUCTURA DEL COMPONENTE
        const DIVPRINCIPAL = document.createElement("div")
        const DIVDEREACHA = document.createElement("div")
        const DIVLOGO =document.createElement("div")
        //CREACION DEL LOG
        const LOGO = document.createElement("img")
        LOGO.src=this.logo
        LOGO.classList="logo"
        const INDEXENLACE = document.createElement("a")
        INDEXENLACE.href=this.index
        INDEXENLACE.appendChild(LOGO)
        DIVLOGO.appendChild(INDEXENLACE)
        //CREACION DEL NOMBRE DEL USUARIO SI NO SERA UN MENSAJE PERSONALIZADO
        const DIVNOMBREUSUUARIO=document.createElement("div")
        const LEMA = document.createElement("p")
        LEMA.classList="lema"
        LEMA.textContent=this.lema
        const NOMBREUSUARIO = document.createElement("p")
        NOMBREUSUARIO.classList="nombre-usuario"
        if(this.usuario!=null){
        NOMBREUSUARIO.textContent=this.usuario.nombre
        }else{
            NOMBREUSUARIO.textContent=this.mensaje 
        }
        DIVNOMBREUSUUARIO.appendChild(LEMA)
        DIVNOMBREUSUUARIO.appendChild(NOMBREUSUARIO)

        const NAVEGADOR = document.createElement("nav")
        this.navegador.forEach(enlace=>{
            const ENLACE = document.createElement("a")
            ENLACE.textContent=enlace.texto
            ENLACE.href=enlace.url
            ENLACE.classList="enlaces"
            NAVEGADOR.appendChild(ENLACE)
        })
        if(this.usuario!=null){
        const CERRARSESSION = document.createElement("a")
        CERRARSESSION.textContent="Cerrar sesion"
        CERRARSESSION.addEventListener("click",()=>{
            this.dispatchEvent(new CustomEvent("CerrarSesion",{
                bubbles:true
            }))
        })
        NAVEGADOR.appendChild(CERRARSESSION)
        }
        const DIVNAVEGADOR = document.createElement("div")
        DIVDEREACHA.appendChild(DIVNOMBREUSUUARIO)
        DIVDEREACHA.appendChild(DIVNAVEGADOR)
        
        DIVNAVEGADOR.appendChild(NAVEGADOR)
        DIVPRINCIPAL.appendChild(DIVLOGO)
        DIVPRINCIPAL.appendChild(DIVDEREACHA)
        return DIVPRINCIPAL;
    }
    connectedCallback(){
        this.replaceChildren(this.template())
    }
}
customElements.define("menu-app",MenuComponente)
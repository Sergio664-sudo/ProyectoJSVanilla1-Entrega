export class Fichas extends HTMLElement{
    constructor(){
        super()
        //DATOS PARA PINTAR LA FICHA (JUEGOS,RUTINAS,COCHES....)
        this.fichas=[]
        //ENLACE PARA ACCEDER AL OBJETO DE LA FICHA
        this.enlace=""
        //LINK PARA EL ID
        this.campoID=""
        //MENSAJE PARA LAS FICHAS
        this.mensajeFichas=""
    }

    template(){
        const DIVPRINCIPAL = document.createElement("div")
        const H1 = this.mensajeFichas
        DIVPRINCIPAL.replaceChildren(H1)
        this.fichas.forEach(ficha => {
            const DIVCONTENEDOR=document.createElement("div")
            const DIVIMAGEN = document.createElement("div")
            const DIVINFO = document.createElement("div")
            //LA IMAGEN SERA UN ENLACE
            const IMG = document.createElement("img")
            const ENLACE = document.createElement("a")  
            IMG.src=ficha.imagen
            ENLACE.href=this.enlace+"?id="+ficha[this.campoID]

            const NOMBRE = document.createElement("p")
            const DESCRIPCION = document.createElement("p")
            
            NOMBRE.textContent=ficha.nombre
            DESCRIPCION.textContent=ficha.descripcion
            ENLACE.appendChild(IMG)
            DIVIMAGEN.appendChild(ENLACE)
            DIVINFO.append(NOMBRE,DESCRIPCION)
            DIVCONTENEDOR.append(DIVIMAGEN,DIVINFO)
            DIVCONTENEDOR.id=ficha[this.campoID]
            DIVPRINCIPAL.appendChild(DIVCONTENEDOR)
    });
    return DIVPRINCIPAL
    }
    connectedCallback(){
        this.replaceChildren(this.template())
    }
}
customElements.define("fichas-app",Fichas)
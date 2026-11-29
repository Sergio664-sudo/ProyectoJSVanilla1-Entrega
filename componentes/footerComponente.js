export class FooterComponente extends HTMLElement{
    constructor(){
    super()
    //NOMBRE MARCA
    this.marca=""
    //LEMA MARCA
    this.lema=""
    //REDES SOCIALES 
    this.redes=[]
    //PARA GENERAR LA MARCA EN 2 COLORES
    this.delimitador=""
}
    
    template(){
        //ESTRUCTURA DE 4 DIVS
        const DIVPRINCIPAL=document.createElement("div")
        const DIVCONTENIDO = document.createElement("div")
        const DIVREDES = document.createElement("div")
        const DIVCOPY = document.createElement("div")
        //DIV PARA LA MARCA Y SU LEMA
        const H2MARCA = document.createElement("h2")
        const SPANMARCA1COLOR  = document.createElement("span")
        const SPANMARCA2COLOR = document.createElement("span")
        const LEMA = document.createElement("p")
        const MARCA = this.marca.split(this.delimitador)
        SPANMARCA1COLOR.textContent=MARCA[0]
        SPANMARCA2COLOR.textContent=MARCA[1]
        H2MARCA.append(SPANMARCA1COLOR,SPANMARCA2COLOR)
        LEMA.textContent=this.lema
        LEMA.classList="lema"
        H2MARCA.classList=`${MARCA[0]}${MARCA[1]}`
        DIVCONTENIDO.append(H2MARCA,LEMA)
        //POR CADA RED SOCIAL CREAMOS UN ENLACE CON UN LINK A ESTA
        this.redes.forEach(red=>{
            const ENLACE = document.createElement("a")
            const IMG = document.createElement("img")
            IMG.src=red.imagen
            ENLACE.href=red.url
            IMG.classList=red.nombre
            ENLACE.appendChild(IMG)
            DIVREDES.appendChild(ENLACE)
        })
        //COPYRIGHT ES MI CODIGO Y M LO MEREZCO
        const COPYRIGHT = document.createElement("p")
        COPYRIGHT.textContent=`© ${new Date().getFullYear()} ${MARCA[0]}${MARCA[1]} : Desarrollado por Sergio Tormo`
        DIVCOPY.appendChild(COPYRIGHT)
        DIVPRINCIPAL.append(DIVCONTENIDO,DIVREDES,DIVCOPY)
        return DIVPRINCIPAL
    }
    connectedCallback(){
        this.replaceChildren(this.template())
    }
}
customElements.define("footer-app",FooterComponente)
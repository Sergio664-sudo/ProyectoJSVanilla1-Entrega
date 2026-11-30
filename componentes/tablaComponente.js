export class TablaComponente extends HTMLElement{
    constructor(){
        super()
        //ELEMENTOS A PINTAR
        this.listaPintar=[]
        //CAMPO PARA FILTRAR
        this.filtro=""
        //MENSAJE
        this.h1Mensaje=""
        
    }
    template(){
        //DIV PRINCIPIPAL Y DIV A DEVOLVER
        const DIVPRINCIPAL=document.createElement("div")
        //DIV PARA APLICAR EL INPUT DONDE FILTRAR
        const DIVFILTRO = document.createElement("div")
        const H1 = document.createElement("h1")
        H1.textContent=this.h1Mensaje
        const INPUTFILTRO = document.createElement("input")
        INPUTFILTRO.type="text"
        INPUTFILTRO.placeholder=`FILTRAR POR ${this.filtro}.`
        const INPUTORDENAR = document.createElement("button")
        INPUTORDENAR.textContent = "Ordenar por nombre"
        
        //DIV PARA LA TABLA
        const DIVTABLA = document.createElement("div")
        DIVTABLA.replaceChildren(this.pintarTabla(this.listaPintar))
        let listaFiltrada = this.listaPintar
        INPUTFILTRO.addEventListener("input",(evento)=>{
            listaFiltrada=this.filtrarTabla(evento)
            let tabla = this.pintarTabla(listaFiltrada)
            DIVTABLA.replaceChildren(tabla)
        })
        INPUTORDENAR.addEventListener("click",()=>{
            this.ordenarNombre(listaFiltrada)
            let tabla = this.pintarTabla(listaFiltrada)
            DIVTABLA.replaceChildren(tabla)
        })
        DIVFILTRO.append(H1,INPUTFILTRO,INPUTORDENAR)
        DIVPRINCIPAL.append(DIVFILTRO,DIVTABLA)
        return DIVPRINCIPAL
    }
    filtrarTabla(evento){
        return this.listaPintar.filter(elementoAPintar=>
            elementoAPintar[this.filtro].toLowerCase().includes(evento.target.value.toLowerCase()))
    }
    ordenarNombre(lista){
        return lista.sort((a,b)=> a.nombre.localeCompare(b.nombre))
    }
    pintarTabla(lista){
        const TABLE = document.createElement("table")
        const THEAD = document.createElement("thead")
        const TRHEAD=document.createElement("tr")
        Object.keys(this.listaPintar[0]).forEach(clave=>{
            const TH = document.createElement("th")
            TH.textContent=clave
            TRHEAD.appendChild(TH)
        })
        THEAD.appendChild(TRHEAD)
        const patronImagen = /\.(jpg|jpeg|png|webp|gif|svg)$/i
        const TBODY =document.createElement("tbody")
        lista.forEach(elementoLista=>{
            const TR = document.createElement("tr")
            Object.values(elementoLista).forEach(valor=>{
                const TD = document.createElement("td")
                if(patronImagen.test(valor)){
                    const IMAGENTABLA = document.createElement("img")
                    IMAGENTABLA.src=valor
                    TD.appendChild(IMAGENTABLA)
                }else{
                    TD.textContent=valor
                }
                TR.appendChild(TD)
            })
            TBODY.appendChild(TR)
        })
        TABLE.append(THEAD,TBODY)
        return TABLE
    }
    connectedCallback(){
        this.replaceChildren(this.template())
    }
}
customElements.define("tabla-app",TablaComponente)
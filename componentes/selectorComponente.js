export class SelectorComponente extends HTMLElement{
    constructor(){
        super()
        //COLECCION DISPONIBLES
        this.listaDisponibles=[]
        //COLECCION SELECCIONADOS
        this.listaSeleccionados=[]
        //CAMPO DE LA LISTA PARA FILTRAR Y PONER EN DISPONIBLE
        this.filtro=""
        //PARAMENTRO PARA FILTRAR A LA HORA DE AÑADIR O QUITAR DE UNA LISTA A OTRA
        this.parametroIdentificador=""
    }
    template(){
      this.setAttribute("longitud-disponibles",this.listaDisponibles.length)
      let LISTADISPONIBLESFILTRADA = this.listaDisponibles  
      let LISTASELECCIONADOSFILTRADA = this.listaSeleccionados
      const DIVPRINCIPAL = document.createElement("div")
      const DIVDISPONIBLES = document.createElement("div")
      const DIVSELECCIONABLES = document.createElement("div")
      const DIVCABECERADISPONIBLES = document.createElement("div")
      const DIVCABECERASELECCIONABLES = document.createElement("div")
      const DIVCONTENIDODISPONIBLES = document.createElement("div")
      const DIVCONTENIDOSELECCIONABLES = document.createElement("div")
      const BUSCADOR = document.createElement("input")
      BUSCADOR.type="text"
      BUSCADOR.placeholder=`Buscar por ${this.filtro}`
      BUSCADOR.addEventListener("input",()=>{
        LISTADISPONIBLESFILTRADA=this.filtrar(this.listaDisponibles,BUSCADOR.value)
        this.rellenarDiv(LISTADISPONIBLESFILTRADA,DIVCONTENIDODISPONIBLES,"+",elemento=>this.modificarColeccion(elemento,this.listaDisponibles,this.listaSeleccionados))
    })
      const BUSCADORSELECCIONADOS = BUSCADOR.cloneNode(true)
      BUSCADORSELECCIONADOS.addEventListener("input",()=>{
        LISTASELECCIONADOSFILTRADA=this.filtrar(this.listaSeleccionados,BUSCADORSELECCIONADOS.value)
        this.rellenarDiv(LISTASELECCIONADOSFILTRADA,DIVCONTENIDOSELECCIONABLES,"-",elemento=>this.modificarColeccion(elemento,this.listaSeleccionados,this.listaDisponibles))
        })
      const H1DISPONIBLES = document.createElement("h1")
      H1DISPONIBLES.textContent="Disponibles" 
      this.rellenarDiv(LISTADISPONIBLESFILTRADA,DIVCONTENIDODISPONIBLES,"+",elemento=>this.modificarColeccion(elemento,this.listaDisponibles,this.listaSeleccionados))
      this.rellenarDiv(LISTASELECCIONADOSFILTRADA,DIVCONTENIDOSELECCIONABLES,"-",elemento=>this.modificarColeccion(elemento,this.listaSeleccionados,this.listaDisponibles))
      const H1SELECCIONABLES = document.createElement("h1")
      H1SELECCIONABLES.textContent="Seleccionables"
      DIVCABECERASELECCIONABLES.append(H1SELECCIONABLES,BUSCADORSELECCIONADOS)
      DIVCABECERADISPONIBLES.append(H1DISPONIBLES,BUSCADOR)
      DIVDISPONIBLES.append(DIVCABECERADISPONIBLES,DIVCONTENIDODISPONIBLES)
      DIVSELECCIONABLES.append(DIVCABECERASELECCIONABLES,DIVCONTENIDOSELECCIONABLES)
      DIVPRINCIPAL.append(DIVDISPONIBLES,DIVSELECCIONABLES)
      return DIVPRINCIPAL
    }
    filtrar(listaFiltrar,valorInput){

        return listaFiltrar.filter(elemento=>elemento[this.filtro].trim().toLowerCase().includes(valorInput.trim().toLowerCase()))
    }
    rellenarDiv(tipoLista,divARellenar,accion,funcion){
        divARellenar.replaceChildren()
        tipoLista.forEach(elementoLista=>{
        const DIVPARRAFO = document.createElement("div")
        const PARRAFO = document.createElement("p")
        const BOTONAÑADIR = document.createElement("button")
        BOTONAÑADIR.type="button"
        BOTONAÑADIR.textContent=`${accion}`
        BOTONAÑADIR.addEventListener("click",()=>{
            if(funcion(elementoLista)){
                console.log("Lista actualizada")
            }else{
                alert("Error,Imposible proceder")
            }
        })
        PARRAFO.textContent=`${elementoLista[this.filtro]}`
        DIVPARRAFO.append(PARRAFO,BOTONAÑADIR)
        divARellenar.append(DIVPARRAFO)
      })
    }
    modificarColeccion(elemento,listaBorrar,listaAgregar){
       const POSICIONDELOBJETO = listaBorrar.findIndex(elementoLista=>elementoLista[this.parametroIdentificador] == elemento[this.parametroIdentificador])
       if(POSICIONDELOBJETO!=-1){
       listaBorrar.splice(POSICIONDELOBJETO,1)
       listaAgregar.push(elemento)
       this.setAttribute("longitud-disponibles",this.listaDisponibles.length)
        return true
       }
       return false;
    }
    estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `
        selector-app {
            display: block;
            width: 100%;
            color: #E8EAE6;
        }

        selector-app > div {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
            padding: 15px;
        }

        /* COLUMNAS */
        selector-app > div > div {
            background: #141814;
            border: 1px solid #C9A45C;
            border-radius: 12px;
            padding: 20px;
            min-width: 0;
        }

        /* CABECERAS */
        selector-app h1 {
            color: #C9A45C;
            font-size: 1.1rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            text-align: center;
            margin: 0 0 20px;
        }

        selector-app h1::after {
            content: "";
            display: block;
            width: 50px;
            height: 2px;
            background: #C9A45C;
            margin: 12px auto;
        }

        /* BUSCADORES */
        selector-app input {
            width: 100%;
            box-sizing: border-box;
            background: #080908;
            border: 1px solid #514633;
            border-radius: 25px;
            color: #E8EAE6;
            padding: 12px 16px;
            outline: none;
            margin-bottom: 20px;
            transition: border-color 0.2s;
        }

        selector-app input:focus {
            border-color: #C9A45C;
        }

        /* CONTENEDORES DE ELEMENTOS */
        selector-app > div > div > div:nth-child(2) {
            display: flex;
            flex-direction: column;
            gap: 10px;
            height: 350px;
            overflow-y: auto;
            padding-right: 8px;
            scrollbar-width: thin;
            scrollbar-color: #C9A45C #141814;
        }

        /* FILAS */
        selector-app > div > div > div:nth-child(2) > div {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            background: #1E231E;
            border: 1px solid #39372C;
            border-radius: 7px;
            padding: 10px 14px;
            transition: background 0.2s, border-color 0.2s;
        }

        selector-app > div > div > div:nth-child(2) > div:hover {
            background: #272C27;
            border-color: #C9A45C;
        }

        selector-app p {
            margin: 0;
            font-size: 0.9rem;
            overflow-wrap: anywhere;
        }

        /* BOTONES */
        selector-app button {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-shrink: 0;
            width: 30px;
            height: 30px;
            padding: 0;
            border: 1px solid #C9A45C;
            border-radius: 50%;
            background: transparent;
            color: #C9A45C;
            font-size: 1.3rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        selector-app button:hover {
            background: #C9A45C;
            color: #141814;
            transform: scale(1.1);
        }

        /* RESPONSIVE */
        @media (max-width: 650px) {
            selector-app > div {
                grid-template-columns: 1fr;
            }
        }
    `

    return STYLE
}
    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
    static get observedAttributes(){
        return ["longitud-disponibles"]
    }
    attributeChangedCallback(name,oldValue,newValue){
        if(name==="longitud-disponibles"&& this.isConnected &&  oldValue!=newValue){
            this.replaceChildren(this.estilos(),this.template())
        }
    }
}
customElements.define("selector-app",SelectorComponente)
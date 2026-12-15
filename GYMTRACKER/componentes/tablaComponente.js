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
        if (this.listaPintar.length === 0) {
            return DIVPRINCIPAL;
        }   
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

estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `

        tabla-app {
            display: block;
            width: 100%;
        }

        tabla-app * {
            box-sizing: border-box;
        }

        /* CONTENEDOR PRINCIPAL */

        tabla-app > div {
            width: 94%;
            max-width: 1350px;
            margin: 50px auto;
        }

        /* CABECERA Y FILTROS */

        tabla-app > div > div:first-child {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 25px;
        }

        tabla-app > div > div:first-child::before {
            content: "GYMTRACKER / BIBLIOTECA";
            display: block;
            width: 100%;
            color: var(--verde);
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 3px;
        }

        tabla-app h1 {
            width: 100%;
            margin: 0 0 20px;
            padding: 0;
            color: var(--texto);
            font-size: clamp(1.8rem, 3vw, 2.8rem);
            font-weight: 900;
            font-style: normal;
            text-transform: none;
            text-align: left;
            letter-spacing: -1px;
            border: none;
        }

        /* BUSCADOR */

        tabla-app input {
            flex: 1;
            min-width: 0;
            max-width: 450px;
            height: 48px;
            padding: 0 18px;
            background: var(--superficie);
            color: var(--texto);
            border: 1px solid #ffffff18;
            border-radius: 10px;
            outline: none;
            font-size: 0.9rem;
            transition: border-color 0.2s ease;
        }

        tabla-app input::placeholder {
            color: #929b8e;
            text-transform: lowercase;
            letter-spacing: 0;
        }

        tabla-app input:focus {
            border-color: var(--verde);
        }

        /* BOTON ORDENAR */

        tabla-app button {
            height: 48px;
            padding: 0 24px;
            background: var(--verde);
            color: #10150b;
            border: none;
            border-radius: 10px;
            font-size: 0.85rem;
            font-weight: 800;
            text-transform: none;
            letter-spacing: 0;
            cursor: pointer;
            transition: 0.2s ease;
        }

        tabla-app button:hover {
            background: #a3e635;
            color: #10150b;
            transform: translateY(-2px);
        }

        tabla-app button:active {
            transform: scale(0.97);
        }

        /* CONTENEDOR TABLA */

        tabla-app > div > div:last-child {
            overflow-x: auto;
            background: var(--superficie);
            border: 1px solid #ffffff10;
            border-radius: 16px;
            scrollbar-width: thin;
            scrollbar-color: var(--verde) var(--superficie);
        }

        /* TABLA */

        tabla-app table {
            width: 100%;
            min-width: 650px;
            border-collapse: separate;
            border-spacing: 0;
            background: transparent;
            color: var(--texto);
        }

        /* CABECERA TABLA */

        tabla-app thead {
            background: #1e241c;
        }

        tabla-app th {
            padding: 20px;
            color: #929b8e;
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            text-align: left;
            border-bottom: 1px solid #ffffff10;
        }

        /* FILAS */

        tabla-app tbody tr {
            background: transparent;
            transition: background 0.2s ease;
        }

        tabla-app tbody tr:hover {
            background: #84cc1609;
        }

        tabla-app td {
            padding: 14px 20px;
            color: var(--texto);
            font-size: 0.9rem;
            line-height: 1.5;
            text-align: left;
            vertical-align: middle;
            border-bottom: 1px solid #ffffff09;
            overflow-wrap: anywhere;
        }

        tabla-app tbody tr:last-child td {
            border-bottom: none;
        }

        /* PRIMERA COLUMNA */

        tabla-app td:first-child {
            font-weight: 700;
            font-size: 0.95rem;
        }

        /* DISTRIBUCION PARA TABLAS DE EJERCICIOS */

        tabla-app table:has(th:nth-child(4):last-child) tr {
            display: grid;
            grid-template-columns:
                110px
                minmax(170px, 1.2fr)
                minmax(130px, 0.7fr)
                minmax(240px, 2fr);
            align-items: center;
        }

        /* IMAGEN A LA IZQUIERDA */

        tabla-app table:has(th:nth-child(4):last-child)
        tr > :nth-child(4) {
            grid-column: 1;
            grid-row: 1;
        }

        tabla-app table:has(th:nth-child(4):last-child)
        tr > :nth-child(1) {
            grid-column: 2;
            grid-row: 1;
        }

        tabla-app table:has(th:nth-child(4):last-child)
        tr > :nth-child(2) {
            grid-column: 3;
            grid-row: 1;
        }

        tabla-app table:has(th:nth-child(4):last-child)
        tr > :nth-child(3) {
            grid-column: 4;
            grid-row: 1;
        }

        /* SEPARADORES DE FILAS */

        tabla-app table:has(th:nth-child(4):last-child) td,
        tabla-app table:has(th:nth-child(4):last-child) th {
            border-bottom: none;
        }

        tabla-app table:has(th:nth-child(4):last-child) tr {
            border-bottom: 1px solid #ffffff09;
        }

        /* GRUPO MUSCULAR */

        tabla-app table:has(th:nth-child(4):last-child)
        td:nth-child(2) {
            justify-self: start;
            margin: 12px;
            padding: 7px 14px;
            background: #84cc1615;
            color: var(--verde);
            border: 1px solid #84cc1620;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
        }

        /* DESCRIPCION */

        tabla-app table:has(th:nth-child(4):last-child)
        td:nth-child(3) {
            color: #a2aa9e;
            font-size: 0.85rem;
        }

        /* IMAGENES */

        tabla-app img {
            display: block;
            width: 85px;
            height: 70px;
            margin: 0;
            padding: 0;
            object-fit: contain;
            background: #0b0e0a;
            border: 1px solid #ffffff0c;
            border-radius: 8px;
            transition: transform 0.2s ease;
        }

        tabla-app td:has(img) {
            padding: 10px 12px;
        }

        tabla-app img:hover {
            transform: scale(1.08);
        }

        /* RESPONSIVE */

        @media (max-width: 768px) {

            tabla-app > div {
                width: 94%;
                margin: 30px auto;
            }

            tabla-app h1 {
                font-size: 1.8rem;
            }

            tabla-app input,
            tabla-app button {
                flex: auto;
                width: 100%;
                max-width: none;
            }

            tabla-app table {
                min-width: 760px;
            }

            tabla-app th,
            tabla-app td {
                padding: 12px;
            }
        }
    `

    return STYLE
}

    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
    
    static get observedAttributes(){
        return ['']
    }

    attributeChangedCallback(name,oldValue,newValue){
    /*    if(name=="" && oldValue != newValue){
            this.replaceChildren(this.estilos(),this.template())
        }*/
    }
}
customElements.define("tabla-app",TablaComponente)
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
        //COPYRIGHT ES MI CODIGO Y ME LO MEREZCO
        const COPYRIGHT = document.createElement("p")
        COPYRIGHT.textContent=`© ${new Date().getFullYear()} ${MARCA[0]}${MARCA[1]} : Desarrollado por Sergio Tormo`
        DIVCOPY.appendChild(COPYRIGHT)
        DIVPRINCIPAL.append(DIVCONTENIDO,DIVREDES,DIVCOPY)
        return DIVPRINCIPAL
    }
    estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `
        footer-app {
            display: block;
            width: 100%;
            background-color: var(--superficie);
            border-top: 2px solid var(--bronce);
            margin-top: 50px;
        }
   footer-app img {
    display: block;
    width: 25px;
    height: 25px;
    object-fit: contain;
    filter: brightness(0) invert(1);
    transition: 0.25s ease;
}
        footer-app > div {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 25px;
            padding: 40px 20px 20px;
        }

        /* MARCA Y LEMA */

        footer-app > div > div:first-child {
            text-align: center;
        }

        footer-app h2 {
            margin: 0 0 12px;
            font-size: 2.2rem;
            font-weight: 900;
            font-style: italic;
            text-transform: uppercase;
            letter-spacing: 3px;
        }

        footer-app h2 span:first-child {
            color: var(--bronce);
        }

        footer-app h2 span:last-child {
            color: var(--verde);
        }

        footer-app .lema {
            margin: 0;
            color: var(--verde);
            font-size: 0.85rem;
            font-weight: 700;
            font-style: italic;
            text-transform: uppercase;
            letter-spacing: 4px;
        }

        /* REDES SOCIALES */

        footer-app > div > div:nth-child(2) {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        }

        footer-app a {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 48px;
            height: 48px;
            background-color: #000000;
            border: 1px solid var(--bronce);
            border-radius: 8px;
            transition: 0.25s ease;
        }

        footer-app a:hover {
            border-color: var(--verde);
            transform: translateY(-4px);
            box-shadow: 0 0 15px #84cc1640;
        }

        footer-app a:active {
            transform: scale(0.95);
        }

        footer-app img {
            display: block;
            width: 25px;
            height: 25px;
            object-fit: contain;
            transition: 0.25s ease;
        }

        footer-app a:hover img {
            transform: scale(1.15);
        }

        /* COPYRIGHT */

        footer-app > div > div:last-child {
            width: 100%;
            padding-top: 20px;
            border-top: 1px solid #c9a45c30;
            text-align: center;
        }

        footer-app > div > div:last-child p {
            margin: 0;
            color: var(--texto);
            opacity: 0.65;
            font-size: 0.8rem;
            letter-spacing: 1px;
            line-height: 1.6;
        }

        /* MOVIL */

        @media (max-width: 600px) {
            footer-app > div {
                padding: 30px 15px 20px;
                gap: 20px;
            }

            footer-app h2 {
                font-size: 1.7rem;
            }

            footer-app .lema {
                font-size: 0.7rem;
                letter-spacing: 2px;
            }

            footer-app a {
                width: 40px;
                height: 40px;
            }

            footer-app img {
                width: 22px;
                height: 22px;
            }
        }
    `

    return STYLE
}

    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
}
customElements.define("footer-app",FooterComponente)
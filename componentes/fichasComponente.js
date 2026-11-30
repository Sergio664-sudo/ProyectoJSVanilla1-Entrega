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
        //BOOLEAN PARA CREAR BOTON O NO
        this.crearBoton=undefined
        //FUNCION DEL BOTON SI SE CREA
        this.funcionBoton=undefined
        //TEXTO DEL BOTON
        this.textoBoton="" 
        //USUARIOLOGUEADO
        this.usuario=undefined
    }

    template(){
        const DIVPRINCIPAL = document.createElement("div")
        const H1 = document.createElement("h1")
        H1.textContent = this.mensajeFichas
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
            if(this.crearBoton){
                const BOTON = document.createElement("button")
                BOTON.textContent=this.textoBoton
                BOTON.id=`boton`
                BOTON.addEventListener("click",()=>{
                    this.funcionBoton(ficha,this.usuario)  
                })
                DIVCONTENEDOR.appendChild(BOTON)
            }
            DIVPRINCIPAL.appendChild(DIVCONTENEDOR)
    });
    return DIVPRINCIPAL
    }
estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `

        fichas-app {
            display: block;
            width: 100%;
        }

        fichas-app * {
            box-sizing: border-box;
        }

        /* CUADRICULA AUTOMATICA */

        fichas-app > div {
            display: grid;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(100%, 300px), 1fr)
            );
            gap: 24px;
            width: 100%;
            align-items: stretch;
            justify-items: start;
        }

        /* TITULOS DE SECCION */

        fichas-app h1 {
            grid-column: 1 / -1;
            width: 100%;
            margin: 15px 0 10px;
            padding: 0;
            color: var(--texto);
            font-size: 2rem;
            font-weight: 800;
            font-style: normal;
            text-transform: none;
            letter-spacing: -0.5px;
            text-align: left;
            border: none;
        }

        fichas-app h1::before {
            content: "GYMTRACKER / ENTRENAMIENTO";
            display: block;
            margin-bottom: 12px;
            color: var(--verde);
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 3px;
        }

        /* TARJETAS */

        fichas-app > div > div {
            display: flex;
            flex-direction: column;
            width: 100%;
            min-width: 0;
            max-width: 380px;
            background: var(--superficie);
            border: 1px solid #ffffff12;
            border-radius: 16px;
            overflow: hidden;
            transition: transform 0.25s ease,
                        border-color 0.25s ease,
                        box-shadow 0.25s ease;
        }

        fichas-app > div > div:hover {
            transform: translateY(-5px);
            border-color: #84cc1660;
            box-shadow: 0 15px 30px #00000060;
        }

        /* CONTENEDOR DE IMAGEN */

        fichas-app > div > div > div:first-child {
            position: relative;
            overflow: hidden;
            background: #1c2515;
        }

        fichas-app a {
            display: block;
            position: relative;
            overflow: hidden;
        }

     fichas-app img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        height: auto;
        object-fit: contain;
        object-position: center;
        background-color: #000;
        transition: transform 0.4s ease;
}

        fichas-app a:hover img {
            transform: scale(1.07);
        }

        /* INDICADOR DE ACCESO */

        fichas-app a::after {
            content: "Ver ejercicios ↗";
            position: absolute;
            right: 12px;
            bottom: 12px;
            padding: 8px 12px;
            background: #000000b0;
            backdrop-filter: blur(8px);
            color: var(--texto);
            border: 1px solid #ffffff20;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 600;
            transition: 0.25s ease;
        }

        fichas-app a:hover::after {
            background: var(--verde);
            color: #10150b;
            border-color: var(--verde);
        }

        /* INFORMACION */

        fichas-app > div > div > div:nth-child(2) {
            flex: 1;
            padding: 22px;
            text-align: left;
        }

        /* NOMBRE */

        fichas-app p:first-child {
            margin: 0 0 12px;
            color: var(--texto);
            font-size: 1.3rem;
            font-weight: 800;
            font-style: normal;
            text-transform: none;
            letter-spacing: -0.3px;
            line-height: 1.3;
        }

        /* DESCRIPCION */

        fichas-app p:last-child {
            margin: 0;
            color: #a2aa9e;
            font-size: 0.9rem;
            font-weight: 400;
            line-height: 1.6;
        }

        /* BOTONES */

        fichas-app button {
            display: block;
            width: calc(100% - 44px);
            margin: auto 22px 22px;
            padding: 12px 16px;
            background: var(--verde);
            color: #10150b;
            border: 1px solid var(--verde);
            border-radius: 8px;
            font-family: inherit;
            font-size: 0.85rem;
            font-weight: 700;
            font-style: normal;
            text-transform: none;
            letter-spacing: 0;
            cursor: pointer;
            transition: 0.2s ease;
        }

        fichas-app button:hover {
            background: #a3e635;
            border-color: #a3e635;
            color: #10150b;
        }

        fichas-app button:active {
            transform: scale(0.97);
        }

        /* BOTONES DE BAJA */

        #rutinas > fichas-app:first-of-type button {
            background: transparent;
            color: #a2aa9e;
            border: 1px solid #ffffff20;
        }

        #rutinas > fichas-app:first-of-type button:hover {
            background: #ef444415;
            color: #f87171;
            border-color: #ef444470;
        }

        /* ACCESIBILIDAD */

        fichas-app button:focus-visible,
        fichas-app a:focus-visible {
            outline: 2px solid var(--verde);
            outline-offset: -3px;
        }

        /* RESPONSIVE */

        @media (max-width: 600px) {

            fichas-app > div {
                gap: 16px;
            }

            fichas-app > div > div {
                max-width: none;
            }

            fichas-app h1 {
                font-size: 1.6rem;
            }

            fichas-app > div > div > div:nth-child(2) {
                padding: 18px;
            }

            fichas-app button {
                width: calc(100% - 36px);
                margin: auto 18px 18px;
            }
        }
    `

    return STYLE
}
    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
    
}
customElements.define("fichas-app",Fichas)
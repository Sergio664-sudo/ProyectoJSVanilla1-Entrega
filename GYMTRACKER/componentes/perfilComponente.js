export class PerfilFicha extends HTMLElement{
    constructor(){
        super()
        //USUARIO PARA EXTRAER LA INFORMACION Y PINTAR LA FICHA
        this.perfil={}
        //CAMPO NOMBRE USUARIO
        this.nombreUsuario=""
        //CAMPO PHOTO
        this.photo=""
        //CAMPO PARA BUSCAR USUARIO Y PODER MODIFICAR EL USUARIO
        this.buscador=""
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
        const BOTONMODIFICARPERFIL = document.createElement("button")
        BOTONMODIFICARPERFIL.textContent="Modifique su perfil"
        BOTONMODIFICARPERFIL.addEventListener("click",()=>{
            this.dispatchEvent(new CustomEvent("modificarSuPerfil",{
                bubbles:true,
                detail:this.buscador
            }))
        })
        DIVINFO.appendChild(BOTONMODIFICARPERFIL)
        DIVINFOCONTENEDOR.appendChild(DIVINFO)
        DIVPRINCIPAL.append(DIVNOMBRE,DIVINFOCONTENEDOR)
        return DIVPRINCIPAL
    }

estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `

        perfil-app {
            display: block;
            width: 100%;
        }
        button {
    grid-column: 1 / -1;
    width: 100%;
    padding: 16px 24px;
    background: #84CC16;
    color: #141814;
    border: 1px solid #84CC16;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 3px;
    cursor: pointer;
    transition: all 0.25s ease;
}

button:hover {
    background: #141814;
    color: #84CC16;
    box-shadow: 0 0 20px rgba(132, 204, 22, 0.2);
}

button:active {
    transform: scale(0.98);
}
        perfil-app * {
            box-sizing: border-box;
        }

        /* CONTENEDOR PRINCIPAL */

        perfil-app > div {
            width: calc(100% - 40px);
            max-width: 1100px;
            margin: 60px auto;
            background: var(--superficie);
            border: 1px solid #ffffff12;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 60px #00000080;
        }

        /* CABECERA DEL PERFIL */

        perfil-app > div > div:first-child {
            position: relative;
            padding: 45px 40px;
            background: linear-gradient(
                110deg,
                #293d16,
                #141814 75%
            );
            border-bottom: 2px solid var(--verde);
        }

        perfil-app > div > div:first-child::before {
            content: "GYMTRACKER / AREA PERSONAL";
            display: block;
            color: var(--verde);
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 4px;
            margin-bottom: 20px;
        }

        perfil-app h1 {
            margin: 0;
            padding: 0;
            border: none;
            color: var(--texto);
            font-size: clamp(1.6rem, 3vw, 2.8rem);
            font-weight: 900;
            font-style: italic;
            text-transform: uppercase;
            text-align: left;
            letter-spacing: -1px;
        }

        /* CONTENEDOR DE INFORMACION */

        perfil-app > div > div:last-child {
            display: flex;
            align-items: center;
            gap: 35px;
            padding: 40px;
        }

        /* FOTO OPCIONAL */

        perfil-app img {
            display: block;
            width: 160px;
            height: 160px;
            object-fit: cover;
            border: 3px solid var(--verde);
            border-radius: 50%;
            box-shadow: 0 0 30px #84cc1625;
        }

        /* CUADRICULA DE INFORMACION */

        perfil-app > div > div:last-child > div:last-child {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
            flex: 1;
            min-width: 0;
        }

        perfil-app > div > div:last-child > div:last-child::before {
            content: "INFORMACION PERSONAL";
            grid-column: 1 / -1;
            color: var(--bronce);
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 3px;
            margin-bottom: 10px;
        }

        /* TARJETAS */

        perfil-app p {
            display: flex;
            align-items: center;
            min-height: 85px;
            margin: 0;
            padding: 22px;
            background: #0a0c0a;
            border: 1px solid #ffffff0c;
            border-radius: 10px;
            color: var(--texto);
            font-size: 1rem;
            font-weight: 500;
            letter-spacing: 0.5px;
            overflow-wrap: anywhere;
            transition: 0.25s ease;
        }

        perfil-app p:hover {
            background: #1c2515;
            border-color: var(--verde);
            transform: translateY(-3px);
        }

        /* PIE DECORATIVO */

        perfil-app > div::after {
            content: "DISCIPLINA · FUERZA · PROGRESO";
            display: block;
            padding: 25px;
            border-top: 1px solid #ffffff10;
            color: var(--verde);
            font-size: 0.75rem;
            font-weight: 700;
            font-style: italic;
            letter-spacing: 4px;
            text-align: center;
        }

        /* RESPONSIVE */

        @media (max-width: 750px) {

            perfil-app > div {
                margin: 30px auto;
            }

            perfil-app > div > div:first-child {
                padding: 30px 25px;
            }

            perfil-app > div > div:last-child {
                flex-direction: column;
                padding: 25px;
            }

            perfil-app > div > div:last-child > div:last-child {
                width: 100%;
                grid-template-columns: 1fr;
            }

            perfil-app p {
                min-height: 65px;
                padding: 18px;
            }

            perfil-app > div::after {
                letter-spacing: 2px;
            }
        }
    `

    return STYLE
}
    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
}
customElements.define("perfil-app",PerfilFicha)
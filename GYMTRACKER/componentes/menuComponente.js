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
    estilos(){
    const STYLE = document.createElement("style")

    STYLE.textContent = `
        menu-app {
            display: block;
            width: 100%;
            background-color: var(--fondo);
            border-bottom: 2px solid var(--bronce);
        }

        menu-app > div {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 30px;
            padding: 20px 40px;
        }

        /* LOGO */

        menu-app .logo {
            display: block;
            width: 350px;
            max-width: 100%;
            height: auto;
            transition: 0.25s ease;
        }

        menu-app .logo:hover {
            filter: brightness(1.15);
        }

        /* PARTE DERECHA */

        menu-app > div > div:last-child {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 15px;
        }

        /* LEMA Y USUARIO */

        menu-app .lema {
            margin: 0;
            color: var(--verde);
            font-size: 0.85rem;
            font-weight: 700;
            font-style: italic;
            letter-spacing: 3px;
            text-transform: uppercase;
            text-align: right;
        }

        menu-app .nombre-usuario {
            margin: 10px 0 0;
            color: var(--bronce);
            font-size: 1.4rem;
            font-weight: 900;
            font-style: italic;
            text-transform: uppercase;
            text-align: right;
        }

        /* NAVEGACION */

        menu-app nav {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex-wrap: wrap;
            gap: 15px;
        }

        menu-app nav a {
            display: inline-block;
            padding: 10px 20px;
            background-color: var(--superficie);
            color: var(--texto);
            border: 1px solid var(--bronce);
            border-radius: 6px;
            text-decoration: none;
            text-transform: uppercase;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 1px;
            cursor: pointer;
            transition: 0.25s ease;
        }

        menu-app nav a:hover {
            color: var(--verde);
            border-color: var(--verde);
            box-shadow: 0 0 15px #84cc1640;
            transform: translateY(-2px);
        }

        menu-app nav a:active {
            transform: scale(0.95);
        }

        /* CERRAR SESION */

        menu-app nav a:not([href]) {
            color: var(--bronce);
        }

        menu-app nav a:not([href]):hover {
            color: var(--verde);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {

            menu-app > div {
                flex-direction: column;
                padding: 20px;
                gap: 20px;
            }

            menu-app .logo {
                width: 280px;
            }

            menu-app > div > div:last-child {
                align-items: center;
            }

            menu-app .lema,
            menu-app .nombre-usuario {
                text-align: center;
            }

            menu-app nav {
                justify-content: center;
            }
        }

        @media (max-width: 600px) {

            menu-app .logo {
                width: 240px;
            }

            menu-app .lema {
                font-size: 0.7rem;
                letter-spacing: 2px;
            }

            menu-app .nombre-usuario {
                font-size: 1.1rem;
            }

            menu-app nav a {
                padding: 8px 12px;
                font-size: 0.75rem;
            }
        }
    `

    return STYLE
}
    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
}
customElements.define("menu-app",MenuComponente)
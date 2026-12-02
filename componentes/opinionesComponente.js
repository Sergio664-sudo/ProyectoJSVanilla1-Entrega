export class OpinionesComponente extends HTMLElement{
    constructor(){
        super()
        //LISTA DE OPINIONES PARA PINTAR
        this.opiniones=[]
        //EMPRESA NOMBRE
        this.empresaNombre=""
        //CAMPO PARA IDENTIFICAR USUARIO
        this.campoIdentificador=""
        //CAMPO PARA IDENTIFICAR LA OPINION
        this.campoOpinion=""
    }
    template(){
        const DIVPRINCIPAL = document.createElement("div")
        const DIVFIJO = document.createElement("div")
        const DIVMOVIL = document.createElement("div")
        const PARRAFONOMBREEMPRESA = document.createElement("p")
        DIVFIJO.appendChild(PARRAFONOMBREEMPRESA)
        PARRAFONOMBREEMPRESA.textContent=`La comunidad de ${this.empresaNombre}`
        let h2Usuario=document.createElement("h2")
        let parrafoOpinion=document.createElement("p")
        h2Usuario.textContent= this.opiniones[0][this.campoIdentificador]
        parrafoOpinion.textContent=this.opiniones[0][this.campoOpinion]
        DIVMOVIL.append(h2Usuario,parrafoOpinion)
        let contador=1
        setInterval(()=>{    
            DIVMOVIL.style.opacity = "0"
            setTimeout(()=>{   
                h2Usuario.textContent = this.opiniones[contador][this.campoIdentificador]
                parrafoOpinion.textContent=this.opiniones[contador][this.campoOpinion]
                contador++;
                if(contador == this.opiniones.length){
                contador=0
                }
                DIVMOVIL.style.opacity = "1"
            },500)    
        },5000)
        DIVPRINCIPAL.className = "opiniones-principal"
        DIVFIJO.className = "opiniones-fijo"
        DIVMOVIL.className = "opiniones-movil"
        DIVPRINCIPAL.append(DIVFIJO,DIVMOVIL)
        return DIVPRINCIPAL
    }
    estilos(){
        const STYLE = document.createElement("style")

STYLE.textContent = `
    opiniones-app {
    display: block;
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    box-sizing: border-box;
}

    opiniones-app .opiniones-principal {
        background: #141814;
        border: 1px solid rgba(132, 204, 22, 0.20);
        border-radius: 12px;
        padding: 22px;
        text-align: center;
        box-sizing: border-box;
    }

    opiniones-app .opiniones-fijo p {
        color: #C9A45C;
        font-size: 0.75rem;
        font-weight: bold;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin: 0;
    }

    opiniones-app .opiniones-movil {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 150px;
        opacity: 1;
        transition: opacity 500ms ease;
    }

    opiniones-app .opiniones-movil::before {
        content: "“";
        color: #84CC16;
        font-size: 3rem;
        line-height: 1;
    }

    opiniones-app .opiniones-movil h2 {
        order: 2;
        color: #84CC16;
        font-size: 1rem;
        margin: 12px 0 0;
    }

    opiniones-app .opiniones-movil h2::before {
        content: "— ";
    }

    opiniones-app .opiniones-movil p {
        order: 1;
        color: #E8EAE6;
        font-size: 0.9rem;
        font-style: italic;
        line-height: 1.6;
        margin: 0;
        overflow-wrap: anywhere;
    }

    @media (max-width: 600px) {
        opiniones-app .opiniones-principal {
            padding: 16px;
        }
    }
    `
    return STYLE
    }
    connectedCallback(){
        this.replaceChildren(this.estilos(),this.template())
    }
}
customElements.define("opiniones-app",OpinionesComponente)
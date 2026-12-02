import { guardarDatos,readDato,modificarDato} from "./crud.js"

//FUNCION CARGAR ARCHIVOS CON OBJETOS JSON
export async function cargarDatosJSON(url) {
    try{
        if(typeof url != "string" || url.trim()==""){
            throw new Error("La url no es una cadena valida.")
        }
        const RESPONSE = await fetch(url)
        if(!RESPONSE.ok){
            throw new Error(`ERROR ${RESPONSE.status}`)
        }
        return await RESPONSE.json()
    }catch(error){
        console.log(error)
        throw error;
    }
}

//FUNCION QUE DEVUELVE UN COMPONENTE MENU-APP
export function pintarCabecera(lema,navegador,usuario,ruta){
    const CABECERA = document.createElement("menu-app")
    CABECERA.logo="../imagenes/logo.png"
    CABECERA.lema=lema
    CABECERA.navegador=navegador
    CABECERA.usuario=usuario
    CABECERA.mensaje="¡¡¡Empieza tu progreso!!!"
    CABECERA.index=ruta
    return CABECERA;
}

//FUNCION QUE DEVUELVE UN COMPONENTE FOOTER-APP
export function pintarFooter(lema,redes){
    const FOOTER = document.createElement("footer-app")
    FOOTER.logo="../imagenes/logo.png"
    FOOTER.lema=lema
    FOOTER.redes=redes
    FOOTER.marca="GYM|TRACKER"
    FOOTER.delimitador="|"
    return FOOTER;
}
export function pintarOpiniones(opiniones,nombreEmpresa){
    const OPINIONES = document.createElement("opiniones-app")
    OPINIONES.opiniones=opiniones
    OPINIONES.empresaNombre=nombreEmpresa
    OPINIONES.campoIdentificador="nombre"
    OPINIONES.campoOpinion="opinion"
    return OPINIONES
}

//FUNCION FILTRAR RUTINAS PARA UN USUARIO
export function filtrar(objeto,lista,filtro){
    return lista.filter(elementoLista=> elementoLista[filtro] === objeto[filtro])
}

//CERRAR SESION Y ELIMINAR EL SESSION STORAGE
export function cerrarSession(){
    sessionStorage.removeItem("usuario")
    window.location="../htmls/login.html"
}

//VENTANA PARA CERRAR SESION
export function crearDialogo(mensaje, accion) {
    //DIALOG ES UNA VENTANA DE HTML
    const DIALOG = document.createElement("dialog")
    const PARRAFO = document.createElement("p")
    const CONFIRMAR = document.createElement("button")
    const CANCELAR = document.createElement("button")

    PARRAFO.textContent = mensaje
    CONFIRMAR.textContent = "Confirmar"
    CANCELAR.textContent = "Cancelar"

    CONFIRMAR.addEventListener("click", () => {
        DIALOG.close()
        accion()
    })

    CANCELAR.addEventListener("click", () => {
        DIALOG.close()
    })

    DIALOG.addEventListener("close", () => {
        DIALOG.remove()
    })

    DIALOG.append(PARRAFO, CONFIRMAR, CANCELAR)
    document.body.appendChild(DIALOG)

    //BLOQUEA TODA LA PAGINA SOLO SE PUEDE INTERACTUAR CON DIALOG
    DIALOG.showModal()
}

//FUNCION PARA GENERAR EL LEMA
export function generarLema(){
    const LEMAS = [
        "DESPIERTA · LUCHA · CONQUISTA",
        "DISCIPLINA · FUERZA · PROGRESO",
        "RESISTE · SUPERA · DOMINA",
        "DESCANSA · RECUPERA · RENACE"
    ]
    const HORA = new Date().getHours()
    if(HORA<=5){
        return LEMAS[0]
    }else if(HORA<=11){
        return LEMAS[1]
    }else if(HORA<=17){
        return LEMAS[2]
    }else{
        return LEMAS[3]
    }
}

//GENERAR UNA COOKIE
function generarCookie(elemento,valor,segundosCaducidad){
    document.cookie=`${elemento}=${valor};path=/;max-age=${segundosCaducidad}`
}

//RECUPERAR UNA COOKIE
export function recuperarCookie(nombreCookie){
    const COOKIES = document.cookie.split(";")

    let cookie=COOKIES.find(cookie=>cookie.split("=")[0].trim() == nombreCookie)

    if(!cookie){
        return undefined
    }

    return cookie.split("=")[1]
}

//CALCULAR EL TIEMPO DE LA COOKIE LEMA CON LA QUE PINTARE UN LEMA DETERMINANDO LA HORA QUE SEA
function calcularCaducidadLema(){
    const HORA = new Date()
    let horaRestante

    if(HORA.getHours() <= 5){
        horaRestante = 6 - HORA.getHours()
    }else if(HORA.getHours() <= 11){
        horaRestante = 12 - HORA.getHours()
    }else if(HORA.getHours() <= 17){
        horaRestante = 18 - HORA.getHours()
    }else{
        horaRestante = 24 - HORA.getHours()
    }
    return (horaRestante * 3600) - ((HORA.getMinutes() * 60) + HORA.getSeconds())
}

//GENERA LA COOKIE CON SU LEMA SI AL RECUPERAR LA COOKIE LEMA RECIBE EL VALOR UNDEFINED
export function generarCookieLema(){
    if(recuperarCookie("lema") === undefined){
        generarCookie("lema", generarLema(), calcularCaducidadLema())
    }
}
//FUNCION PARA MODIFICAR EL PERFIL  LE PASAMOS UN USUARIO Y GENERA UN DIALOG CON UN FORM DENTRO
export function modificarSuPerfil(usuario){
    const DIALOG = document.createElement("dialog")
    const FORM = document.createElement("form")
    let pass;
    let {id_usuario,fechaRegistro,...usuarioModificar}=usuario
    Object.entries(usuarioModificar).forEach(([campo,value])=>{
        const LABEL = document.createElement("label")
        LABEL.textContent=campo
        const INPUT = document.createElement("input")
        INPUT.value=value
        INPUT.id=`modificar${campo}`
        INPUT.name=campo
        LABEL.appendChild(INPUT)
        FORM.appendChild(LABEL)
        if(campo=="contraseña"){
            pass=value
        }
    })
    const LABEL = document.createElement("label")
    LABEL.textContent="Confirmar contraseña"
    const INPUT = document.createElement("input")
    INPUT.id="modificarconfirmarcontraseña"
    INPUT.name="confirmarContraseña"
    INPUT.value=pass
    LABEL.appendChild(INPUT)
    FORM.appendChild(LABEL)
    const BOTONMODIFICAR = document.createElement("button")
    BOTONMODIFICAR.textContent="Confirmar"
    BOTONMODIFICAR.addEventListener("click",()=>{
        //SI AL COMPROBAR X CAMPOS ESTAN BIEN MODIFICO SI NO IMPLEMENTAMOS ERROR
        if(comprobarModificacion(usuario,FORM)){
            const datosFormularioParaCambiarUsuario = Object.fromEntries(new FormData(FORM))
            let {confirmarContraseña,...usuarioModificado}=datosFormularioParaCambiarUsuario
            Object.entries(usuarioModificado).forEach(([campo,valor])=>{
                if(campo=="email" || campo=="usuario"){
                    valor=valor.trim().toLowerCase()
                }
                modificarDato("usuarios",localStorage,"id_usuario",usuario.id_usuario,campo,valor)
            })
            let usuarioSession=readDato("usuarios",localStorage,"id_usuario",usuario.id_usuario)
            let {contraseña,...usuarioSinContraseña}=usuarioSession
            guardarDatos("usuario",sessionStorage,JSON.stringify(usuarioSinContraseña))
            alert("CAMBIADOOOO")
            DIALOG.close()
            window.location.href="../htmls/perfil.html"
        }
    })
    const BOTONSALIR = document.createElement("button")
    BOTONSALIR.textContent="Cancelar"

    BOTONSALIR.addEventListener("click",()=>{
        DIALOG.close()
        window.location.href="../htmls/perfil.html"
    })
    DIALOG.append(FORM,BOTONMODIFICAR,BOTONSALIR)
    document.body.appendChild(DIALOG)
    DIALOG.showModal()
}
//VALIDACIONES PARA MODIFICAR EL PERFIL PASA IGUAL QUE AL CREAR EL USUARIO
//NO PUEDE HABER EMAILS NI USUARIOS DUPLICADOS
function comprobarModificacion(usuario,form){
    const datos = Object.fromEntries(new FormData(form))
    let valido=true
    if(datos.contraseña != datos.confirmarContraseña){
        alert("Las contraseñas no coinciden.")
        valido=false
    }
    if(usuario.usuario != datos.usuario){
        if(readDato("usuarios",localStorage,"usuario",datos.usuario.trim().toLowerCase())){
            alert("El usuario no está disponible.")
            valido=false
        }
    }
    if(usuario.email != datos.email){
        if(readDato("usuarios",localStorage,"email",datos.email.trim().toLowerCase())){
            alert("Email ya registrado.")
            valido=false
        }
    }
    return valido;
}
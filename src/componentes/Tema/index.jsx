import "./tema.estilos.css"

export function Tema({ tema }){
    return(
        <h3 className="titulo-temas">
            {tema.nome}
        </h3>
    )
}
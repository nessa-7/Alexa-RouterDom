//ruta raiz: primer componente en llamarse

import { useNavigate } from "react-router-dom"

function Home(){
    const navigate = useNavigate()
    const llevarhome = () => {
        navigate('/dash')
    }
    return(
        <div>
            <h1>Bienvenido a la pagina Home 🐈‍⬛</h1>
            <button onClick={llevarhome}>Dashboard</button>
        </div>
    )
}

export default Home
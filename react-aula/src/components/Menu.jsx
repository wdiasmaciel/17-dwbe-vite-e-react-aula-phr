import { Link } from 'react-router-dom'
import '../App.css'

export default function menu() {
    return (

        <nav>

            <Link className='botao' to="/produtos">
                Produtos
            </Link>

            <Link className='botao' to="/login">
                Login
            </Link>

        </nav>

    );

}

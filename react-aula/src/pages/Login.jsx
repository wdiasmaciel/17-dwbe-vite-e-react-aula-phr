import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import { useNavigate } from "react-router-dom";
import "../styles/estilo.css";

export default function Login() {
    const { usuario, setUsuario } = useContext(AuthContext);

    const navigate = useNavigate();

    function entrar(event) {
        event.preventDefault();

        const dados = new FormData(event.currentTarget);
        const novoUsuario = {
            nome: dados.get("nome").trim(),
            email: dados.get("email").trim(),
        };

        setUsuario(novoUsuario);

        localStorage.setItem("usuario", JSON.stringify(novoUsuario));
        
        navigate("/produtos");
    }

    function logout() {
        setUsuario(null);
        localStorage.removeItem("usuario");
    }

    if (usuario) {
        return (
            <main>
                <h1>Você está conectado</h1>
                <p>{usuario.nome} ({usuario.email})</p>
                <button className="formulario-botao" type="button" onClick={logout}>
                    Sair
                </button>
            </main>
        );
    }

    return (
        <main>
            <h1>Página de Login</h1>

            <form className="formulario" onSubmit={entrar}>
                <label>
                    Nome
                    <input name="nome" type="text" autoComplete="name" required />
                </label>

                <label>
                    E-mail
                    <input name="email" type="email" autoComplete="email" required />
                </label>

                <label>
                    Senha
                    <input name="senha" type="password" autoComplete="current-password" required />
                </label>

                <button className="formulario-botao" type="submit">
                    Entrar
                </button>
            </form>
        </main>
    );
}
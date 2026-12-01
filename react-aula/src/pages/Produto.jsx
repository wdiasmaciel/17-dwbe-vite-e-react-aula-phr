import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/estilo.css";

export default function Produto() {
    const { usuario } = useContext(AuthContext);
    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    async function buscarProduto() {

        const token = '123456789';
        
        try {
            setCarregando(true);

            const resposta = await fetch("https://fakestoreapi.com/products/1", {
                "headers": {
                    "Content-Type": "application/json",

                    "Authorization":
                        `Bearer ${token}`
                }
            });

            if (!resposta.ok) {
                throw new Error("Não foi possível carregar o produto.");
            }

            const dados = await resposta.json();

            setProduto(dados);

        } catch (e) {
            setErro(`Erro ao carregar produto: ${e.message}`);
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        buscarProduto();
    }, []);

    return (
        <main className="painel">
            <h1>Página de Produto</h1>
            <p>Usuário: {usuario.nome} ({usuario.email})</p>

            {carregando && <p>Carregando produto...</p>}

            {erro && <p>{erro}</p>}

            {produto && (
                <article className="card">
                    <img
                        className="card-imagem"
                        src={produto.image}
                        alt={produto.title}
                    />
                    <div className="card-conteudo">
                        <span className="card-etiqueta">{produto.category}</span>
                        <h2>{produto.title}</h2>
                        <p className="card-texto">{produto.description}</p>
                        <strong className="card-valor">
                            R$ {produto.price.toFixed(2)}
                        </strong>
                    </div>
                </article>
            )}
        </main>
    );
}

export default function Produto() {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    produto = fetch('https://fakestoreapi.com/products/1' 
        headers: {
        "Content-Type": "application/json",

        "Authorization":
            `Bearer ${token}`
    });
    return (
        <>
            <h1>Página de Produto</h1>
            <p>Usuário: {usuario.nome}: {usuario.email}</p>
        </>
    );
}

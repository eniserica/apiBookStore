//permitindo a criacao desse token na hora da aplicacao 

import jwt from "jsonwebtoken"

const senhaToken = "SENHASUPERSEGURA"
//criar token
const createUserToken = async(usuario, request, response)=>{
    //assinatura do token
    const token = jwt.sign(
        {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            papel: usuario.papel,
        },
        senhaToken,
        {
            expiresIn: '12h'
        }
    );
    response.status(200).json({mensagem: "Voce está logado", token, usuarioId: usuario.id})
};

export default createUserToken;
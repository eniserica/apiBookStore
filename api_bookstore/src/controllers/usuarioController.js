import createUserToken from "../helpers/create-user-token.js";
import { usuarioModel } from "../models/associations.js";
import bcrypt from 'bcryptjs'
import createUserToken from "../helpers/create-user-token.js";

export const criarUsuario = async (req, res) => {
    const { nome, email, senha, papel} = req.body;
   
    if (!nome) {
        res.status(400).json({ mensagem: "nome é obrigatorio" });
        return;
    }
    if (!email) {
        res.status(400).json({ mensagem: "email é obrigatorio" });
        return;
    }
    if (!senha) {
        res.status(400).json({ mensagem: "senha é obrigatorio" });
        return;
    }
    if (!papel) {
        res.status(400).json({ mensagem: "papel é obrigatorio" });
        return;
    }

    const salt = bcrypt.genSaltSync(12);
    const senhaCrypt = bcrypt.hashSync(senha, salt);

    const usuario = {
        nome,
        email,
        senha: senhaCrypt,
        papel
    };

    try {
        const novoUsuario = await usuarioModel.create(usuario);
        res.status(201).json(novoUsuario);
    } catch (error) {
        console.log(error);
        res.status(500).json("Internal server error");
    }
};


export const login = async (req, res) => {
    const {email, senha} = req.body

    if (!email) {
        res.status(400).json({ mensagem: "email é obrigatorio" });
        return;
    }
    if (!senha) {
        res.status(400).json({ mensagem: "senha é obrigatorio" });
        return;
    }

    try {
        const usuario = await usuarioModel.findOne({
            where: {
                email
            }
        })

        if(!usuario){
             res.status(404).json({ mensagem: "e-mail não encontrado" });
            return;
        }

        const compararSenha= bcrypt.compareSync(senha, usuario.senha)
        if(!compararSenha){
            res.status(404).json({mensagem: "Senha incorreta"})
            return
        }

        await createUserToken(usuario, request, response)
       
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "Erro interno do servido ao fazer o login"})
    }
};

export const updateUsuario = async (req, res) => {};
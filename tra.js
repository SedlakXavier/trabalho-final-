//npm init//
//npm i express//


const express = require("express")
const app = express()
const port = 3000
app.use(express.json())


//npm i bcrypt//
const bcrypt = require("bcrypt")

const db = require("./db")

app.post("/cliente", async (req, res ) => {
    try {
        const cliente = req.body
        const senhaCRIPT = bcrypt.hashSync(cliente.senha, 10)
        cliente.senha = senhaCRIPT
       
        const resultado = await db.pool.query(
            `INSERT INTO CLIENTE (
                NOME, CPF, EMAIL, CELULAR, SENHA
             ) VALUES (?,   ?,   ?,   ?,  ?)`,
             [cliente.nome, cliente.cpf, cliente.email,
              cliente.celular,cliente.senha]


        )
        res.status(201). json({
            mensagem : "Cliente cadastrado ID: " + resultado[0].insertId
        })

    }catch (error) {
        res.status (500).json({erro: error.message})
    }
})

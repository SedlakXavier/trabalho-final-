const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

const bcrypt = require("bcrypt");
const db = require("./db");

app.post("/cliente", async (req, res) => {
    try {
        const cliente = req.body;
        const senhaCRIPT = await bcrypt.hash(cliente.senha, 10);
        cliente.senha = senhaCRIPT;

        const resultado = await db.pool.query(
            `INSERT INTO CLIENTE (NOME, CPF, EMAIL, CELULAR, SENHA) VALUES (?, ?, ?, ?, ?)`,
            [cliente.nome, cliente.cpf, cliente.email, cliente.celular, cliente.senha]
        );

        res.status(201).json({
            mensagem: "Cliente cadastrado ID: " + resultado[0].insertId
        });
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get("/cliente", async (req, res) => {
    try {
        const [linhas] = await db.pool.query("SELECT ID, NOME, CPF, EMAIL, CELULAR FROM CLIENTE");
        res.status(200).json(linhas);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [linhas] = await db.pool.query(
            "SELECT ID, NOME, CPF, EMAIL, CELULAR FROM CLIENTE WHERE ID = ?",
            [id]
        );

        if (linhas.length === 0) {
            return res.status(404).json({ mensagem: "Cliente não encontrado" });
        }

        res.status(200).json(linhas[0]);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.put("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, cpf, email, celular } = req.body;

        const [resultado] = await db.pool.query(
            `UPDATE CLIENTE SET NOME = ?, CPF = ?, EMAIL = ?, CELULAR = ? WHERE ID = ?`,
            [nome, cpf, email, celular, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Cliente não encontrado para atualização" });
        }

        res.status(200).json({ mensagem: "Cliente atualizado com sucesso" });
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.delete("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [resultado] = await db.pool.query("DELETE FROM CLIENTE WHERE ID = ?", [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Cliente não encontrado para remoção" });
        }

        res.status(200).json({ mensagem: "Cliente removido com sucesso" });
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});


app.post("/login", async (req,res) => {
 try{
    const user = req.body
    const resultado = await db.pool.query(
"SELECT EMAIL, SENHA FROM CLIENTE WHERE EMAIL = EMAIL= ?",[user,email]
)
const dados_db = resultado [0][0]
if(!dados_db) {
    return res.status(401).json({msg: "Email não cadastro!"})
}
    }catch(error){
        res.status(500).json({erro: error.message})
    }
})

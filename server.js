const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'Gerenciador_de_tarefas'
});

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});

app.get('/tarefasGet', (req, res) => {
    const sql = "SELECT * FROM tarefas";

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

app.post('/tarefasPost', (req, res) => {
    const { nome, texto, area } = req.body;
    const sql = "INSERT INTO tarefas (nome, texto, area) VALUES (?, ?, ?)";

    db.query(sql, [nome, texto, area], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

app.put('/tarefasUpdate/:id', (req, res) => {
    const { id } = req.params;
    const { nome, texto, area } = req.body;
    const sql = "UPDATE tarefas SET nome = ?, texto = ?, area = ? WHERE id = ?";

    db.query(sql, [nome, texto, area, id], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

app.delete('/tarefasDelete/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM tarefas WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

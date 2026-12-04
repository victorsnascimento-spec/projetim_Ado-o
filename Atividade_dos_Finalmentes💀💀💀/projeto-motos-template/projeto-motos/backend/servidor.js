//-imports
import express from "express";
import { fileURLToPath } from "node:url";
import { manipuladorLeads, manipuladorManu } from "./manipulador/manipulador.js";

//config server
export const app = express();
app.use(express.json());

//fazer o back ver o front
//caminho da pasta
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

app.use(express.static(pastaFront));
app.use(express.urlencoded({ extended: true }));

//-rota
//rota 1 LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html")
});

app.get("/manutencaocao", (req, res) => {
    res.redirect("/pages/entrada-manutencao.html")
});

//rota 2 leads
app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({ mensagem: "Cadastro realizado com sucesso! ;)" })

    }
    catch (error) {
        res.status(400).json({ error: error.messagem });
        console.log("Erro", error)
    }
});

//post do form de manutenção
app.post("/manutencao", async (req, res) => {
    try {
        const manutencao = await manipuladorManu(req.body);
        res.status(201).json({mensagem: "Entrada da manutenção realizada com sucesso"});
    }
    catch (error) {
        res.status(400).json({ error: error.messagem });
        console.log("Erro", error)
    }
});

//-funcoes auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
});
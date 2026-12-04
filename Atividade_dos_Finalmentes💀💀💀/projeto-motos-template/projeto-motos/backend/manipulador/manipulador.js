//-import
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

//configuracoes
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, '..', 'BD', "tabela_leads.json");
const caminhoDadosManu = path.join(__dirname, '..', 'BD', "tabela_manutencao.json");

//-logica
export async function listarTodos(tabela) {
    if (tabela === "tabela_leads") {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(conteudo);}

    if (tabela === "tabela_manutencao") {
    const conteudo = await fs.readFile(caminhoDadosManu, 'utf-8');
    return JSON.parse(conteudo);}
};

export async function salvarTodos(cadastros, tabela) {
    if (tabela === "tabela_leads"){
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');}
    if (tabela === "tabela_manutencao"){
    await fs.writeFile(caminhoDadosManu, JSON.stringify(cadastros, null, 2), 'utf-8');}
};

//Manipular o leads
export async function manipuladorLeads(dados) {
    const leads = await listarTodos("tabela_leads");
    const lead = {
        id: randomUUID(), 
        nome: dados.nome,
        email: dados.email
    };

    leads.push(lead);
    await salvarTodos(leads, "tabela_leads");
    return lead;
};

export async function manipuladorManu(dados) {
    const conteudo = await fs.readFile(caminhoDadosManu, 'utf-8');
    const manutencoes = JSON.parse(conteudo);
    const manutencao = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        modelo: dados.modelo,
        tipo_manutencao: dados.tipo_manutencao,
        data_entrada: dados.data_entrada,
        descricao: dados.descricao
    };

    manutencoes.push(manutencao);
    await fs.writeFile(caminhoDadosManu, JSON.stringify(manutencoes, null, 2), 'utf-8');
    return manutencao;
};


//-funcoes auxiliares
// app.js

import { Tarefa } from './classes.js';
import {
    gerarId,
    adicionarTarefa,
    removerTarefa,
    toggleTarefa,
    totalConcluidas
} from './utils.js';

let tarefas = [];

const form = document.getElementById("form");
const input = document.getElementById("input");
const lista = document.getElementById("lista");
const status = document.getElementById("status");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const texto = input.value.trim();

    if (!texto) {
        alert("Digite uma tarefa válida!");
        return;
    }

    const novaTarefa = new Tarefa(gerarId(), texto);

    tarefas = adicionarTarefa(tarefas, novaTarefa);

    input.value = "";
    render();
});

function render() {
    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span style="text-decoration:${tarefa.concluida ? 'line-through' : 'none'}">
                ${tarefa.titulo}
            </span>
            <button data-id="${tarefa.id}" class="toggle">✔</button>
            <button data-id="${tarefa.id}" class="delete">🗑</button>
        `;

        lista.appendChild(li);
    });

    atualizarStatus();
}

lista.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("toggle")) {
        tarefas = toggleTarefa(tarefas, id);
    }

    if (e.target.classList.contains("delete")) {
        tarefas = removerTarefa(tarefas, id);
    }

    render();
});

function atualizarStatus() {
    const total = tarefas.length;
    const concluidas = totalConcluidas(tarefas);

    status.textContent = `Total: ${total} | Concluídas: ${concluidas}`;
}
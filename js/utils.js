export const gerarId = () => Date.now();

export const adicionarTarefa = (lista, tarefa) => {
    return [...lista, tarefa]; // imutável
};

export const removerTarefa = (lista, id) => {
    return lista.filter(tarefa => tarefa.id !== id);
};

export const toggleTarefa = (lista, id) => {
    return lista.map(tarefa =>
        tarefa.id === id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
    );
};

export const buscarTarefa = (lista, id) => {
    return lista.find(tarefa => tarefa.id === id);
};

export const totalConcluidas = (lista) => {
    return lista.reduce((acc, tarefa) => {
        return tarefa.concluida ? acc + 1 : acc;
    }, 0);
};
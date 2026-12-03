const questions = ['A mensagem pede dinheiro, senha ou código de confirmação?', 'Existe pressão para agir imediatamente?', 'O remetente é desconhecido ou usa um número diferente do habitual?', 'Há um link ou anexo inesperado?', 'A mensagem promete prêmio ou vantagem boa demais?'];
const container = document.querySelector('#questions');
questions.forEach((q, i) => {
    const f = document.createElement('fieldset');
    const l = document.createElement('legend');
    l.textContent = q;
    f.append(l);
    ['Sim', 'Não', 'Não sei'].forEach((answer, j) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `q${i}`;
        input.value = String(j);
        input.required = true;
        label.append(input, document.createTextNode(answer));
        f.append(label);
    });
    container.append(f);
});
const form = document.querySelector('#quiz'), result = document.querySelector('#result');
form.addEventListener('submit', e => {
    e.preventDefault();
    const answers = [...new FormData(form).values()];
    const yes = answers.filter(x => x === '0').length, unknown = answers.includes('2');
    result.textContent = (yes ? 'Atenção: há sinais de alerta. Não clique nem envie dados ou dinheiro.' : unknown ? 'Há informações incertas. Não prossiga até confirmar a origem.' : 'Nenhum dos sinais perguntados foi identificado. Isso não garante segurança.') + ' Confirme a mensagem por um canal oficial ou por um contato que você já conhece.';
    result.focus();
});
form.addEventListener('reset', () => {
    result.textContent = '';
});
const update = () => {
    document.querySelector('#connection').textContent = navigator.onLine ? '' : 'Você está offline. Os guias disponíveis continuam funcionando.';
};
window.addEventListener('online', update);
window.addEventListener('offline', update);
update();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {
        console.warn('Cache offline indisponível');
    });
}
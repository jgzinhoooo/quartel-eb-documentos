const canCopy = typeof navigator.clipboard?.writeText === 'function';

if (canCopy) {
  for (const command of document.querySelectorAll('.command-list dt code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-command';
    button.textContent = 'Copiar';
    button.setAttribute('aria-label', 'Copiar comando ' + command.textContent);

    let reset;
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(command.textContent);
        button.textContent = 'Copiado';
      } catch {
        button.textContent = 'Selecione o comando';
      }
      reset = setTimeout(() => { button.textContent = 'Copiar'; }, 2200);
    });
    command.after(button);
  }
}

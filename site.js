const form = document.querySelector('#pedido');
const requestType = form.elements.namedItem('tipo');
const service = form.elements.namedItem('servico');

document.querySelectorAll('a[href="#pedido"]').forEach(link => {
  link.addEventListener('click', () => {
    requestType.selectedIndex = link.hasAttribute('data-visit') ? 1 : 0;
    if (link.dataset.service) service.value = link.dataset.service;
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get('tipo') + ' | Ecolog FM');
  const message = [
    'Olá, equipa Ecolog FM,',
    '',
    'Nome: ' + data.get('nome'),
    'E-mail: ' + data.get('email'),
    'Tipo de espaço: ' + data.get('espaco'),
    'Serviço: ' + data.get('servico'),
    '',
    'Detalhes do pedido:',
    data.get('detalhes')
  ].join('\r\n');
  document.querySelector('#status').textContent = 'Confirme o envio na sua aplicação de e-mail.';
  window.location.href = 'mailto:comercial@ecologfm.co.mz?subject=' + subject +
    '&body=' + encodeURIComponent(message);
});

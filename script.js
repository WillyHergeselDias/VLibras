function mostrarDetalhes(curso) {
    const detalhesInformatica = document.getElementById('detalhes-informatica');
    const detalhesSistemas = document.getElementById('detalhes-sistemas');

    if (curso === 'informatica') {
        if (detalhesInformatica.style.display === 'block') {
            detalhesInformatica.style.display = 'none';
        } else {
            detalhesInformatica.style.display = 'block';
            detalhesSistemas.style.display = 'none'; // Esconde o outro
        }
    } else if (curso === 'sistemas') {
        if (detalhesSistemas.style.display === 'block') {
            detalhesSistemas.style.display = 'none';
        } else {
            detalhesSistemas.style.display = 'block';
            detalhesInformatica.style.display = 'none'; // Esconde o outro
        }
    }
}
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

async function fetchQuoteGarden() {
    const resp = await fetch('https://quote-garden.herokuapp.com/api/v3/quotes/random');
    if (!resp.ok) throw new Error('Quote Garden falló');
    const data = await resp.json();
    return { content: data.data[0].quoteText, author: data.data[0].quoteAuthor };
}

async function fetchDummyJSON() {
    const resp = await fetch('https://dummyjson.com/quotes/random');
    if (!resp.ok) throw new Error('DummyJSON falló');
    const data = await resp.json();
    return { content: data.quote, author: data.author };
}

async function obtenerCitaAleatoria() {
    quoteText.textContent = 'Cargando…';
    quoteAuthor.textContent = '';

    let cita;
    try {
        cita = await fetchQuoteGarden();
    } catch {
        cita = await fetchDummyJSON();
    }

    quoteText.textContent = `"${cita.content}"`;
    quoteAuthor.textContent = `- ${cita.author}`;
}

newQuoteBtn.addEventListener('click', obtenerCitaAleatoria);
document.addEventListener('DOMContentLoaded', obtenerCitaAleatoria);

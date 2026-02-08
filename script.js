document.getElementById('sendBtn').addEventListener('click', async () => {
    const input = document.getElementById('userInput');
    const chatWindow = document.getElementById('chatWindow');
    const text = input.value.trim();

    if (!text) return;

    // Add user message
    addMessage(text, 'user');
    input.value = '';

    // Add loading message
    const loadingId = 'msg-' + Date.now();
    addMessage('Przetwarzam...', 'bot', loadingId);

    try {
        // Try to connect to backend
        const response = await fetch('http://localhost:5000/solve', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ equation: text })
        });

        const data = await response.json();
        const loadingEl = document.getElementById(loadingId);

        if (data.status === 'success') {
            const sols = data.solutions.join(', ');
            loadingEl.innerText = `Znalazłem rozwiązanie! x = ${sols}. Czy chcesz, żebym wyjaśnił to krok po kroku?`;
        } else {
            loadingEl.innerText = `Przepraszam, nie mogłem rozwiązać tego równania. Spróbuj zapisać je inaczej (np. x^2 - 4 = 0).`;
        }
    } catch (err) {
        console.error(err);
        const loadingEl = document.getElementById(loadingId);
        loadingEl.innerText = "Nie udało mi się połączyć z serwerem obliczeniowym. (Czy app.py jest uruchomiony?)";
    }
});

function addMessage(text, type, id = null) {
    const chatWindow = document.getElementById('chatWindow');
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    if (id) msg.id = id;
    msg.innerText = text;
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

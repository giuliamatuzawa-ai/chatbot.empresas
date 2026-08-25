function sendMessage() {

    const input = document.getElementById("message");
 
    const message = input.value.trim();
 
    if (message === "") {
        return;
    }
 
    addUserMessage(message);
 
    input.value = "";
 
    setTimeout(() => {
 
        const response = chatbotResponse(message);
 
        addBotMessage(response);
 
    }, 500);
 }
 
 
 function addUserMessage(message) {
 
    const chat = document.getElementById("chat");
 
    chat.innerHTML += `
        <div class="user-message">
            ${message}
        </div>
    `;
 
    chat.scrollTop = chat.scrollHeight;
 }
 
 
 function addBotMessage(message) {
 
    const chat = document.getElementById("chat");
 
    chat.innerHTML += `
        <div class="bot-message">
            ${message}
        </div>
    `;
 
    chat.scrollTop = chat.scrollHeight;
 }
 
 
 function chatbotResponse(message) {
 
    message = message.toLowerCase();
 
    if (message.includes("oi") ||
        message.includes("olá") ||
        message.includes("ola")) {
 
        return "Olá!  Como posso ajudar?";
    }
 
    if (message.includes("serviço") ||
        message.includes("servicos")) {
 
        return `
            Oferecemos:<br>
             Desenvolvimento de sistemas<br>
             Aplicativos<br>
             Sites<br>
             APIs
        `;
    }

    if (message.includes("horário")) {
        return "Nosso atendimento funciona as 8h as 18h.";
    }
 
    if (message.includes("preço") ||
        message.includes("preco")) {
 
        return "Nossos projetos começam a partir de R$ 500.";
    }
 
    if (message.includes("contato")) {
 
        return "Você pode falar com nosso setor comercial pelo WhatsApp.";
    }
 
    return "Desculpe, ainda não entendi. Você pode perguntar sobre nossos serviços, preços ou contato.";
 }
 
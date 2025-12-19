// Sayfa yüklendi mi kontrol (çok önemli)
console.log("Chatbot script.js yüklendi ✅");

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("input");
    const sendBtn = document.getElementById("sendBtn");
    const messages = document.getElementById("messages");

    // Mesaj ekrana yazdırma fonksiyonu
    function mesajEkle(kim, text) {
        const p = document.createElement("p");
        p.innerHTML = `<b>${kim}:</b> ${text}`;
        messages.appendChild(p);
        messages.scrollTop = messages.scrollHeight;
    }

    // Gönderme işlemi
    async function gonder() {
        const text = input.value.trim();
        if (!text) return;

        mesajEkle("Sen", text);
        input.value = "";

        try {
            const response = await fetch("/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ text: text })
            });

            if (!response.ok) {
                mesajEkle("Bot", "Sunucu hatası oluştu ❌");
                return;
            }

            const data = await response.json();
            mesajEkle("Bot", data.cevap);

        } catch (error) {
            mesajEkle("Bot", "Bağlantı hatası ❌");
            console.error(error);
        }
    }

    // Buton click
    sendBtn.addEventListener("click", gonder);

    // Enter tuşu ile gönder
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            gonder();
        }
    });
});

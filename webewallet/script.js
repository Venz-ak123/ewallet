// Fungsi untuk mengambil foto menggunakan kamera
document.getElementById('cameraBtn').addEventListener('click', () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then((stream) => {
                const video = document.createElement('video');
                video.srcObject = stream;
                video.play();

                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                document.body.append(video);

                video.onloadedmetadata = () => {
                    video.width = video.videoWidth;
                    video.height = video.videoHeight;
                    ctx.drawImage(video, 0, 0, video.width, video.height);
                    const imageData = canvas.toDataURL();
                    // Kirim gambar ke API Groq di sini
                    sendMessage(imageData);
                };
            });
    }
});

// Mengirim pesan ke API Groq AI
function sendMessage(message) {
    const apiKey = document.getElementById('apiKeyInput').value;
    const chatBox = document.getElementById('chat-box');
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    messageElement.innerHTML = message;
    chatBox.appendChild(messageElement);

    fetch('https://api.groq.com/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({ message: message })
    })
    .then(response => response.json())
    .then(data => {
        const responseMessage = document.createElement('div');
        responseMessage.classList.add('response');
        responseMessage.innerHTML = data.reply;
        chatBox.appendChild(responseMessage);
    })
    .catch(err => console.error(err));
}

// Mengirim pesan teks
document.getElementById('sendBtn').addEventListener('click', () => {
    const message = document.getElementById('messageInput').value;
    if (message.trim() !== '') {
        sendMessage(message);
    }
});

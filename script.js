let apiKey = localStorage.getItem('openrouterKey') || '';
const apiKeyInput = document.getElementById('apiKeyInput');
if (apiKey) apiKeyInput.value = apiKey;

function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

function saveApiKey() {
    apiKey = apiKeyInput.value.trim();
    localStorage.setItem('openrouterKey', apiKey);
    alert('✅ تم حفظ المفتاح بنجاح!');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

async function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    addMessage(text, 'user-message');
    chatInput.value = '';
    const loadingMsg = addMessage("جاري التفكير... ⏳", 'ai-message');

    if (apiKey) {
        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": window.location.href,
                    "X-Title": "Smart AI Tutor"
                },
                body: JSON.stringify({
                    "model": "meta-llama/llama-3-8b-instruct:free",
                    "messages": [
                        {"role": "system", "content": "أنت معلم ذكي. أجب باللغة العربية بأسلوب مبسط."},
                        {"role": "user", "content": text}
                    ]
                })
            });

            const data = await response.json();
            chatBox.removeChild(loadingMsg);

            if (data.choices && data.choices.length > 0) {
                addMessage(data.choices[0].message.content, 'ai-message');
            } else {
                addMessage("⚠️ حدث خطأ. تأكد من المفتاح.", 'ai-message');
            }
        } catch (error) {
            chatBox.removeChild(loadingMsg);
            addMessage("⚠️ خطأ في الاتصال.", 'ai-message');
        }
    } else {
        setTimeout(() => {
            chatBox.removeChild(loadingMsg);
            addMessage("💡 لتفعيل الذكاء الاصطناعي الحقيقي، ضع مفتاح API في القائمة الجانبية.", 'ai-message');
        }, 1000);
    }
}

function addMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv;
}

chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

function simulateScan() {
    const scanResult = document.getElementById('scanResult');
    const uploadBox = document.getElementById('uploadBox');
    uploadBox.innerHTML = "<p>⏳ جاري التحليل...</p>";
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
    }, 1500); 
}

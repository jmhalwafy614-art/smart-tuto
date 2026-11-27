let apiKey = localStorage.getItem('openrouterKey') || '';
const apiKeyInput = document.getElementById('apiKeyInput');
if (apiKey) apiKeyInput.value = apiKey;

function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.style.display = 'none';
    });
    document.getElementById(sectionId + '-section').style.display = 'block';
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) event.target.classList.add('active');
}

function saveApiKey() {
    apiKey = apiKeyInput.value.trim();
    localStorage.setItem('openrouterKey', apiKey);
    alert('تم حفظ المفتاح بنجاح! الآن جرب اسأل المعلم الذكي.');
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
                    "HTTP-Referer": "http://localhost",
                    "X-Title": "School Project"
                },
                body: JSON.stringify({
                    "model": "meta-llama/llama-3-8b-instruct:free",
                    "messages": [
                        {"role": "system", "content": "أنت معلم ذكي. أجب باللغة العربية وبأسلوب مبسط."},
                        {"role": "user", "content": text}
                    ]
                })
            });

            const data = await response.json();
            chatBox.removeChild(loadingMsg);

            if (data.choices && data.choices.length > 0) {
                addMessage(data.choices[0].message.content, 'ai-message');
            } else {
                addMessage("حدث خطأ في الاتصال. تأكد من المفتاح.", 'ai-message');
            }
        } catch (error) {
            chatBox.removeChild(loadingMsg);
            addMessage("حدث خطأ في الاتصال بالذكاء الاصطناعي.", 'ai-message');
        }
    } else {
        setTimeout(() => {
            chatBox.removeChild(loadingMsg);
            let aiReply = "";
            const lowerText = text.toLowerCase();

            if (lowerText.includes('علوم') || lowerText.includes('الخلية')) {
                aiReply = "مادة العلوم تدرس الطبيعة! مثلاً: الخلية هي وحدة بناء الكائن الحي. هل تريد شرح (التمثيل الضوئي)؟";
            } else if (lowerText.includes('رياضيات')) {
                aiReply = "الرياضيات هي لغة الأرقام! هل تريد مسألة رياضية؟";
            } else if (lowerText.includes('فيزياء') || lowerText.includes('الجاذبية')) {
                aiReply = "الفيزياء تفسر حركة الأشياء! الجاذبية تجذبنا للأرض.";
            } else if (lowerText.includes('برمجة')) {
                aiReply = "البرمجة هي لغة المستقبل! ابدأ بـ HTML و CSS ثم JavaScript.";
            } else if (lowerText.includes('مرحبا') || lowerText.includes('هلا')) {
                aiReply = "أهلاً بك! كيف أساعدك اليوم؟";
            } else {
                aiReply = "سؤال رائع! (ملاحظة: لتفعيل الذكاء الاصطناعي الحقيقي، ضع مفتاح OpenRouter في القائمة الجانبية).";
            }
            addMessage(aiReply, 'ai-message');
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

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function simulateScan() {
    const scanResult = document.getElementById('scanResult');
    const uploadBox = document.getElementById('uploadBox');
    uploadBox.innerHTML = "<p>⏳ جاري تحليل الصورة بالذكاء الاصطناعي...</p>";
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
    }, 1500); 
}

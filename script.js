// تحميل المفتاح من الذاكرة إذا كان موجوداً
let apiKey = localStorage.getItem('openrouterKey') || '';
const apiKeyInput = document.getElementById('apiKeyInput');
if (apiKey) apiKeyInput.value = apiKey;

function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.style.display = 'none');
    document.getElementById(sectionId + '-section').style.display = 'block';
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
}

function saveApiKey() {
    apiKey = apiKeyInput.value.trim();
    localStorage.setItem('openrouterKey', apiKey);
    alert('✅ تم حفظ المفتاح بنجاح! الآن يمكنك سؤال المعلم الذكي.');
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
                        {"role": "system", "content": "أنت معلم ذكي. أجب باللغة العربية وبأسلوب مبسط جداً ومشجع."},
                        {"role": "user", "content": text}
                    ]
                })
            });

            const data = await response.json();
            chatBox.removeChild(loadingMsg);

            if (data.choices && data.choices.length > 0) {
                addMessage(data.choices[0].message.content, 'ai-message');
            } else {
                addMessage("⚠️ حدث خطأ في الاتصال. تأكد من المفتاح.", 'ai-message');
            }
        } catch (error) {
            chatBox.removeChild(loadingMsg);
            addMessage("⚠️ حدث خطأ في الاتصال بالذكاء الاصطناعي.", 'ai-message');
        }
    } else {
        setTimeout(() => {
            chatBox.removeChild(loadingMsg);
            let aiReply = "";
            const lowerText = text.toLowerCase();

            if (lowerText.includes('علوم') || lowerText.includes('الخلية')) {
                aiReply = "🧬 العلوم ممتعة! الخلية هي أساس الحياة. لتفعيل الذكاء الاصطناعي الحقيقي، ضع مفتاح OpenRouter في القائمة الجانبية.";
            } else if (lowerText.includes('رياضيات')) {
                aiReply = "📐 الرياضيات لغة الأرقام! لتفعيل الذكاء الاصطناعي الحقيقي، ضع مفتاح OpenRouter في القائمة الجانبية.";
            } else if (lowerText.includes('مرحبا') || lowerText.includes('السلام')) {
                aiReply = "أهلاً بك! 👋 أنا جاهز لمساعدتك. (ملاحظة: لتفعيل الإجابات الذكية، ضع مفتاح API في القائمة الجانبية).";
            } else {
                aiReply = "💡 سؤال رائع! لكنني أعمل حالياً بنظام المحاكاة. لتحصل على إجابات حقيقية لأي سؤال، ضع مفتاح API في القائمة الجانبية.";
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

chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

function simulateScan() {
    const scanResult = document.getElementById('scanResult');
    const uploadBox = document.getElementById('uploadBox');
    
    uploadBox.innerHTML = "<p>⏳ جاري تحليل الصورة بالذكاء الاصطناعي...</p>";
    
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
        scanResult.style.animation = 'fadeIn 0.5s ease';
    }, 2000); 
}

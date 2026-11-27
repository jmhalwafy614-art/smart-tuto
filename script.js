const OPENROUTER_API_KEY = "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";

// دالة التنقل بين الصفحات
function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.style.display = 'none';
    });
    document.getElementById(sectionId + '-section').style.display = 'block';

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

// دالة إرسال الرسالة للذكاء الاصطناعي
async function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    // إضافة رسالة المستخدم
    addMessage(text, 'user-message');
    chatInput.value = '';

    // إضافة رسالة "جاري التفكير..."
    const loadingMsg = addMessage("جاري التفكير... ⏳", 'ai-message');

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost", 
                "X-Title": "School AI Project"
            },
            body: JSON.stringify({
                "model": "openrouter/free", // هذا الخيار يختار موديل مجاني شغال تلقائياً
                "messages": [
                    {"role": "system", "content": "أنت معلم ذكي ومتخصص في تبسيط الدروس للطلاب. أجب على هذا السؤال بوضوح وبأسلوب تعليمي مبسط جداً باللغة العربية."},
                    {"role": "user", "content": text}
                ]
            })
        });

        const data = await response.json();
        
        // مسح رسالة "جاري التفكير"
        chatBox.removeChild(loadingMsg);

        // استخراج الإجابة
        if (data.choices && data.choices.length > 0 && data.choices[0].message) {
            addMessage(data.choices[0].message.content, 'ai-message');
        } else {
            // إذا فيه خطأ في المفتاح أو الموديل، بيظهر لنا الخطأ بالضبط
            addMessage("حدث خطأ من السيرفر: " + JSON.stringify(data), 'ai-message');
        }

    } catch (error) {
        chatBox.removeChild(loadingMsg);
        addMessage("حدث خطأ في الاتصال بالذكاء الاصطناعي. تأكد من اتصالك بالإنترنت.", 'ai-message');
        console.error(error);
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

// --- محاكاة تحويل الصورة لأسئلة ---
function simulateScan() {
    const scanResult = document.getElementById('scanResult');
    const uploadBox = document.querySelector('.upload-box');
    
    uploadBox.innerHTML = "<p>⏳ جاري تحليل الصورة بالذكاء الاصطناعي...</p>";
    
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
    }, 1500); 
}
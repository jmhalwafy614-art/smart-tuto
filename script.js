// دالة التنقل بين الصفحات
function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

// دالة إرسال الرسالة
function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    addMessage(text, 'user-message');
    chatInput.value = '';
    
    const loadingMsg = addMessage("جاري البحث في المنهج... ⏳", 'ai-message');

    setTimeout(() => {
        chatBox.removeChild(loadingMsg);
        let aiReply = "";
        const lowerText = text.toLowerCase();

        // --- 1. فحص أول متوسط ---
        if (lowerText.includes('أول') || lowerText.includes('اول') || lowerText.includes('1 ')) {
            if (lowerText.includes('درس') || lowerText.includes('خلية') || lowerText.includes('ضوء')) {
                aiReply = "📘 منهج أول متوسط: الدرس الأول هو (العلوم وعملياتها). أما درس الخلية فهو يتحدث عن النواة والغشاء البلازمي. هل تريد شرح خطوات الطريقة العلمية؟";
            } else {
                aiReply = "📘 منهج أول متوسط يشمل: العلوم وعملياتها، الخلية، التمثيل الضوئي، والجهاز الهضمي. عن أي درس تريد أن نتحدث؟";
            }
        }
        
        // --- 2. فحص ثاني متوسط ---
        else if (lowerText.includes('ثاني') || lowerText.includes('ثانى') || lowerText.includes('2 ')) {
            if (lowerText.includes('درس') || lowerText.includes('طاقة') || lowerText.includes('ماء')) {
                aiReply = "📗 منهج ثاني متوسط: الدرس الأول هو (الطاقة). نتحدث فيه عن تحولات الطاقة من شكل لآخر. هل تريد أمثلة على ذلك؟";
            } else {
                aiReply = "📗 منهج ثاني متوسط يشمل: الطاقة، الحركة، دورة الماء، والجهاز التنفسي. عن أي درس تريد أن نتحدث؟";
            }
        }

        // --- 3. فحص ثالث متوسط (هنا مشكلتك) ---
        else if (lowerText.includes('ثالث') || lowerText.includes('ثالثم') || lowerText.includes('3 ')) {
            if (lowerText.includes('أول') || lowerText.includes('درس')) {
                aiReply = "🔬 أول درس في علوم ثالث متوسط (الفصل الأول) هو: (أسلوب العلم). يتحدث عن خطوات الطريقة العلمية (الملاحظة، الفرضية، التجربة). هل تريد شرحها؟";
            } else if (lowerText.includes('وراثة') || lowerText.includes('جينات')) {
                aiReply = "🧬 درس الوراثة: الجينات تحمل الصفات من الآباء للأبناء. DNA هو الحمض النووي المسؤول عن ذلك.";
            } else if (lowerText.includes('زلازل') || lowerText.includes('براكين')) {
                aiReply = "🌍 درس الزلازل والبراكين: الزلازل بسبب تحرك الصفائح، والبراكين بسبب خروج الحمم من باطن الأرض.";
            } else {
                aiReply = "📙 منهج ثالث متوسط يشمل: أسلوب العلم، الزلازل والبراكين، الوراثة، والتفاعلات الكيميائية. عن أي درس تريد أن نتحدث؟";
            }
        }

        // --- 4. ردود عامة (إذا ما حدد الصف) ---
        else if (lowerText.includes('سلام') || lowerText.includes('مرحبا') || lowerText.includes('هلا') || lowerText.includes('الو')) {
            aiReply = "وعليكم السلام ورحمة الله! 🌟 أهلاً بك. أنا المعلم الذكي. اكتب اسم الصف والدرس (مثلاً: 3 متوسط الوراثة) وسأشرحه لك فوراً.";
        } 
        else {
            aiReply = "💡 عذراً، لم أفهم قصدك. اكتب اسم الصف أولاً (1 متوسط، 2 متوسط، أو 3 متوسط) مع اسم الدرس، وسأقوم بشرحه لك فوراً.";
        }

        addMessage(aiReply, 'ai-message');
    }, 1000); 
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
    uploadBox.innerHTML = "<p>⏳ جاري تحليل الصورة...</p>";
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
    }, 1500); 
}

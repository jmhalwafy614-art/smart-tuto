// دالة التنقل بين الصفحات
function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

// دالة إرسال الرسالة (الردود الذكية)
function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    addMessage(text, 'user-message');
    chatInput.value = '';
    
    // إظهار "جاري التفكير"
    const loadingMsg = addMessage("جاري تحليل السؤال... ⏳", 'ai-message');

    setTimeout(() => {
        chatBox.removeChild(loadingMsg);
        let aiReply = "";
        const lowerText = text.toLowerCase();

        if (lowerText.includes('سلام') || lowerText.includes('مرحبا') || lowerText.includes('هلا') || lowerText.includes('الو')) {
            aiReply = "وعليكم السلام ورحمة الله! 🌟 أهلاً بك يا بطل. كيف أقدر أساعدك في دراستك اليوم؟";
        } else if (lowerText.includes('علوم') || lowerText.includes('الخلية') || lowerText.includes('الطاقة')) {
            aiReply = "🧬 مادة العلوم رائعة! هل تعلم أن الخلية هي وحدة بناء الكائن الحي؟ تحتوي على نواة تتحكم فيها. هل تريد أن أشرح لك التمثيل الضوئي؟";
        } else if (lowerText.includes('رياضيات') || lowerText.includes('جمع') || lowerText.includes('طرح')) {
            aiReply = "📐 الرياضيات هي لغة الأرقام! تذكر أن الجمع هو ضم الأعداد، والطرح هو أخذ عدد من عدد آخر. إذا كان لديك معادلة صعبة، اكتبها لي.";
        } else if (lowerText.includes('فيزياء') || lowerText.includes('نيوتن') || lowerText.includes('جاذبية')) {
            aiReply = "⚛️ الفيزياء تفسر لنا الكون! قانون نيوتن الأول يقول: الجسم الساكن يبقى ساكناً ما لم تؤثر عليه قوة. والجاذبية هي القوة التي تجذبنا للأرض.";
        } else if (lowerText.includes('برمجة') || lowerText.includes('كود') || lowerText.includes('موقع')) {
            aiReply = "💻 البرمجة هي لغة المستقبل! هذا التطبيق نفسه مبني بلغات الويب (HTML, CSS, JavaScript). إذا كنت تريد تعلم البرمجة، ابدأ بتعلم HTML.";
        } else if (lowerText.includes('اي') || lowerText.includes('نعم') || lowerText.includes('صح') || lowerText.includes('اكيد')) {
            aiReply = "ممتاز! إليك نصيحة للمذاكرة: استخدم تقنية (بومودورو)! ادرس لمدة 25 دقيقة بتركيز كامل، ثم خذ استراحة 5 دقائق. هذا سيساعدك على الحفظ بسرعة!";
        } else {
            aiReply = "💡 سؤال رائع! أفضل طريقة لفهم هذا الموضوع هي تقسيمه إلى خطوات: أولاً اقرأ الدرس، ثانياً لخص النقاط، ثالثاً ابحث عن فيديو يشرحه. اسألني عن أي مادة (علوم، رياضيات، فيزياء، برمجة) وسأساعدك!";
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

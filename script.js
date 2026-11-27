// دالة التنقل بين الصفحات
function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

// إخفاء صندوق المفتاح عشان ما يشتتك
document.querySelector('.api-setup').style.display = 'none';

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

        // --- قاعدة الردود الذكية ---
        if (lowerText.includes('سلام') || lowerText.includes('مرحبا') || lowerText.includes('هلا') || lowerText.includes('صباح') || lowerText.includes('مساء')) {
            aiReply = "وعليكم السلام ورحمة الله وبركاته! 🌟 أهلاً بك يا بطل في تطبيق المعلم الذكي. أنا هنا لمساعدتك في دراستك. عن أي مادة تريد أن نتحدث اليوم؟ (العلوم، الرياضيات، الفيزياء، أو البرمجة).";
        } 
        else if (lowerText.includes('علوم') || lowerText.includes('الخلية') || lowerText.includes('الطاقة')) {
            aiReply = "🧬 مادة العلوم رائعة! هل تعلم أن الخلية هي وحدة بناء الكائن الحي؟ الخلية تحتوي على نواة تتحكم فيها، وسيتوبلازم. إذا كنت تقصد الطاقة، فالطاقة لا تفنى ولا تستحدث بل تتحول. هل تريد أن أشرح لك التمثيل الضوئي؟";
        } 
        else if (lowerText.includes('رياضيات') || lowerText.includes('جمع') || lowerText.includes('طرح') || lowerText.includes('معادلة')) {
            aiReply = "📐 الرياضيات هي لغة الأرقام! تذكر دائماً أن الجمع هو ضم الأعداد، والطرح هو أخذ عدد من عدد آخر. إذا كان لديك معادلة صعبة، اكتبها لي وسأساعدك في حلها خطوة بخطوة.";
        } 
        else if (lowerText.includes('فيزياء') || lowerText.includes('نيوتن') || lowerText.includes('جاذبية')) {
            aiReply = "⚛️ الفيزياء تفسر لنا الكون! قوانين نيوتن الثلاثة هي الأساس. القانون الأول: الجسم الساكن يبقى ساكناً ما لم تؤثر عليه قوة. والجاذبية هي القوة التي تجذبنا للأرض. هل تريد أن أشرح لك قانون نيوتن الثاني؟";
        } 
        else if (lowerText.includes('برمجة') || lowerText.includes('كود') || lowerText.includes('موقع')) {
            aiReply = "💻 البرمجة هي لغة المستقبل! هذا التطبيق نفسه مبني بلغات الويب (HTML, CSS, JavaScript). إذا كنت تريد تعلم البرمجة، أنصحك بالبدء بتعلم HTML لبناء الهياكل. هل تريد أن أعطيك نصيحة لكيفية البدء؟";
        } 
        else if (lowerText.includes('شكرا') || lowerText.includes('مشكور')) {
            aiReply = "العفو يا بطل! 🌟 أنا دائماً هنا لمساعدتك. بالتوفيق في دراستك، وأتمنى لك النجاح يوم الاثنين!";
        } 
        else if (lowerText.includes('اي') || lowerText.includes('نعم') || lowerText.includes('صح') || lowerText.includes('اكيد')) {
            aiReply = "ممتاز! بما أنك متحمس للتعلم، إليك قاعدة ذهبية للمذاكرة: استخدم تقنية (بومودورو)! ادرس لمدة 25 دقيقة بتركيز كامل، ثم خذ استراحة 5 دقائق. هذا سيساعدك على الحفظ بسرعة وبدون ملل.";
        } 
        else {
            aiReply = "💡 سؤال رائع! بناءً على خبرتي التعليمية، أفضل طريقة لفهم هذا الموضوع هي تقسيمه إلى خطوات صغيرة: أولاً اقرأ الدرس جيداً، ثانياً لخص النقاط المهمة، ثالثاً ابحث عن فيديو يشرحه. إذا كان لديك سؤال محدد عن العلوم أو الرياضيات، اسألني!";
        }

        addMessage(aiReply, 'ai-message');
    }, 1200); // تأخير بسيط لتبدو كأنها تفكر
}

function addMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv;
}

// إرسال بزر Enter
chatInput.addEventListener('keypress', (e) => { 
    if (e.key === 'Enter') sendMessage(); 
});

// محاكاة تحويل الصورة
function simulateScan() {
    const scanResult = document.getElementById('scanResult');
    const uploadBox = document.getElementById('uploadBox');
    uploadBox.innerHTML = "<p>⏳ جاري تحليل الصورة بالذكاء الاصطناعي...</p>";
    setTimeout(() => {
        uploadBox.style.display = 'none';
        scanResult.style.display = 'block';
        scanResult.style.animation = 'fadeIn 0.5s ease';
    }, 1500); 
}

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

// دالة إرسال الرسالة (المحاكاة الذكية المطورة)
function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    // إضافة رسالة المستخدم
    addMessage(text, 'user-message');
    chatInput.value = '';

    // إضافة رسالة "جاري التفكير..."
    const loadingMsg = addMessage("جاري تحليل السؤال... ⏳", 'ai-message');

    // محاكاة سرعة الذكاء الاصطناعي
    setTimeout(() => {
        chatBox.removeChild(loadingMsg);
        let aiReply = "";
        const lowerText = text.toLowerCase();

        // --- قاعدة معرفة الذكاء الاصطناعي (محاكاة متطورة) ---
        if (lowerText.includes('علوم') || lowerText.includes('الخلية') || lowerText.includes('الطاقة') || lowerText.includes('الضوء')) {
            aiReply = "مادة العلوم ممتعة جداً! مثلاً: الخلية هي وحدة بناء الكائن الحي. إذا كنت تقصد الطاقة، فالطاقة لا تفنى ولا تستحدث، بل تتحول من شكل لآخر. هل تريد أن أشرح لك (التمثيل الضوئي) أو (أجزاء الخلية) بالتفصيل؟";
        } 
        else if (lowerText.includes('رياضيات') || lowerText.includes('جمع') || lowerText.includes('طرح') || lowerText.includes('ضرب') || lowerText.includes('قسمة') || lowerText.includes('معادلة')) {
            aiReply = "الرياضيات هي لغة الأرقام! تذكر القاعدة الذهبية: الجمع هو ضم الأعداد، والطرح هو إزالة عدد من عدد آخر. مثلاً: 5 + 3 = 8، و 10 - 4 = 6. هل تريد أن أعطيك مسألة رياضية لتحلها وتختبر نفسك؟";
        } 
        else if (lowerText.includes('فيزياء') || lowerText.includes('قوانين نيوتن') || lowerText.includes('الجاذبية') || lowerText.includes('سرعة')) {
            aiReply = "الفيزياء تفسر لنا حركة الأشياء! قوانين نيوتن الثلاثة هي أساس الفيزياء. القانون الأول يقول: (الجسم الساكن يبقى ساكناً ما لم تؤثر عليه قوة). والجاذبية هي القوة التي تجذبنا للأرض. هل تريد شرح القانون الثاني والثالث؟";
        } 
        else if (lowerText.includes('برمجة') || lowerText.includes('كود') || lowerText.includes('كمبيوتر') || lowerText.includes('موقع')) {
            aiReply = "البرمجة هي لغة المستقبل! أنصحك بالبدء بلغات الويب مثل HTML و CSS ثم JavaScript. البرمجة تعتمد على التفكير المنطقي وحل المشكلات. هذا التطبيق نفسه مبني بهذه اللغات! هل تريد أن أشرح لك كيف يعمل الكود؟";
        } 
        else if (lowerText.includes('ذكاء اصطناعي') || lowerText.includes('ai')) {
            aiReply = "الذكاء الاصطناعي هو محاكاة ذكاء الإنسان في الآلات. نستخدمه اليوم في الترجمة، السيارات ذاتية القيادة، وحتى في هذا التطبيق! يقوم بتحليل البيانات واتخاذ قرارات ذكية. هل تريد أن تعرف كيف يتعلم الذكاء الاصطناعي؟";
        } 
        else if (lowerText.includes('اي') || lowerText.includes('نعم') || lowerText.includes('صح') || lowerText.includes('اكيد') || lowerText.includes('ايوه')) {
            aiReply = "ممتاز! بما أنك متحمس، إليك معلومة إضافية: هل تعلم أن الدماغ البشري يحتوي على أكثر من 86 مليار خلية عصبية؟ إذا كنت تدرس حالياً، أنصحك بتقنية (بومودورو): ادرس 25 دقيقة وارتح 5 دقائق لزيادة التركيز!";
        } 
        else if (lowerText.includes('مرحبا') || lowerText.includes('هلا') || lowerText.includes('السلام') || lowerText.includes('صباح') || lowerText.includes('مساء')) {
            aiReply = "أهلاً بك يا بطل! أنا معلمك الذكي. كيف يمكنني مساعدتك في دراستك اليوم؟ يمكنك سؤالي عن العلوم، الرياضيات، الفيزياء، أو البرمجة.";
        } 
        else if (lowerText.includes('شكرا') || lowerText.includes('مشكور') || lowerText.includes('يعطيك')) {
            aiReply = "العفو يا بطل! أنا هنا دائماً لمساعدتك. بالتوفيق في دراستك! 🌟";
        } 
        else if (lowerText.includes('مثال') || lowerText.includes('مثال عملي')) {
            aiReply = "تفضل هذا مثال: إذا كان لديك قطار يسير بسرعة 60 كم/ساعة لمدة ساعتين، فالمسافة المقطوعة = السرعة × الزمن = 120 كم. هل تريد مثالاً في مادة أخرى؟";
        }
        else {
            aiReply = "سؤال رائع! هذا الموضوع يحتاج لتفصيل... بناءً على خبرتي التعليمية، أفضل طريقة لفهم هذا الموضوع هي تقسيمه إلى خطوات صغيرة. أولاً: اقرأ الدرس جيداً. ثانياً: لخص النقاط المهمة. ثالثاً: طبق ما تعلمته بحل أسئلة. هل تريد أن أعطيك مثالاً عملياً على ذلك؟";
        }

        // إضافة رد الذكاء الاصطناعي
        addMessage(aiReply, 'ai-message');
    }, 1000); // تأخير ثانية واحدة لتبدو كأنها تفكر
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

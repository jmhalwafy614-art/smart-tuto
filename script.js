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

// دالة إرسال الرسالة (المحاكاة الذكية)
function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    // إضافة رسالة المستخدم
    addMessage(text, 'user-message');
    chatInput.value = '';

    // إضافة رسالة "جاري التفكير..."
    const loadingMsg = addMessage("جاري تحليل السؤال... ⏳", 'ai-message');

    // محاكاة سرعة الذكاء الاصطناعي (تأخير ثانية ونص)
    setTimeout(() => {
        chatBox.removeChild(loadingMsg);
        let aiReply = "";

        // --- قاعدة معرفة الذكاء الاصطناعي (محاكاة) ---
        if (text.includes('علوم') || text.includes('الخلية') || text.includes('الطاقة')) {
            aiReply = "مادة العلوم تدرس الطبيعة والكون من حولنا! مثلاً: الخلية هي وحدة بناء الكائن الحي. تنقسم إلى نواة (تتحكم بالخلايا)، وسيتوبلازم، وغشاء. هل تريد أن أشرح لك درساً محدداً مثل (التمثيل الضوئي) أو (الجهاز الهضمي)؟";
        } else if (text.includes('رياضيات') || text.includes('جمع') || text.includes('طرح') || text.includes('ضرب')) {
            aiReply = "الرياضيات هي لغة الأرقام! تذكر القاعدة الذهبية: الجمع هو ضم الأعداد، والطرح هو إزالة عدد من عدد آخر. مثلاً: 5 + 3 = 8. هل تريد أن أعطيك مسألة رياضية لتحلها وتختبر نفسك؟";
        } else if (text.includes('فيزياء') || text.includes('قوانين نيوتن') || text.includes('الجاذبية')) {
            aiReply = "الفيزياء تفسر لنا حركة الأشياء! قوانين نيوتن الثلاثة هي أساس الفيزياء. القانون الأول يقول: (الجسم الساكن يبقى ساكناً ما لم تؤثر عليه قوة). الجاذبية هي القوة التي تجذبنا للأرض. هل تريد شرح القانون الثاني والثالث؟";
        } else if (text.includes('برمجة') || text.includes('كود') || text.includes('كمبيوتر')) {
            aiReply = "البرمجة هي لغة المستقبل! أنصحك بالبدء بلغات الويب مثل HTML و CSS ثم JavaScript. البرمجة تعتمد على التفكير المنطقي وحل المشكلات. هذا التطبيق نفسه مبني بهذه اللغات! هل تريد أن أشرح لك كيف يعمل الكود؟";
        } else if (text.includes('ذكاء اصطناعي') || text.includes('AI')) {
            aiReply = "الذكاء الاصطناعي هو محاكاة ذكاء الإنسان في الآلات. نستخدمه اليوم في الترجمة، السيارات ذاتية القيادة، وحتى في هذا التطبيق! يقوم بتحليل البيانات واتخاذ قرارات ذكية. هل تريد أن تعرف كيف يتعلم الذكاء الاصطناعي؟";
        } else if (text.includes('اي') || text.includes('نعم') || text.includes('صح') || text.includes('اكيد') || text.includes('ايوه')) {
            aiReply = "ممتاز! بما أنك متحمس، إليك معلومة إضافية: هل تعلم أن الدماغ البشري يحتوي على أكثر من 86 مليار خلية عصبية؟ إذا كنت تدرس حالياً، أنصحك بتقنية (بومودورو): ادرس 25 دقيقة وارتح 5 دقائق لزيادة التركيز!";
        } else if (text.includes('مرحبا') || text.includes('هلا') || text.includes('السلام')) {
            aiReply = "أهلاً بك يا بطل! أنا معلمك الذكي. كيف يمكنني مساعدتك في دراستك اليوم؟ يمكنك سؤالي عن العلوم، الرياضيات، الفيزياء، أو البرمجة.";
        } else if (text.includes('شكرا') || text.includes('مشكور')) {
            aiReply = "العفو يا بطل! أنا هنا دائماً لمساعدتك. بالتوفيق في دراستك! 🌟";
        } else {
            aiReply = "سؤال رائع! هذا الموضوع يحتاج لتفصيل... بناءً على خبرتي التعليمية، أفضل طريقة لفهم هذا الموضوع هي تقسيمه إلى خطوات صغيرة. أولاً: اقرأ الدرس جيداً. ثانياً: لخص النقاط المهمة. ثالثاً: طبق ما تعلمته بحل أسئلة. هل تريد أن أعطيك مثالاً عملياً على ذلك؟";
        }

        addMessage(aiReply, 'ai-message');
    }, 1500); 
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

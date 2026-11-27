// دالة التنقل بين الصفحات
function showSection(sectionId, btnElement) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

// دالة إرسال الرسالة (الردود الذكية المطورة)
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

        // --- دروس أول متوسط ---
        if (lowerText.includes('أول متوسط') || lowerText.includes('اول متوسط')) {
            if (lowerText.includes('خلية') || lowerText.includes('الخلايا')) {
                aiReply = "🧬 درس (الخلية) لأول متوسط: الخلية هي وحدة بناء الكائن الحي. تتكون من: الغشاء البلازمي، السيتوبلازم، والنواة التي تحتوي على المادة الوراثية. هل تريد أن أعطيك سؤالاً للتجربة؟";
            } else if (lowerText.includes('ضوء') || lowerText.includes('التمثيل الضوئي')) {
                aiReply = "🌿 درس (التمثيل الضوئي): هو عملية تصنع فيها النباتات غذاءها باستخدام ضوء الشمس والماء وثاني أكسيد الكربون. هل تريد أن أشرح لك مراحله؟";
            } else {
                aiReply = "📘 منهج أول متوسط في العلوم يركز على: (الخلية، التمثيل الضوئي، التنفس، والجهاز الهضمي). عن أي درس منهم تريد أن نتحدث بالتفصيل؟";
            }
        }
        
        // --- دروس ثاني متوسط ---
        else if (lowerText.includes('ثاني متوسط') || lowerText.includes('ثانى متوسط')) {
            if (lowerText.includes('طاقة') || lowerText.includes('حركة')) {
                aiReply = "⚡ درس (الطاقة والحركة) لثاني متوسط: الطاقة لا تفنى ولا تستحدث، بل تتحول من شكل لآخر. مثلاً: الطاقة الحركية تتحول إلى طاقة صوتية عند التصفيق. هل تريد أمثلة أكثر؟";
            } else if (lowerText.includes('دورة الماء') || lowerText.includes('الماء')) {
                aiReply = "💧 درس (دورة الماء): تبدأ بتبخر الماء من البحار، ثم يتكاثف على شكل سحب، ثم يهطل مطراً أو ثلجاً. هل تريد أن أشرح لك كيف يتكون المطر؟";
            } else {
                aiReply = "📗 منهج ثاني متوسط في العلوم يركز على: (الطاقة، الحركة، دورة الماء، والجهاز التنفسي). عن أي درس منهم تريد أن نتحدث؟";
            }
        }

        // --- دروس ثالث متوسط ---
        else if (lowerText.includes('ثالث متوسط') || lowerText.includes('ثالثمتوسط')) {
            if (lowerText.includes('وراثة') || lowerText.includes('جينات') || lowerText.includes('dna')) {
                aiReply = "🧬 درس (الوراثة) لثالث متوسط: الجينات هي التي تحمل الصفات من الآباء إلى الأبناء. DNA هو الحمض النووي الذي يحتوي على هذه التعليمات. هل تريد أن تشرح لك كيف تنتقل صفة العيون؟";
            } else if (lowerText.includes('كيمياء') || lowerText.includes('تفاعل') || lowerText.includes('ذرة')) {
                aiReply = "🧪 درس (التفاعلات الكيميائية): هي عملية يتم فيها تكسير روابط بين الذرات لتكوين مواد جديدة. مثل صدأ الحديد أو احتراق الخشب. هل تريد أن أعطيك مثالاً؟";
            } else {
                aiReply = "📙 منهج ثالث متوسط يركز على: (الوراثة، الكيمياء، التفاعلات، والضغط). عن أي درس منهم تريد أن نتحدث؟";
            }
        }

        // --- ردود عامة ---
        else if (lowerText.includes('علوم') || lowerText.includes('درس')) {
            aiReply = "🔬 مادة العلوم ممتعة جداً! نحن نغطي في هذا التطبيق: منهج (أول متوسط)، (ثاني متوسط)، و(ثالث متوسط). اكتب اسم الصف والدرس الذي تريد شرحه (مثلاً: أول متوسط الخلية) وسأشرحه لك فوراً.";
        } 
        else if (lowerText.includes('سلام') || lowerText.includes('مرحبا') || lowerText.includes('هلا') || lowerText.includes('الو')) {
            aiReply = "وعليكم السلام ورحمة الله! 🌟 أهلاً بك يا بطل. أنا المعلم الذكي، وملمّ بمنهج العلوم للمراحل المتوسطة (أول، ثاني، ثالث). عن أي درس تريد أن نتحدث اليوم؟";
        } 
        else if (lowerText.includes('اي') || lowerText.includes('نعم') || lowerText.includes('صح') || lowerText.includes('اكيد')) {
            aiReply = "ممتاز! إليك نصيحة للمذاكرة: استخدم تقنية (بومودورو)! ادرس لمدة 25 دقيقة بتركيز كامل، ثم خذ استراحة 5 دقائق. هذا سيساعدك على الحفظ بسرعة!";
        } 
        else {
            aiReply = "💡 سؤال رائع! إذا كنت تريد شرحاً مفصلاً، اكتب اسم الصف والدرس (مثال: ثالث متوسط الوراثة، أو أول متوسط الخلية)، وسأقوم بشرحه لك فوراً من منهج العلوم.";
        }

        addMessage(aiReply, 'ai-message');
    }, 1200); 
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

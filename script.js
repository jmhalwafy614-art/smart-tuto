function showSection(id, btn) {
    // إخفاء كل الأقسام
    document.querySelectorAll('.page-section').forEach(s => {
        s.style.display = 'none';
    });
    
    // إظهار القسم المطلوب
    const target = document.getElementById(id + '-section');
    target.style.display = 'flex';
    
    // تفعيل زر القائمة
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active');
    });
    btn.classList.add('active');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

function sendMessage() {
    const text = chatInput.value.trim();
    if(text === '') return;
    
    // إضافة رسالة المستخدم
    addMsg(text, 'user', '🧑‍🎓');
    chatInput.value = '';
    
    // رد المعلم
    setTimeout(() => {
        let reply = "💡 هذا شكل احترافي (CSS منفصل). اكتب (وراثة) أو (خلية) للتجربة.";
        if(text.includes('وراثة')) {
            reply = "🧬 الوراثة: الجينات تحمل الصفات من الآباء للأبناء، و DNA هو المسؤول عن ذلك.";
        } else if(text.includes('خلية')) {
            reply = "🔬 الخلية هي وحدة بناء الكائن الحي.";
        }
        addMsg(reply, 'ai', '🤖');
    }, 800);
}

function addMsg(text, type, icon) {
    const row = document.createElement('div'); 
    row.className = `msg ${type}`;
    row.innerHTML = `<div class="avatar">${icon}</div><div class="bubble">${text}</div>`;
    chatBox.appendChild(row); 
    chatBox.scrollTop = chatBox.scrollHeight;
}

// تفعيل الإرسال بزر Enter
chatInput.addEventListener('keypress', e => { 
    if(e.key === 'Enter') sendMessage(); 
});

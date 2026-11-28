const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    // إضافة رسالة المستخدم
    addMsg(text, 'user');
    chatInput.value = '';

    // رد الذكاء الاصطناعي
    setTimeout(() => {
        let reply = "💡 اكتب اسم الصف والدرس (مثلاً: 3 متوسط الوراثة) وسأشرحه لك.";
        if (text.includes('وراثة')) reply = "🧬 الوراثة: الجينات تحمل الصفات من الآباء للأبناء، و DNA هو المسؤول.";
        if (text.includes('خلية')) reply = "🔬 الخلية هي وحدة بناء الكائن الحي.";
        
        addMsg(reply, 'ai');
    }, 800);
}

function addMsg(text, type) {
    const row = document.createElement('div');
    row.className = `msg-row ${type}`;
    row.innerHTML = `<div class="msg-bubble">${text}</div>`;
    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
}

chatInput.addEventListener('keypress', e => { 
    if (e.key === 'Enter') sendMessage(); 
});

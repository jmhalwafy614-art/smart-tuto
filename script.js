function showSection(id, btn) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.getElementById(id + '-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');

function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    addMsg(text, 'user', '🧑‍🎓');
    chatInput.value = '';

    const loadingRow = addMsg("جاري التفكير... ⏳", 'ai', '🤖');

    setTimeout(() => {
        chatBox.removeChild(loadingRow);
        let reply = "";
        const txt = text.toLowerCase();

        if (txt.includes('سلام') || txt.includes('مرحبا') || txt.includes('هلا')) {
            reply = "وعليكم السلام! كيف أقدر أساعدك في دراستك اليوم؟";
        } else if (txt.includes('3') || txt.includes('ثالث')) {
            if (txt.includes('وراثة')) reply = "🧬 الوراثة (ثالث): الجينات تحمل الصفات من الآباء للأبناء، و DNA هو المسؤول عن ذلك.";
            else if (txt.includes('درس') || txt.includes('اول')) reply = "🔬 أول درس في ثالث متوسط هو (أسلوب العلم)، يتحدث عن خطوات الطريقة العلمية.";
            else reply = "📙 منهج ثالث متوسط يشمل: أسلوب العلم، الزلازل، الوراثة، والتفاعلات الكيميائية.";
        } else if (txt.includes('2') || txt.includes('ثاني')) {
            if (txt.includes('طاقة')) reply = "⚡ درس الطاقة (ثاني): الطاقة تتحول من شكل لآخر ولا تفنى.";
            else reply = "📗 منهج ثاني متوسط يشمل: الطاقة، الحركة، دورة الماء، والجهاز التنفسي.";
        } else if (txt.includes('1') || txt.includes('اول')) {
            if (txt.includes('خلية')) reply = "🧬 درس الخلية (أول): الخلية هي وحدة بناء الكائن الحي.";
            else reply = "📘 منهج أول متوسط يشمل: العلوم وعملياتها، الخلية، التمثيل الضوئي.";
        } else {
            reply = "💡 اكتب اسم الصف والدرس (مثلاً: 3 متوسط الوراثة) وسأشرحه لك.";
        }
        
        typeWriter(reply);
    }, 1000);
}

// تأثير الكتابة حرف بحرف (لمسة احترافية)
function typeWriter(text) {
    const row = document.createElement('div');
    row.className = 'msg-row ai';
    row.innerHTML = `<div class="avatar">🤖</div><div class="msg-bubble"></div>`;
    chatBox.appendChild(row);
    const bubble = row.querySelector('.msg-bubble');

    let i = 0;
    function type() {
        if (i < text.length) {
            bubble.innerText += text.charAt(i);
            i++;
            chatBox.scrollTop = chatBox.scrollHeight;
            setTimeout(type, 25); // سرعة الكتابة
        }
    }
    type();
}

function addMsg(text, type, icon) {
    const row = document.createElement('div');
    row.className = `msg-row ${type}`;
    row.innerHTML = `<div class="avatar">${icon}</div><div class="msg-bubble">${text}</div>`;
    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
    return row;
}

chatInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendMessage();
});

function simulateScan() {
    document.getElementById('scanResult').style.display = 'block';
}

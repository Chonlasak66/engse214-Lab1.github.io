// โหลดคอมเมนต์จาก API
fetch('http://localhost:3000/comments')
    .then(res => res.json())
    .then(comments => displayComments(comments))
    .catch(err => console.error('โหลดคอมเมนต์ล้มเหลว:', err));

// แสดงคอมเมนต์
function displayComments(comments) {
    const container = document.getElementById('comments-container');
    container.innerHTML = '';
    comments.forEach(comment => {
        const el = document.createElement('div');
        el.innerHTML = `<strong>${comment.name}:</strong> ${comment.text}`;
        container.appendChild(el);
    });
}

// จัดการโพสต์ฟอร์ม
document.getElementById('comment-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name-input').value;
    const text = document.getElementById('comment-input').value;

    // ส่ง POST ไปยัง json-server
    fetch('http://localhost:3000/comments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name, text: text })
    })
    .then(res => res.json())
    .then(newComment => {
        // โหลดใหม่หลังโพสต์
        return fetch('http://localhost:3000/comments');
    })
    .then(res => res.json())
    .then(comments => displayComments(comments))
    .catch(err => console.error('โพสต์คอมเมนต์ล้มเหลว:', err));
});

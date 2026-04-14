const likeBtn = document.querySelector('.like-btn');
const likesText = document.querySelector('.likes');
const commentInput = document.querySelector('.comment-input');
const commentsBox = document.querySelector('.comments');

let likes = 0;

likeBtn.addEventListener('click', () => {
  likes++;
  likesText.textContent = likes + " likes";
});

commentInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && commentInput.value.trim() !== '') {
    const p = document.createElement('p');
    p.textContent = commentInput.value;
    commentsBox.appendChild(p);
    commentInput.value = '';
  }
});
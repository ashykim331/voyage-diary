// 게시물 데이터 (localStorage에 저장)
let posts = JSON.parse(localStorage.getItem('voyagePosts')) || [];

// 페이지 로드 시 게시물 렌더링
document.addEventListener('DOMContentLoaded', () => {
    renderPosts();
});

// 게시물 렌더링 함수
function renderPosts() {
    const postList = document.querySelector('.post-list');
    postList.innerHTML = posts.map((post, index) => `
        <div class="post-item" onclick="viewPost(${index})">
            <div class="post-header">
                <span class="post-number">No.${posts.length - index}</span>
                <span class="post-date">${post.date}</span>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-preview">${post.content.substring(0, 100)}...</p>
        </div>
    `).join('');
}

// 게시물 보기
function viewPost(index) {
    alert(`게시물 상세보기 기능 개발 예정\n제목: ${posts[index].title}`);
}

// 글쓰기 버튼 이벤트
document.querySelector('.write-btn').addEventListener('click', () => {
    const title = prompt('항해일지 제목:');
    const content = prompt('내용:');
    
    if (title && content) {
        const newPost = {
            title: title,
            content: content,
            date: new Date().toLocaleDateString('ko-KR')
        };
        posts.unshift(newPost);
        localStorage.setItem('voyagePosts', JSON.stringify(posts));
        renderPosts();
    }
});
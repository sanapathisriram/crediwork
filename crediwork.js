let currentPostId = null;

// Initial Data (Optional)
const feedContainer = document.getElementById('feedContainer');

function postQuestion() {
    const input = document.getElementById('questionInput');
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a question!");
        return;
    }

    // Create a new post object/element
    const postHTML = createPostElement("@Sai_Srishanth", text);
    
    // Insert at the top of the feed
    feedContainer.insertAdjacentHTML('afterbegin', postHTML);

    // Clear input
    input.value = "";
}

function createPostElement(user, text) {
    const id = Date.now(); // Unique ID for each post
    return `
        <div class="card" id="post-${id}">
            <span class="user-info">${user}</span>
            <p class="question-text">${text}</p>
            <div class="actions">
                <button class="action-link" onclick="handleLike(this)">
                    👍 <span class="like-count">0</span> Reacts
                </button>
                <button class="action-link" onclick="openModal('${id}')">
                    💬 <span class="opinion-count">0</span> Opinions
                </button>
            </div>
        </div>
    `;
}

// Like Logic
function handleLike(btn) {
    const countSpan = btn.querySelector('.like-count');
    let currentCount = parseInt(countSpan.innerText);

    if (btn.classList.contains('active')) {
        btn.classList.remove('active');
        countSpan.innerText = currentCount - 1;
    } else {
        btn.classList.add('active');
        countSpan.innerText = currentCount + 1;
    }
}

// Modal Logic
function openModal(postId) {
    currentPostId = postId;
    document.getElementById('opinionModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('opinionModal').style.display = 'none';
    document.getElementById('opinionInput').value = "";
}

function submitOpinion() {
    const opinionText = document.getElementById('opinionInput').value.trim();
    if (opinionText === "") return;

    // Find the specific post and increment the count
    const postElement = document.getElementById(`post-${currentPostId}`);
    const opinionCountSpan = postElement.querySelector('.opinion-count');
    
    let currentCount = parseInt(opinionCountSpan.innerText);
    opinionCountSpan.innerText = currentCount + 1;

    // In a real app, you'd also append the comment text to the card here.
    alert("Opinion posted!");
    closeModal();
}
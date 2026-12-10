const INITIAL_LIKES = 100;
const INITIAL_DISLIKES = 20;

const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");
const likeCountEl = document.getElementById("like-count");
const dislikeCountEl = document.getElementById("dislike-count");
const voteStatusEl = document.getElementById("vote-status");
const commentInput = document.getElementById("comment-input");
const submitCommentBtn = document.getElementById("submit-comment");
const resetBtn = document.getElementById("reset-btn");
const commentStatusEl = document.getElementById("comment-status");
const commentsListEl = document.getElementById("comments-list");

let likes = INITIAL_LIKES;
let dislikes = INITIAL_DISLIKES;
let comments = [];

function setCookie(name, value, days = 7) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
    const prefix = `${name}=`;
    const parts = document.cookie.split("; ");
    for (const part of parts) {
        if (part.startsWith(prefix)) {
            return decodeURIComponent(part.slice(prefix.length));
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function renderUI() {
    likeCountEl.textContent = likes;
    dislikeCountEl.textContent = dislikes;

    const userVote = getCookie("userVote");
    likeBtn.disabled = Boolean(userVote);
    dislikeBtn.disabled = Boolean(userVote);
    likeBtn.classList.toggle("active", userVote === "like");
    dislikeBtn.classList.toggle("active", userVote === "dislike");

    if (userVote) {
        voteStatusEl.textContent = `You voted "${userVote}". Click Clear to reset.`;
    } else {
        voteStatusEl.textContent = "";
    }

    const hasCommented = getCookie("hasCommented");
    submitCommentBtn.disabled = Boolean(hasCommented);
    commentInput.disabled = Boolean(hasCommented);
    commentStatusEl.textContent = hasCommented
        ? "You have already submitted a comment. Click Clear to reset."
        : "";

    commentsListEl.innerHTML = "";
    comments.forEach((comment) => {
        const li = document.createElement("li");
        li.textContent = comment;
        commentsListEl.appendChild(li);
    });
}

function loadStateFromCookies() {
    const savedLikes = getCookie("likesCount");
    const savedDislikes = getCookie("dislikesCount");
    const savedComments = getCookie("commentsList");

    likes = savedLikes !== null ? parseInt(savedLikes, 10) : INITIAL_LIKES;
    dislikes = savedDislikes !== null ? parseInt(savedDislikes, 10) : INITIAL_DISLIKES;

    if (savedComments) {
        try {
            comments = JSON.parse(savedComments);
        } catch {
            comments = [];
        }
    } else {
        comments = [];
    }

    renderUI();
}

likeBtn.addEventListener("click", () => {
    if (getCookie("userVote")) return;
    likes += 1;
    setCookie("likesCount", likes);
    setCookie("userVote", "like");
    renderUI();
});

dislikeBtn.addEventListener("click", () => {
    if (getCookie("userVote")) return;
    dislikes += 1;
    setCookie("dislikesCount", dislikes);
    setCookie("userVote", "dislike");
    renderUI();
});

submitCommentBtn.addEventListener("click", () => {
    if (getCookie("hasCommented")) return;
    const text = commentInput.value.trim();
    if (!text) {
        commentStatusEl.textContent = "Please write a comment before submitting.";
        return;
    }

    comments.push(text);
    setCookie("commentsList", JSON.stringify(comments));
    setCookie("hasCommented", "true");
    commentInput.value = "";
    renderUI();
});

resetBtn.addEventListener("click", () => {
    deleteCookie("userVote");
    deleteCookie("likesCount");
    deleteCookie("dislikesCount");
    deleteCookie("commentsList");
    deleteCookie("hasCommented");

    likes = INITIAL_LIKES;
    dislikes = INITIAL_DISLIKES;
    comments = [];
    commentInput.value = "";
    renderUI();
    voteStatusEl.textContent = "Your vote and comments have been reset.";
});

loadStateFromCookies();

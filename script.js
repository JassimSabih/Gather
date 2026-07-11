const accountHeader = document.querySelector(".account-header");
const overlay = document.querySelector(".overlay");
const createPostBtn = document.querySelector(".create-post");
// For small screens
const sideBar = document.querySelector(".sidebar");
const createPostGroupBtn = document.querySelector(".create-button");
const createPostGroupSb = document.querySelector(".create-post-group-container");

// Popular Groups


const postsData = [
    {
        id: 0,
        accountName: "Stephen Rock",
        accountId: "stephrock",
        accountImg: "photos/Profile-images/pete-dunne.jpg",
        postDate: "1h ago",
        title: "Greatest WWE enternce",
        content: `
        1. The Undertaker — The Definition of Legendary
        2. Shawn Michaels — “The Heartbreak Kid” Steals the Show
        3. Triple H — The King of WrestleMania Spectacle
        4. Stone Cold Steve Austin — Pure Crowd Energy
        5. Edge — The Ultimate Return Entrance
        6. Bray Wyatt — Wrestling’s Horror Masterpiece
        7. Cody Rhodes — Modern-Day Main Event Energy
        8. The Ultimate Warrior — Controlled Chaos
        `,
        img: "photos/Posts-images/undertaker.webp",
        likes: 500,
        comments: 24,
        liked: false
    },
    {
        id: 1,
        accountName: "Yousef Mahmoud",
        accountId: "y428",
        accountImg: "photos/Profile-images/luffy-pfp.jpg",
        postDate: "3h ago",
        title: "Best anime transformation scenes ranked",
        img: "photos/Posts-images/Dragon-Ball-Z.jpg",
        likes: 1200,
        comments: 64,
        liked: false
        
    },
    {
        id: 2,
        accountName: "Ahmed Al-Awad",
        accountId: "ahmed01",
        accountImg: "photos/Profile-images/erling-haaland.jpg",
        postDate: "7h ago",
        title: "Can anyone ever surpass Messi?",
        img: "photos/Posts-images/messi.jpg",
        likes: 1510,
        comments: 104,
        liked: false
    },
    {
        id: 3,
        accountName: "Sam Robert",
        accountId: "swissguy",
        accountImg: "photos/Profile-images/Anime-PFP.jpg",
        postDate: "8h ago",
        title: "Old games that are still better than new ones",
        img: "photos/Posts-images/Older-Games.avif",
        likes: 600,
        comments: 24,
        liked: false
    },
    {
        id: 4,
        accountName: "Mason Madrid",
        accountId: "mm200",
        accountImg: "photos/Profile-images/toni-kroos.png",
        postDate: "9h ago",
        title: "The Era of Messi and Ronaldo",
        img: "photos/Posts-images/messi-vs-ronaldo.jpg",
        likes: 4010,
        comments: 124,
        liked: false
    },
    {
        id: 5,
        accountName: "Saad",
        accountId: "s88d",
        accountImg: "photos/Profile-images/bb-pfp.jpg",
        postDate: "10h ago",
        title: "TV Shows Everyone Should Watch Once",
        img: "photos/Posts-images/breaking-bad2.webp",
        likes: 3004,
        comments: 124,
        liked: false
    }
];

const popularGroups = [
    {
        id: 35,
        groupIcon: "photos/Groups-icons/Roshn-League.webp",
        groupTitle: "ROSHIN Fans",
        members: 35000,
        admin: "Ahmed Al-Awad",
        adminImg: "photos/Profile-images/erling-haaland.jpg",
        groupCategory: "Football",
        joined: false
    },
    {
        id: 34,
        groupIcon: "photos/Groups-icons/wrestling.jpeg",
        groupTitle: "Wrestling Empire",
        members: 34500,
        admin: "Stephen Rock",
        adminImg: "photos/Profile-images/pete-dunne.jpg",
        groupCategory: "Wrestling",
        joined: false
    },
    {
        id: 23,
        groupIcon: "photos/Groups-icons/one-piece.jpg",
        groupTitle: "One Piece",
        members: 23000,
        admin: "Yosuf Mahmoud",
        adminImg: "photos/Profile-images/luffy-pfp.jpg",
        groupCategory: "Anime",
        joined: false
    },
    {
        id: 17,
        groupIcon: "photos/Groups-icons/indie-hackers.jpg",
        groupTitle: "Indie Hackers",
        members: 17000,
        admin: "Ricky Martin",
        adminImg: "photos/Profile-images/spiderman-pfp.jpeg",
        groupCategory: "Startups",
        joined: false
    },
    {
        id: 27,
        groupIcon: "photos/Groups-icons/attack-on-titan.jpg",
        groupTitle: "Attack On Titan",
        members: 27950,
        admin: "Ethan Sally",
        adminImg: "photos/Profile-images/jin-woo-pfp.png",
        groupCategory: "Anime",
        joined: false
    }
];

const topMembers = [
    {
        accountImg: "photos/Profile-images/jin-woo-pfp.png",
        accountName: "Ethan Sally",
        accountId: "ethan.sal"
    },
    {
        accountImg: "photos/Profile-images/erling-haaland.jpg",
        accountName: "Ahmed Al-Awad",
        accountId: "ahmed01"
    },
    {
        accountImg: "photos/Profile-images/spiderman-pfp.jpeg",
        accountName: "Ricky Martin",
        accountId: "rmsman"
    },
    {
        accountImg: "photos/Profile-images/toni-kroos.png",
        accountName: "Mason Madrid",
        accountId: "mm200"
    },
    {
        accountImg: "photos/Profile-images/bb-pfp.jpg",
        accountName: "Saad",
        accountId: "s88d"
    },
    {
        accountImg: "photos/Profile-images/pete-dunne.jpg",
        accountName: "Stephen Rock",
        accountId: "stephrock"
    },
    {
        accountImg: "photos/Profile-images/pfp.jpeg",
        accountName: "Joseph Paul",
        accountId: "jpaul"
    }
];

let myGroups = [
    {
        id: 35,
        groupIcon: "photos/Groups-icons/roshn-league.webp",
        groupTitle: "ROSHIN Fans",
        members: 35000
    },
    {
        id: 23,
        groupIcon: "photos/Groups-icons/one-piece.jpg",
        groupTitle: "One Piece",
        members: 23000
    },
    {
        id: 27,
        groupIcon: "photos/Groups-icons/attack-on-titan.jpg",
        groupTitle: "Attack On Titan",
        members: 27950
    },
    {
        id:34,
        groupIcon: "photos/Groups-icons/wrestling.jpeg",
        groupTitle: "Wrestling Empire",
        members: 34500
    },
    {
        id: 30,
        groupIcon: "photos/Groups-icons/premier-league.webp",
        groupTitle: "Premier Watch Along",
        members: 30000
    },
    {
        id: 25,
        groupIcon: "photos/Groups-icons/animation.jpeg",
        groupTitle: "Movie Talks",
        members: 25000,
    },
    {
        id: 16,
        groupIcon: "photos/Groups-icons/indie-hackers.jpg",
        groupTitle: "Indie Hackers",
        members: 17000,
    }
];

// Posts
function showCreatePost() {
    const createPost = document.createElement("div");
    createPost.classList.add("create-post-container");
    createPost.style.zIndex = 100;
    overlay.appendChild(createPost);
    overlay.classList.add("show");

    createPost.innerHTML = `
        <div class = "create-a-post-close">
        <p class="cap">Create a post</p>
        <img class="close" src="photos/icons/close-icon.png" alt="close-icon" draggable="false">
        </div>

        <div class="cap-account">
            <div class="account-img"></div>
            <div class="cap-name-id">
                <p class="account-name">Jassem</p>
                <p class="account-id">@jassem</p>
            </div>
        </div>

        <textarea class="textbox-post" placeholder="Whats in your mind...?"></textarea>

        <div class="insert-image-link">

            <div class="iil">
                <img class="close" src="photos/icons/image-icon.png" alt="image-icon" draggable="false">
                <P class="iil-title">Image</p>
            </div>

            <div class="iil">
                <img class="close" src="photos/icons/link-icon.png" alt="link-icon" draggable="false">
                <P class="iil-title">Link</p>
            </div>
        </div>

        <button class="post-button">Post</button>
    `
    const postBtn = document.querySelector(".post-button");

    closeBtn(createPost)

    postBtn.addEventListener("click", () => {
        createdPost(createPost)
    })

}



function PostsRender(filteredPosts = null) {
    const container = document.querySelector(".gf-posts-container");
    container.innerHTML = ""; // Important
    const gfPosts = filteredPosts || postsData; // filteredPost is for the post that you searched up

    gfPosts.forEach(post => {
        const postHTML = `
        <div class="gf-post" data-id="${post.id}">
            <div class="gf-post-account-options">

                        <div class="gf-account">
                            <img class="gf-account-img" src=${post.accountImg} alt="profile-photo">

                            <div class="gf-account-name-id-date">

                            <div class="gf-account-name-id">
                                <p class="gf-account-name">${post.accountName}</p>
                                <p class="gf-account-id">@${post.accountId}</p>
                            </div>
                                <p class="gf-post-date">${post.postDate}</p>
                            </div>

                        </div>

                        <p class="gf-options" title="Options">•••</p>

                    </div>

                    <div class="gf-post-info" onclick="showPost(${post.id}, this)" data-id="${post.id}">
                    <p class="gf-post-title">${post.title}</p>
                    ${post.img ? `<img class="gf-post-img" src=${post.img}>` : ""}
                    </div>

                    <div class="gf-likes-comments-share">
                        <div onclick="likeSystem(${post.id}, this)" class="gf-post-likes-container">
                            <img src="${post.liked ? "photos/icons/like-icon.png" : "photos/icons/white-heart.png"}" alt="like-button" class="like-icon">
                            <p class="gf-likes-numbers ${post.liked ? "liked-color" : ""}">${countFormat(post.likes)}</p>
                        </div>
                        <div class="gf-comments-container">
                            <img src="photos/icons/comment-icon.png" alt="comment-icon">
                            <p class="gf-comments-numbers">${post.comments}</p>
                        </div>

                        <div onclick="showShareBtn()" class="gf-share-container" title="Share the post">
                            <img src="photos/icons/share-icon.png" alt="share-icon">
                            <p class="gf-share">Share</p>
                        </div>
                    </div>
        </div>
        `
        container.innerHTML += postHTML;
    })
}

function createdPost(createPost) {
    const textbox = document.querySelector(".textbox-post").value.trim();
    if (!textbox) {
        alert("Please write something to post.")
        createPost.add();
        overlay.style.display = "block";
        return
    }

    const newPost = {
        id: Date.now(),
        accountName: "Jassem",
        accountId: "jassem",
        accountImg: "photos/Profile-images/white-img.png",
        postDate: timeAgo(),
        title: textbox,
        img: null,
        content: null,
        likes: 0,
        comments: 0,
        liked: false
    }

    postsData.unshift(newPost);
    PostsRender();
    textbox.value = "";
    createPost.remove();
    overlay.classList.remove("show")
}

function showPost(postId, element) {
    const post = postsData.find(p => p.id === postId);
    const postShowing = document.createElement("div");
    postShowing.dataset.id = post.id;
    postShowing.classList.add("post");
    overlay.appendChild(postShowing);
    overlay.classList.add("show");
    document.body.style.overflowY = "hidden";

    postShowing.innerHTML = `
        <div class="post-account-close">

                        <div class="gf-account">
                            <img class="gf-account-img" src=${post.accountImg} alt="profile-photo">

                            <div class="gf-account-name-id-date">

                            <div class="gf-account-name-id">
                                <p class="gf-account-name">${post.accountName}</p>
                                <p class="gf-account-id">@${post.accountId}</p>
                            </div>
                                <p class="gf-post-date">${post.postDate}</p>
                            </div>

                        </div>

                        <img class="close" src="photos/icons/close-icon.png" alt="close-icon" draggable="false">
                    </div>

                    <div class="post-info">
                    <p class="post-title">${post.title}</p>
                    ${post.img ? `<img class="post-img" src=${post.img}>` : ""}
                    ${post.content ? `<p class="post-content">${post.content}</p>` : ""}
                    </div>

                    <div class="likes-comments-share">
                        <div onclick="likeSystem(${post.id}, this)" class="post-likes-container">
                            <img src="${post.liked ? "photos/icons/like-icon.png" : "photos/icons/white-heart.png"}" alt="like-button" class="like-icon">
                            <p class="gf-likes-numbers ${post.liked ? "liked-color" : ""}">${countFormat(post.likes)}</p>
                        </div>
                        <div class="gf-comments-container">
                            <img src="photos/icons/comment-icon.png" alt="comment-icon">
                            <p class="gf-comments-numbers">${post.comments}</p>
                        </div>

                        
                    </div>
    `
    closeBtn(postShowing);
}

function likeSystem(postId, element) {
    const post = postsData.find(p => p.id === postId);
    if (!post) return // If for some reason no posts to be found the function stops immediately

    const likeIcon = element.querySelector(".like-icon");
    const likeNum = element.querySelector(".gf-likes-numbers");

    // To show the likes in the showPost() function
    const gatherPost = document.querySelector(`.gf-post[data-id="${post.id}"]`);
    const postLikesNum = gatherPost?.querySelector(".gf-likes-numbers"); // The ? is optional chaining, it means only do this if gatherPost exist
    const postLikeIcon = gatherPost?.querySelector(".like-icon")

    if (post.liked) {
        post.likes --;
        post.liked = false;
        likeIcon.src = "photos/icons/white-heart.png";
        if (postLikeIcon) postLikeIcon.src = "photos/icons/white-heart.png";
        likeNum.classList.remove("liked-color")
        if (postLikesNum) postLikesNum.classList.remove("liked-color");
    } else {
        post.likes ++;
        post.liked = true;
        likeIcon.src = "photos/icons/like-icon.png";
        if (postLikeIcon) postLikeIcon.src = "photos/icons/like-icon.png";
        likeNum.classList.add("liked-color")
        if (postLikesNum) postLikesNum.classList.add("liked-color");
    }
    likeNum.textContent = countFormat(post.likes);
    if (postLikesNum) postLikesNum.textContent = countFormat(post.likes);
}   

// Groups
function popularGroupsRender(filteredGroups = null) {
    const container = document.querySelector(".popular-groups");
    container.innerHTML = "";
    const groups = filteredGroups || popularGroups;

    groups.forEach(group => {
        const groupHTML = `
            <div class="popular-group">

                <div class="group-icon-title-members">
                    <img class="group-icon" src=${group.groupIcon} alt="group-icon">
                    <div class="group-title-members">
                        <p class="group-title">${group.groupTitle}</p>
                        <p class="group-members">⦿${countFormat(group.members)} Members</p>
                        <p class="group-members group-members-display">⦿${countFormat(group.members)}</p>

                        <div class="group-admin-container">
                        <img class="group-admin-img" src=${group.adminImg} alt="profile-photo">
                        <p class="group-admin-name">${group.admin}</p>
                        </div>

                    </div>
                </div>

                <div class="pg-category-join-container">
                    <p class="pg-category">${group.groupCategory}</p>
                    <button onclick="joinedBtn(${group.id}, this)" class="pg-join">Join</button>
                </div>
            </div>
        `
        container.innerHTML += groupHTML;
    })
}

function joinedBtn(groupId, element) {
    const group = popularGroups.find(g => g.id === groupId);
    const membersNum = element.closest(".popular-group").querySelector(".group-members"); // closest() is to get the main container
    const membersNumDis = element.closest(".popular-group").querySelector(".group-members-display");

    const myGroupMember = document.querySelector(`.gf-group[data-id="${groupId}"] .group-members`)


    if (group.joined) {
        element.classList.remove("pg-joined");
        element.textContent = "Join";
        group.members--;
        group.joined = false;
    } else {
        element.classList.add("pg-joined");
        element.textContent = "Joined ✓";
        group.members++;
        group.joined = true;
        
    }
    membersNum.textContent = `⦿${countFormat(group.members)} Members`;
    membersNumDis.textContent = `⦿${countFormat(group.members)}`;
    myGroupMember.textContent = `⦿${countFormat(group.members)} Members`;

}   


function myGroupsRender() {
    const container = document.querySelector(".gf-groups");
    container.innerHTML = "";

    myGroups.forEach(group => {
        const myGroup = `
            <div class="gf-group" data-id="${group.id}">
                        <img class="gf-group-icon" src=${group.groupIcon} alt="Gather-Feed-group-icon">

                        <div class="gf-group-title-members">
                            <p class="gf-group-title">${group.groupTitle}</p>
                            <p class="group-members" id="myGroupMember">⦿${countFormat(group.members)} Members</p>
                        </div>
             </div>
        `
        
        container.innerHTML += myGroup;
    })
    
}

function topMembersRender() {
    const container = document.querySelector(".gf-tm-accounts");
    container.innerHTML = "";
    topMembers.forEach(member => {
        const tmAccount = `
            <div class="gf-tm-account">
                        <img class="gf-tm-account-img" src=${member.accountImg} alt="profile-photo">

                        <div class="gf-tm-account-name-id">
                            <p class="gf-tm-account-name">${member.accountName}</p>
                            <p class="gf-tm-account-id">@${member.accountId}</p>

                        </div>

            </div>
        `
        container.innerHTML += tmAccount;
    })
}

function countFormat(num) {
    if (num >= 1000000) {
        return parseFloat((num / 1000000).toFixed(1)) + "m"; // toFixed() is to show how many decimals example: 1240 / 1000 = 1.24
    } else if (num >= 999950) {
        return "1m"
    } else if (num >= 1000) {
        return parseFloat((num / 1000).toFixed(1)) + "k"
    }
    return num
}

// For small screens
createPostGroupBtn.addEventListener("click", () => {
    createPostGroupSb.classList.toggle("active-create-post-group");
    setTimeout(() => {
        document.addEventListener("click", function handler(e) {
            if(!createPostGroupSb.contains(e.target)) {
                createPostGroupSb.classList.toggle("active-create-post-group");
                document.removeEventListener("click", handler)
            }
        })
    }, 100);
});


function showProfile() {
    const overlaySideBar = document.querySelector(".sidebar-overlay");
    const accountInfo = document.createElement("div");
    accountInfo.classList.add("account-info");
    overlaySideBar.appendChild(accountInfo);
    

    accountInfo.innerHTML = `
        <div class = "account-info-img-name">
            <div class ="account-info-img"></div>

            <div class="account-name-id">
            <p class="account-name">Jassem</p>
            <p class="account-id">@jassem</p>
            </div>
        </div>

        <div class="profile-settings-saved">

            <div class="pss-container">
                <img src="photos/icons/account-icon.png" alt="profile-icon" draggable="false">
                <p class="pss-name">Profile</p>
            </div>

            <div class="pss-container">
                <img src="photos/icons/settings-icon.png" alt="settings-icon" draggable="false">
                <p class="pss-name">Settings</p>
            </div>

            <div class="pss-container">
                <img src="photos/icons/saved-icon.png" alt="profile-icon" draggable="false">
                <p class="pss-name">Saved Posts</p>
            </div>
        </div>
    `
    closeBtn(accountInfo);
    sideBarMenu();
}

function sideBarMenu() {
    const overlaySideBar = document.querySelector(".sidebar-overlay");
    sideBar.classList.add("active");
    overlaySideBar.classList.add("sidebar-active");
    sideBar ? overlay.classList.remove("show") : overlay.classList.add("show");

    setTimeout(() => {
        document.addEventListener("click", function handler(e) {
            if(!sideBar.contains(e.target)) {
                sideBar.classList.remove("active");
                overlaySideBar.classList.remove("sidebar-active");
                
                document.removeEventListener("click", handler)
            }
        })
    }, 100);
    
}


accountHeader.addEventListener("click", () => {
    showProfile();
})


createPostBtn.addEventListener("click", () => {
    showCreatePost();
})

function timeAgo() {
    const seconds = Math.floor((Date.now() - Date.now()) / 1000);
    if (seconds < 60) return `Just now`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
}

function closeBtn(element) {
    const close = document.querySelector(".close");

    if (close) {
    close.addEventListener("click", () => {
        element.remove()
        overlay.classList.remove("show")
        document.body.style.overflowY = "auto";

    });
    }

    //Remove the element from the page
    setTimeout(() => {
        document.addEventListener("click", function handler(e) {
            if (!element.contains(e.target)) {
                element.remove();
                overlay.classList.remove("show")
                document.body.style.overflowY = "auto";
            }
        document.removeEventListener("click", handler)
        })
    }, 100)

}

function showShareBtn() {
    const shareCon = document.createElement("div");
    shareCon.classList.add("share-container")
    overlay.style.display = "flex";
    overlay.appendChild(shareCon);

    shareCon.innerHTML = `
        <div class = "create-a-post-close">
        <p class="cap">Share the post</p>
        <img class="close" src="photos/icons/close-icon.png" alt="close-icon" draggable="false">
        </div>
    `
        document.querySelector(".close").addEventListener("click", () => {
            shareCon.remove();
            overlay.style.display = "none";
        })

    setTimeout(() => {
        document.addEventListener("click", function handler(e) {
            if (!shareCon.contains(e.target)) {
                shareCon.remove();
                overlay.style.display = "none";
            }
        document.removeEventListener("click", handler)
        })
    }, 100)
}

// Initialize everything
function init() {
    popularGroupsRender();
    PostsRender();
    topMembersRender();
    myGroupsRender();
}
// Boot everything
window.onload = init
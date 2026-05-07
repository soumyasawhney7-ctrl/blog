 const defaultBlogs = [
    {
        id: 1,
        title: "The Magic of Pink Aesthetics in Design",
        preview: "Discover how soft pastels and vibrant pinks can transform a user interface from cold and corporate to warm and inviting.",
        content: `
            <p>Color psychology plays a massive role in how we perceive digital products. For years, corporate blue and stark minimalism dominated the web.</p>
            <h2>Why Pink?</h2>
            <p>Pink is often associated with warmth, creativity, and approachability. By incorporating pink shades like blush or fuchsia, designers can create interfaces that feel more personal and less intimidating.</p>
            <blockquote>"A splash of pink can turn an ordinary layout into an unforgettable experience."</blockquote>
            <p>From subtle hover states to bold hero backgrounds, the versatility of pink makes it an excellent choice for modern, lifestyle-focused applications.</p>
        `,
        category: "Design",
        date: "May 2, 2026",
        readTime: "4 min read",
        author: {
            name: "Emma Rose",
            role: "UI/UX Designer",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    },
    {
        id: 2,
        title: "The Future of Web Development in 2026",
        preview: "Explore the cutting-edge technologies shaping the web, from AI-driven development to advanced CSS features and WebAssembly.",
        content: `
            <p>The web development landscape is evolving faster than ever. As we look ahead, several key technologies are transforming how we build and interact with the web.</p>
            <h2>AI-Assisted Coding</h2>
            <p>Artificial Intelligence is no longer just a buzzword; it's a vital tool for developers. Tools like advanced code copilots are helping write boilerplate, debug complex logic, and even suggest optimal architecture.</p>
            <h2>Next-Gen CSS</h2>
            <p>CSS has seen massive upgrades. Native nesting, container queries, and new viewport units have drastically reduced the need for preprocessors and complex JavaScript workarounds. Building complex, responsive layouts has never been more elegant.</p>
        `,
        category: "Technology",
        date: "May 1, 2026",
        readTime: "6 min read",
        author: {
            name: "Alex Rivera",
            role: "Senior Frontend Engineer",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    },
    {
        id: 3,
        title: "Mastering the Remote Work Lifestyle",
        preview: "Tips and strategies for staying productive, maintaining mental health, and building connections while working from anywhere.",
        content: `
            <p>Remote work offers incredible flexibility, but it comes with its own set of challenges. Creating boundaries between work and life is critical.</p>
            <h2>Setting Up Your Workspace</h2>
            <p>Your environment dictates your productivity. Invest in a good chair, proper lighting, and a dedicated space that you can physically leave at the end of the day.</p>
            <h2>Communication is Key</h2>
            <p>In a remote setting, over-communication is better than under-communication. Use asynchronous tools effectively, and don't hesitate to jump on a quick video call to resolve complex issues.</p>
        `,
        category: "Lifestyle",
        date: "Apr 28, 2026",
        readTime: "5 min read",
        author: {
            name: "Marcus Johnson",
            role: "Digital Nomad",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    },
    {
        id: 4,
        title: "Travel: Finding Hidden Gems in Kyoto",
        preview: "Skip the crowded tourist spots and discover the serene, untouched beauty of Kyoto's lesser-known temples and gardens.",
        content: `
            <p>Kyoto is famous for its breathtaking temples, but the most popular spots are often overcrowded. To truly experience the magic of the city, you need to venture off the beaten path.</p>
            <h2>Otagi Nenbutsu-ji</h2>
            <p>Tucked away in the Arashiyama mountains, this temple is home to 1,200 whimsical stone statues. Each one has a unique facial expression, carved by worshippers decades ago.</p>
            <h2>A Walk Through Philosophy</h2>
            <p>While the Philosopher's Path is well-known during cherry blossom season, visiting it early in the morning during autumn offers a peaceful, reflective experience that is hard to match.</p>
        `,
        category: "Travel",
        date: "Apr 25, 2026",
        readTime: "7 min read",
        author: {
            name: "Sarah Chen",
            role: "Travel Photographer",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    },
    {
        id: 5,
        title: "Understanding Glassmorphism UI",
        preview: "A deep dive into the glassmorphism trend, exploring how blurred backgrounds and semi-transparent layers create depth.",
        content: `
            <p>Glassmorphism is a UI design trend that mimics the look of frosted glass. It relies on a combination of background blur, transparency, and a light border to create a layered, 3D effect.</p>
            <h2>Key Characteristics</h2>
            <p>The most important part of glassmorphism is the backdrop-filter property in CSS. This allows whatever is behind the element to be blurred, giving the illusion of depth.</p>
            <blockquote>"Transparency is not just an aesthetic choice; it's a tool for hierarchy."</blockquote>
            <p>When used sparingly, glassmorphism can make your interface feel premium and modern without being overwhelming.</p>
        `,
        category: "Design",
        date: "Apr 20, 2026",
        readTime: "5 min read",
        author: {
            name: "David Kim",
            role: "Product Designer",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    },
    {
        id: 6,
        title: "The Rise of Minimalist Living",
        preview: "How adopting a minimalist mindset can reduce stress, increase focus, and help you find joy in the simple things.",
        content: `
            <p>In a world of constant consumption, minimalism offers a refreshing alternative. It's not about throwing everything away; it's about intentionally choosing what brings value to your life.</p>
            <h2>Starting Small</h2>
            <p>The best way to start is by decluttering a single room or even a single drawer. The psychological weight lifted by removing unnecessary items is profound.</p>
            <h2>Digital Minimalism</h2>
            <p>Minimalism extends beyond physical possessions. Auditing your digital life—unsubscribing from emails, deleting unused apps, and limiting screen time—is just as crucial.</p>
        `,
        category: "Lifestyle",
        date: "Apr 15, 2026",
        readTime: "4 min read",
        author: {
            name: "Maya Patel",
            role: "Wellness Coach",
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        isUserCreated: false
    }
];

// Data Initialization
function getBlogs() {
    const data = localStorage.getItem('blogtown_posts');
    if (!data) {
        localStorage.setItem('blogtown_posts', JSON.stringify(defaultBlogs));
        return defaultBlogs;
    }
    let parsedData = JSON.parse(data);
    
    // Automatically inject the 2 new blogs if they don't exist yet
    // but preserve any user-created blogs.
    if (!parsedData.find(b => b.id === 5)) {
        parsedData = [...parsedData, defaultBlogs[4], defaultBlogs[5]];
        localStorage.setItem('blogtown_posts', JSON.stringify(parsedData));
    }
    
    return parsedData;
}

function saveBlogs(blogsArray) {
    localStorage.setItem('blogtown_posts', JSON.stringify(blogsArray));
}

// User & Auth State
let currentUser = JSON.parse(localStorage.getItem('blogtown_current_user')) || null;

// App State
const state = {
    currentView: 'home', // 'home' | 'post' | 'about'
    currentPostId: null,
    searchQuery: '',
    activeCategory: 'All',
    categories: ['All', 'Technology', 'Design', 'Lifestyle', 'Travel', 'Other']
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const homeTemplate = document.getElementById('home-view-template');
const postTemplate = document.getElementById('single-post-template');
const searchInput = document.getElementById('search-input');
const logo = document.getElementById('logo');
const navHome = document.getElementById('nav-home');
const navAbout = document.getElementById('nav-about');
const aboutTemplate = document.getElementById('about-view-template');

// Auth DOM Elements
const authButtons = document.getElementById('auth-buttons');
const userProfile = document.getElementById('user-profile');
const userGreeting = document.getElementById('user-greeting');
const userAvatar = document.getElementById('user-avatar');
const navLogin = document.getElementById('nav-login');
const navSignup = document.getElementById('nav-signup');
const navLogout = document.getElementById('nav-logout');

const authModal = document.getElementById('auth-modal');
const closeAuthModal = document.getElementById('close-auth-modal');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const authModalTitle = document.getElementById('auth-modal-title');

// Modal Elements
const navCreate = document.getElementById('nav-create');
const blogModal = document.getElementById('blog-modal');
const closeModalBtn = document.getElementById('close-modal');
const cancelModalBtn = document.getElementById('cancel-modal');
const createBlogForm = document.getElementById('create-blog-form');
const postImageInput = document.getElementById('post-image');
const imagePreview = document.getElementById('image-preview');
const uploadPlaceholder = document.getElementById('upload-placeholder');
const removeImageBtn = document.getElementById('remove-image');

// Initialize App
function init() {
    updateAuthUI();
    setupEventListeners();
    setupModalListeners();
    setupAuthListeners();
    renderView();
}

function updateAuthUI() {
    if (currentUser) {
        authButtons.classList.add('hidden');
        userProfile.classList.remove('hidden');
        navCreate.classList.remove('hidden');
        userGreeting.textContent = `Hi, ${currentUser.name.split(' ')[0]}`;
        userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
    } else {
        authButtons.classList.remove('hidden');
        userProfile.classList.add('hidden');
        navCreate.classList.add('hidden');
    }
}

// Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase();
        if (state.currentView !== 'home') {
            state.currentView = 'home';
            renderView();
        } else {
            renderBlogGrid(); // Live search
        }
    });

    logo.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToHome();
    });

    navHome.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToHome();
    });

    navAbout.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToAbout();
    });
}

function navigateToHome() {
    state.currentView = 'home';
    state.currentPostId = null;
    state.searchQuery = '';
    searchInput.value = '';
    state.activeCategory = 'All';
    updateActiveNavLink('nav-home');
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToAbout() {
    state.currentView = 'about';
    state.currentPostId = null;
    updateActiveNavLink('nav-about');
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateActiveNavLink(activeId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.id === activeId) {
            link.classList.add('active');
        }
    });
}

// Router/Renderer
function renderView() {
    mainContent.innerHTML = '';
    
    if (state.currentView === 'home') {
        const homeNode = homeTemplate.content.cloneNode(true);
        mainContent.appendChild(homeNode);
        renderCategories();
        renderBlogGrid();
    } else if (state.currentView === 'post' && state.currentPostId) {
        const postNode = postTemplate.content.cloneNode(true);
        mainContent.appendChild(postNode);
        renderSinglePost(state.currentPostId);
    } else if (state.currentView === 'about') {
        const aboutNode = aboutTemplate.content.cloneNode(true);
        mainContent.appendChild(aboutNode);
    }
}

// Render Categories
function renderCategories() {
    const container = document.getElementById('categories-container');
    if (!container) return;
    
    container.innerHTML = '';
    state.categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${state.activeCategory === category ? 'active' : ''}`;
        btn.textContent = category;
        btn.addEventListener('click', () => {
            state.activeCategory = category;
            
            // Update active class
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            renderBlogGrid();
        });
        container.appendChild(btn);
    });
}

// Render Blog Grid
function renderBlogGrid() {
    const grid = document.getElementById('blog-grid');
    const noResults = document.getElementById('no-results');
    if (!grid || !noResults) return;

    grid.innerHTML = '';
    const allBlogs = getBlogs();

    // Filter blogs
    const filteredBlogs = allBlogs.filter(blog => {
        const matchesSearch = blog.title.toLowerCase().includes(state.searchQuery) || 
                              blog.preview.toLowerCase().includes(state.searchQuery);
        const matchesCategory = state.activeCategory === 'All' || blog.category === state.activeCategory;
        return matchesSearch && matchesCategory;
    });

    // Sort: newest first based on ID (timestamp)
    filteredBlogs.sort((a, b) => b.id - a.id);

    if (filteredBlogs.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    noResults.style.display = 'none';

    filteredBlogs.forEach((blog, index) => {
        const card = document.createElement('article');
        card.className = 'blog-card';
        card.style.animationDelay = `${(index % 10) * 0.05}s`;
        
        card.innerHTML = `
            <div class="blog-card-img-wrapper">
                <img src="${blog.image}" alt="${blog.title}">
            </div>
            <div class="blog-card-content">
                <div class="blog-category">${blog.category}</div>
                <h2 class="blog-title">${blog.title}</h2>
                <p class="blog-preview">${blog.preview}</p>
                <div class="blog-meta">
                    <div class="blog-author">
                        <img src="${blog.author.image}" alt="${blog.author.name}">
                        <span>${blog.author.name}</span>
                    </div>
                    <span>${blog.readTime}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            state.currentView = 'post';
            state.currentPostId = blog.id;
            renderView();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        grid.appendChild(card);
    });
}

// Render Single Post
function renderSinglePost(id) {
    const allBlogs = getBlogs();
    const post = allBlogs.find(b => b.id === id);
    if (!post) return navigateToHome();

    // Populate post details
    document.getElementById('sp-category').textContent = post.category;
    document.getElementById('sp-date').textContent = post.date;
    document.getElementById('sp-read-time').textContent = post.readTime;
    document.getElementById('sp-title').textContent = post.title;
    document.getElementById('sp-author-img').src = post.author.image;
    document.getElementById('sp-author-name').textContent = post.author.name;
    document.getElementById('sp-author-role').textContent = post.author.role;
    document.getElementById('sp-cover-img').src = post.image;
    document.getElementById('sp-content').innerHTML = post.content;

    // Back button
    document.getElementById('back-to-home').addEventListener('click', navigateToHome);

    // Edit / Delete Logic for User Created Posts
    const ownerActions = document.getElementById('owner-actions');
    // Only show edit/delete if the current user is the one who created it. 
    // For simplicity, if it's userCreated and we are logged in, we let them edit.
    if (post.isUserCreated && currentUser) {
        ownerActions.classList.remove('hidden');
        
        document.getElementById('edit-post-btn').addEventListener('click', () => {
            openModal(post);
        });

        document.getElementById('delete-post-btn').addEventListener('click', () => {
            if(confirm("Are you sure you want to delete this blog?")) {
                const updatedBlogs = allBlogs.filter(b => b.id !== id);
                saveBlogs(updatedBlogs);
                navigateToHome();
            }
        });
    }

    // Comments handling
    setupComments(id);
}

// ==========================================
// Auth Logic
// ==========================================
function setupAuthListeners() {
    navLogin.addEventListener('click', () => openAuthModal('login'));
    navSignup.addEventListener('click', () => openAuthModal('signup'));
    closeAuthModal.addEventListener('click', closeAuthModalFunc);
    
    navLogout.addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('blogtown_current_user');
        updateAuthUI();
        if(state.currentView === 'post') renderView(); // Refresh post view to hide edit/delete buttons
    });

    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('signup');
    });

    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('login');
    });

    // Signup Submit
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;

        const users = JSON.parse(localStorage.getItem('blogtown_users')) || [];
        if (users.find(u => u.email === email)) {
            alert('Email already exists! Please login.');
            return;
        }

        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('blogtown_users', JSON.stringify(users));
        
        loginUser(newUser);
    });

    // Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        const users = JSON.parse(localStorage.getItem('blogtown_users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            loginUser(user);
        } else {
            alert('Invalid email or password.');
        }
    });
}

function loginUser(user) {
    currentUser = user;
    localStorage.setItem('blogtown_current_user', JSON.stringify(user));
    closeAuthModalFunc();
    updateAuthUI();
    
    // Clear forms
    loginForm.reset();
    signupForm.reset();
}

function openAuthModal(mode) {
    if (mode === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        authModalTitle.textContent = "Welcome Back";
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        authModalTitle.textContent = "Create an Account";
    }
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModalFunc() {
    authModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}


// ==========================================
// Blog Creation Modal Logic
// ==========================================
function setupModalListeners() {
    navCreate.addEventListener('click', () => {
        openModal();
    });

    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);

    // Image Upload Preview
    postImageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                setModalImagePreview(e.target.result);
            }
            reader.readAsDataURL(file);
        }
    });

    removeImageBtn.addEventListener('click', () => {
        postImageInput.value = '';
        removeModalImagePreview();
    });

    // Form Submit
    createBlogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        savePost();
    });
}

function openModal(post = null) {
    createBlogForm.reset();
    removeModalImagePreview();
    
    if (post) {
        document.getElementById('modal-title').textContent = "Edit Blog";
        document.getElementById('edit-post-id').value = post.id;
        document.getElementById('post-title').value = post.title;
        document.getElementById('post-category').value = post.category;
        document.getElementById('post-content').value = post.content.replace(/<br>/g, '\n');
        setModalImagePreview(post.image);
    } else {
        document.getElementById('modal-title').textContent = "Create New Blog";
        document.getElementById('edit-post-id').value = "";
    }
    
    blogModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeModal() {
    blogModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function setModalImagePreview(src) {
    imagePreview.src = src;
    imagePreview.classList.remove('hidden');
    removeImageBtn.classList.remove('hidden');
    uploadPlaceholder.classList.add('hidden');
    // Save base64 string to a data attribute for easy access on submit
    imagePreview.dataset.src = src; 
}

function removeModalImagePreview() {
    imagePreview.src = '';
    imagePreview.dataset.src = '';
    imagePreview.classList.add('hidden');
    removeImageBtn.classList.add('hidden');
    uploadPlaceholder.classList.remove('hidden');
}

function savePost() {
    const editId = document.getElementById('edit-post-id').value;
    const title = document.getElementById('post-title').value.trim();
    const category = document.getElementById('post-category').value;
    const contentText = document.getElementById('post-content').value.trim();
    let imageSrc = imagePreview.dataset.src;

    if (!imageSrc) {
        // Default fallback image if none provided
        imageSrc = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80";
    }

    // Format content: convert newlines to paragraphs if there are no HTML tags
    let formattedContent = contentText;
    if (!/<[a-z][\s\S]*>/i.test(formattedContent)) {
        formattedContent = formattedContent.split('\n\n').map(p => `<p>${p}</p>`).join('');
    }

    const allBlogs = getBlogs();
    const authorName = currentUser ? currentUser.name : "You (Author)";
    const authorInitials = authorName.charAt(0).toUpperCase();

    if (editId) {
        // Edit existing
        const index = allBlogs.findIndex(b => b.id == editId);
        if (index !== -1) {
            allBlogs[index].title = title;
            allBlogs[index].category = category;
            allBlogs[index].content = formattedContent;
            allBlogs[index].image = imageSrc;
            
            // Generate a simple preview
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = formattedContent;
            allBlogs[index].preview = tempDiv.textContent.substring(0, 120) + "...";
        }
    } else {
        // Create new
        const newPost = {
            id: Date.now(),
            title: title,
            category: category,
            content: formattedContent,
            image: imageSrc,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            readTime: Math.ceil(contentText.split(' ').length / 200) + " min read", // basic read time estimation
            isUserCreated: true,
            author: {
                name: authorName,
                role: "Author",
                image: `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=f472b6&color=fff`
            }
        };
        
        // Generate a simple preview
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = formattedContent;
        newPost.preview = tempDiv.textContent.substring(0, 120) + "...";

        allBlogs.push(newPost);
    }

    saveBlogs(allBlogs);
    closeModal();
    
    // Refresh view
    if (state.currentView === 'home') {
        renderBlogGrid();
    } else if (state.currentView === 'post') {
        renderSinglePost(editId ? parseInt(editId) : allBlogs[allBlogs.length-1].id);
    }
}

// ==========================================
// Comments Logic with LocalStorage
// ==========================================
function setupComments(postId) {
    const form = document.getElementById('comment-form');
    
    renderCommentsList(postId);

    // Avoid multiple listeners if re-rendered
    const newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);

    const nameInput = newForm.querySelector('#comment-name');
    
    // Pre-fill name if logged in
    if (currentUser) {
        nameInput.value = currentUser.name;
        // Optionally make it readonly if logged in
        // nameInput.readOnly = true; 
    }

    newForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = newForm.querySelector('#comment-name').value.trim();
        const text = newForm.querySelector('#comment-text').value.trim();
        
        if (!name || !text) return;

        const newComment = {
            id: Date.now(),
            postId: postId,
            name: name,
            text: text,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        };

        const comments = getCommentsFromStorage();
        comments.push(newComment);
        localStorage.setItem('blogtown_comments', JSON.stringify(comments));

        if (!currentUser) {
            newForm.querySelector('#comment-name').value = '';
        }
        newForm.querySelector('#comment-text').value = '';
        
        renderCommentsList(postId);
    });
}

function getCommentsFromStorage() {
    const data = localStorage.getItem('blogtown_comments');
    return data ? JSON.parse(data) : [];
}

function renderCommentsList(postId) {
    const list = document.getElementById('comments-list');
    const countSpan = document.getElementById('comment-count');
    
    const allComments = getCommentsFromStorage();
    const postComments = allComments.filter(c => c.postId === postId).sort((a, b) => b.id - a.id); // Newest first

    countSpan.textContent = postComments.length;
    list.innerHTML = '';

    if (postComments.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem 0; background: var(--bg-card); border-radius: var(--radius-md); border: 2px dashed var(--border-color);">No comments yet. Be the first to share your thoughts!</p>';
        return;
    }

    postComments.forEach(comment => {
        const initial = comment.name.charAt(0).toUpperCase();
        const el = document.createElement('div');
        el.className = 'comment';
        el.innerHTML = `
            <div class="comment-avatar">${initial}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-name">${comment.name}</span>
                    <span class="comment-date">${comment.date}</span>
                </div>
                <div class="comment-text">${comment.text}</div>
            </div>
        `;
        list.appendChild(el);
    });
}

// Boot
document.addEventListener('DOMContentLoaded', init);
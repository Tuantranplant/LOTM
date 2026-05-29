document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Close mobile menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // 2. Active Menu Link on Scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 200; // Offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // 3. Navbar background style on scroll
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            navbar.style.padding = '0';
        } else {
            navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.12)';
            navbar.style.padding = '';
        }
    });

    // 4. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });
    
    // Trigger animations for elements already in viewport on load
    setTimeout(() => {
        fadeElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                element.classList.add('appear');
            }
        });
    }, 100);

    // 5. Randomize Tarot & Star Symbols
    const tarotFronts = document.querySelectorAll('.tarot-front, .star-node-symbol');
    if (tarotFronts.length > 0) {
        // Colors mapping to the 20 symbols
        const auraColors = [
            '138, 43, 226', '173, 216, 230', '0, 255, 255', '135, 206, 235',
            '255, 215, 0',  '220, 20, 60',   '255, 0, 0',     '0, 0, 255',
            '192, 192, 192', '210, 105, 30', '30, 144, 255',  '255, 140, 0',
            '50, 205, 50',   '255, 105, 180', '255, 223, 0',  '148, 0, 211',
            '255, 20, 147',  '173, 255, 47',  '255, 255, 255', '25, 25, 112'
        ];

        // 20 symbols total in a 4x5 grid
        const symbols = [];
        let colorIdx = 0;
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 4; c++) {
                symbols.push({ 
                    x: c * 33.333, 
                    y: r * 25,
                    rgb: auraColors[colorIdx]
                });
                colorIdx++;
            }
        }
        
        // Shuffle array (Fisher-Yates)
        for (let i = symbols.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [symbols[i], symbols[j]] = [symbols[j], symbols[i]];
        }
        
        // Apply random symbols to all cards
        tarotFronts.forEach((front, index) => {
            if (index < symbols.length) {
                const sym = symbols[index];
                front.style.backgroundImage = "url('pathways.jpg')";
                front.style.backgroundSize = "400% 500%";
                front.style.backgroundPosition = `${sym.x}% ${sym.y}%`;
                
                // Set the custom CSS variable on the parent container
                const parentNode = front.closest('.tarot-card, .star-node');
                if (parentNode) {
                    parentNode.style.setProperty('--aura-rgb', sym.rgb);
                }
            }
        });
    }
});

// Mysticism Game Logic
const fortunes = [
    {
        title: "Kẻ Khờ mỉm cười",
        desc: "Hôm nay là một ngày tuyệt vời để luyện Listening. Bạn sẽ nghe được mọi thông tin chi tiết dù là nhỏ nhất!"
    },
    {
        title: "Lời nguyền bị phá vỡ",
        desc: "Sự bế tắc trong kỹ năng Reading của bạn đã kết thúc. Những từ vựng mới sẽ tự động in sâu vào tâm trí bạn."
    },
    {
        title: "Sức mạnh của Mặt Trời",
        desc: "Sự tự tin của bạn sẽ tỏa sáng rực rỡ trong bài thi Speaking. Giám khảo sẽ phải kinh ngạc vì bạn!"
    },
    {
        title: "Tầm nhìn của The Seer",
        desc: "Khả năng suy luận và đoán nghĩa từ vựng qua ngữ cảnh của bạn hôm nay vô cùng nhạy bén."
    },
    {
        title: "Bàn tay Kẻ Trộm (Marauder)",
        desc: "Bạn sẽ dễ dàng 'đánh cắp' các cấu trúc ngữ pháp khó nhằn và biến chúng thành vũ khí của riêng mình."
    }
];

let gamePlayed = false;

window.drawFortune = function(selectedCard) {
    if (gamePlayed) return;
    
    // Pick a random fortune
    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    
    // Set text in the card
    const titleEl = selectedCard.querySelector('.fortune-title');
    const descEl = selectedCard.querySelector('.fortune-desc');
    titleEl.textContent = fortune.title;
    descEl.textContent = fortune.desc;
    
    // Flip the selected card
    selectedCard.classList.add('flipped');
    
    // Disable other cards
    const allGameCards = document.querySelectorAll('.game-card');
    allGameCards.forEach(card => {
        if (card !== selectedCard) {
            card.classList.add('disabled');
        }
    });
    
    gamePlayed = true;
    
    // Show result section below
    setTimeout(() => {
        document.getElementById('resultTitle').textContent = fortune.title;
        document.getElementById('resultDesc').textContent = fortune.desc;
        document.getElementById('gameResult').style.display = 'block';
    }, 800); // show after flip animation
};

window.resetGame = function() {
    const allGameCards = document.querySelectorAll('.game-card');
    allGameCards.forEach(card => {
        card.classList.remove('flipped');
        card.classList.remove('disabled');
    });
    
    document.getElementById('gameResult').style.display = 'none';
    gamePlayed = false;
};

// Experience Modal Logic
const expData = {
    'hjs': `
        <span class="date">08/2025 - Nay</span>
        <h3>Giáo Viên Tiếng Anh</h3>
        <h4 class="company">Công Ty Cổ Phần Giáo Dục HJS</h4>
        <ul>
            <li>Trực tiếp giảng dạy 25+ lớp (luyện thi TOEIC, IELTS, giao tiếp).</li>
            <li>Soạn giáo án điện tử, biên soạn tài liệu, chấm chữa bài tập và bài thi thử.</li>
            <li>Tham gia phát triển chương trình đào tạo, đề xuất phương pháp giảng dạy sáng tạo.</li>
        </ul>
        <div class="achievement">
            <strong><i class="fas fa-trophy"></i> Thành tích:</strong>
            <p>97% hoàn thành khóa học, >80% đạt mục tiêu ban đầu. Hỗ trợ 200+ học viên đạt TOEIC trung bình 750.</p>
        </div>
    `,
    'yjh': `
        <span class="date">Thời gian tham khảo</span>
        <h3>Gia Sư Dạy Kèm</h3>
        <h4 class="company">Trung Tâm Anh Ngữ YJH</h4>
        <ul>
            <li>Dạy kèm 1:1 tiếng Anh cho học sinh cấp 3 trong vòng 2 năm.</li>
            <li>Tổng hợp tài liệu, bộ đề thi Đại học phù hợp năng lực học sinh.</li>
            <li>Củng cố kiến thức, hỗ trợ bài tập về nhà và nâng cao.</li>
        </ul>
        <div class="achievement">
            <strong><i class="fas fa-trophy"></i> Thành tích:</strong>
            <p>Cải thiện điểm số từ 7.0 lên 8.5 sau 2 kỳ học.</p>
        </div>
    `,
    'future': `
        <span class="date">Tương lai gần</span>
        <h3>Cơ Hội Mới</h3>
        <h4 class="company">Chờ đợi sự dẫn dắt của Vận Mệnh</h4>
        <ul>
            <li>Sẵn sàng đón nhận thử thách giảng dạy trong môi trường quốc tế.</li>
            <li>Mong muốn cống hiến nhiệt huyết và kỹ năng truyền đạt cho thế hệ học viên tiếp theo.</li>
        </ul>
        <div class="achievement">
            <strong><i class="fas fa-star"></i> Tôn chỉ:</strong>
            <p>"Kẻ học việc không bao giờ ngừng mở rộng biên giới tri thức của mình."</p>
        </div>
    `
};

window.openExpModal = function(id) {
    const modal = document.getElementById('expModal');
    const content = document.getElementById('expModalContent');
    content.innerHTML = expData[id];
    modal.style.display = 'flex';
    // Small delay to allow display:flex to apply before animation class
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
};

document.getElementById('closeExpModal').addEventListener('click', () => {
    const modal = document.getElementById('expModal');
    modal.classList.remove('active');
    // Wait for animation to reverse (or just fade out immediately)
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300); // Quick hide
});

// Close modal when clicking outside parchment
window.addEventListener('click', (e) => {
    const modal = document.getElementById('expModal');
    if (e.target === modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
});

// Dynamic Constellations Logic
const constellationTemplates = [
    { // 1. Aries
        name: "Aries",
        mainNodes: { 'node-hjs': {x: 50, y: 60}, 'node-yjh': {x: 25, y: 40}, 'node-future': {x: 80, y: 50} },
        minorStars: [ {x: 10, y: 30} ],
        lines: [ {x1: 10, y1: 30, x2: 25, y2: 40}, {x1: 25, y1: 40, x2: 50, y2: 60}, {x1: 50, y1: 60, x2: 80, y2: 50} ]
    },
    { // 2. Taurus
        name: "Taurus",
        mainNodes: { 'node-hjs': {x: 50, y: 50}, 'node-yjh': {x: 30, y: 30}, 'node-future': {x: 30, y: 70} },
        minorStars: [ {x: 70, y: 50}, {x: 90, y: 45} ],
        lines: [ {x1: 30, y1: 30, x2: 50, y2: 50}, {x1: 30, y1: 70, x2: 50, y2: 50}, {x1: 50, y1: 50, x2: 70, y2: 50}, {x1: 70, y1: 50, x2: 90, y2: 45} ]
    },
    { // 3. Gemini
        name: "Gemini",
        mainNodes: { 'node-hjs': {x: 70, y: 30}, 'node-yjh': {x: 30, y: 30}, 'node-future': {x: 70, y: 70} },
        minorStars: [ {x: 30, y: 70}, {x: 50, y: 30}, {x: 50, y: 70}, {x: 50, y: 50} ],
        lines: [ {x1: 30, y1: 30, x2: 30, y2: 70}, {x1: 70, y1: 30, x2: 70, y2: 70}, {x1: 30, y1: 30, x2: 50, y2: 30}, {x1: 50, y1: 30, x2: 70, y2: 30}, {x1: 30, y1: 70, x2: 50, y2: 70}, {x1: 50, y1: 70, x2: 70, y2: 70}, {x1: 50, y1: 30, x2: 50, y2: 50}, {x1: 50, y1: 50, x2: 50, y2: 70} ]
    },
    { // 4. Cancer
        name: "Cancer",
        mainNodes: { 'node-hjs': {x: 50, y: 50}, 'node-yjh': {x: 50, y: 20}, 'node-future': {x: 30, y: 80} },
        minorStars: [ {x: 70, y: 80} ],
        lines: [ {x1: 50, y1: 20, x2: 50, y2: 50}, {x1: 50, y1: 50, x2: 30, y2: 80}, {x1: 50, y1: 50, x2: 70, y2: 80} ]
    },
    { // 5. Leo
        name: "Leo",
        mainNodes: { 'node-hjs': {x: 60, y: 60}, 'node-yjh': {x: 30, y: 60}, 'node-future': {x: 80, y: 40} },
        minorStars: [ {x: 45, y: 80}, {x: 70, y: 20}, {x: 50, y: 30} ],
        lines: [ {x1: 30, y1: 60, x2: 60, y2: 60}, {x1: 60, y1: 60, x2: 45, y2: 80}, {x1: 45, y1: 80, x2: 30, y2: 60}, {x1: 60, y1: 60, x2: 80, y2: 40}, {x1: 80, y1: 40, x2: 70, y2: 20}, {x1: 70, y1: 20, x2: 50, y2: 30} ]
    },
    { // 6. Virgo
        name: "Virgo",
        mainNodes: { 'node-hjs': {x: 50, y: 50}, 'node-yjh': {x: 20, y: 50}, 'node-future': {x: 80, y: 50} },
        minorStars: [ {x: 35, y: 30}, {x: 35, y: 70}, {x: 65, y: 30}, {x: 65, y: 70} ],
        lines: [ {x1: 20, y1: 50, x2: 35, y2: 30}, {x1: 35, y1: 30, x2: 50, y2: 50}, {x1: 50, y1: 50, x2: 65, y2: 30}, {x1: 65, y1: 30, x2: 80, y2: 50}, {x1: 50, y1: 50, x2: 35, y2: 70}, {x1: 50, y1: 50, x2: 65, y2: 70} ]
    },
    { // 7. Libra
        name: "Libra",
        mainNodes: { 'node-hjs': {x: 50, y: 40}, 'node-yjh': {x: 20, y: 70}, 'node-future': {x: 80, y: 70} },
        minorStars: [ {x: 35, y: 55}, {x: 65, y: 55}, {x: 50, y: 85} ],
        lines: [ {x1: 50, y1: 40, x2: 35, y2: 55}, {x1: 35, y1: 55, x2: 20, y2: 70}, {x1: 50, y1: 40, x2: 65, y2: 55}, {x1: 65, y1: 55, x2: 80, y2: 70}, {x1: 35, y1: 55, x2: 50, y2: 85}, {x1: 50, y1: 85, x2: 65, y2: 55}, {x1: 35, y1: 55, x2: 65, y2: 55} ]
    },
    { // 8. Scorpius
        name: "Scorpius",
        mainNodes: { 'node-hjs': {x: 50, y: 50}, 'node-yjh': {x: 20, y: 30}, 'node-future': {x: 80, y: 70} },
        minorStars: [ {x: 10, y: 50}, {x: 30, y: 50}, {x: 60, y: 70}, {x: 90, y: 50}, {x: 80, y: 30} ],
        lines: [ {x1: 10, y1: 50, x2: 20, y2: 30}, {x1: 20, y1: 30, x2: 30, y2: 50}, {x1: 20, y1: 30, x2: 50, y2: 50}, {x1: 50, y1: 50, x2: 60, y2: 70}, {x1: 60, y1: 70, x2: 80, y2: 70}, {x1: 80, y1: 70, x2: 90, y2: 50}, {x1: 90, y1: 50, x2: 80, y2: 30} ]
    },
    { // 9. Sagittarius
        name: "Sagittarius",
        mainNodes: { 'node-hjs': {x: 50, y: 40}, 'node-yjh': {x: 30, y: 50}, 'node-future': {x: 70, y: 50} },
        minorStars: [ {x: 40, y: 70}, {x: 60, y: 70}, {x: 20, y: 40}, {x: 80, y: 40} ],
        lines: [ {x1: 30, y1: 50, x2: 50, y2: 40}, {x1: 50, y1: 40, x2: 70, y2: 50}, {x1: 70, y1: 50, x2: 60, y2: 70}, {x1: 60, y1: 70, x2: 40, y2: 70}, {x1: 40, y1: 70, x2: 30, y2: 50}, {x1: 30, y1: 50, x2: 20, y2: 40}, {x1: 70, y1: 50, x2: 80, y2: 40} ]
    },
    { // 10. Capricorn
        name: "Capricorn",
        mainNodes: { 'node-hjs': {x: 50, y: 30}, 'node-yjh': {x: 30, y: 70}, 'node-future': {x: 70, y: 70} },
        minorStars: [ {x: 90, y: 40} ],
        lines: [ {x1: 30, y1: 70, x2: 50, y2: 30}, {x1: 50, y1: 30, x2: 70, y2: 70}, {x1: 70, y1: 70, x2: 30, y2: 70}, {x1: 70, y1: 70, x2: 90, y2: 40} ]
    },
    { // 11. Aquarius
        name: "Aquarius",
        mainNodes: { 'node-hjs': {x: 50, y: 40}, 'node-yjh': {x: 20, y: 40}, 'node-future': {x: 80, y: 40} },
        minorStars: [ {x: 35, y: 60}, {x: 65, y: 60}, {x: 20, y: 70}, {x: 35, y: 90}, {x: 50, y: 70}, {x: 65, y: 90}, {x: 80, y: 70} ],
        lines: [ {x1: 20, y1: 40, x2: 35, y2: 60}, {x1: 35, y1: 60, x2: 50, y2: 40}, {x1: 50, y1: 40, x2: 65, y2: 60}, {x1: 65, y1: 60, x2: 80, y2: 40}, {x1: 20, y1: 70, x2: 35, y2: 90}, {x1: 35, y1: 90, x2: 50, y2: 70}, {x1: 50, y1: 70, x2: 65, y2: 90}, {x1: 65, y1: 90, x2: 80, y2: 70} ]
    },
    { // 12. Pisces
        name: "Pisces",
        mainNodes: { 'node-hjs': {x: 50, y: 70}, 'node-yjh': {x: 20, y: 30}, 'node-future': {x: 80, y: 30} },
        minorStars: [ {x: 10, y: 40}, {x: 30, y: 40}, {x: 70, y: 40}, {x: 90, y: 40} ],
        lines: [ {x1: 10, y1: 40, x2: 20, y2: 30}, {x1: 20, y1: 30, x2: 30, y2: 40}, {x1: 30, y1: 40, x2: 10, y2: 40}, {x1: 70, y1: 40, x2: 80, y2: 30}, {x1: 80, y1: 30, x2: 90, y2: 40}, {x1: 90, y1: 40, x2: 70, y2: 40}, {x1: 20, y1: 30, x2: 50, y2: 70}, {x1: 50, y1: 70, x2: 80, y2: 30} ]
    }
];

function renderRandomConstellation() {
    const wrapper = document.getElementById('starNodesWrapper');
    if (!wrapper) return;

    // Pick random template
    const template = constellationTemplates[Math.floor(Math.random() * constellationTemplates.length)];

    // 1. Position Main Nodes
    for (const [id, pos] of Object.entries(template.mainNodes)) {
        const node = document.getElementById(id);
        if (node) {
            node.style.left = pos.x + '%';
            node.style.top = pos.y + '%';
        }
    }

    // 2. Clear old minor stars
    wrapper.querySelectorAll('.minor-star').forEach(el => el.remove());

    // 3. Inject new minor stars
    template.minorStars.forEach(pos => {
        const star = document.createElement('div');
        star.className = 'minor-star';
        star.style.left = pos.x + '%';
        star.style.top = pos.y + '%';
        wrapper.appendChild(star);
    });

    // 4. Draw SVG Lines
    const baseGroup = document.getElementById('base-lines-group');
    const energyGroup = document.getElementById('energy-lines-group');
    
    // Clear old lines
    while(baseGroup.firstChild) baseGroup.removeChild(baseGroup.firstChild);
    while(energyGroup.firstChild) energyGroup.removeChild(energyGroup.firstChild);

    template.lines.forEach(lineData => {
        const createLine = (isEnergy) => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', lineData.x1 + '%');
            line.setAttribute('y1', lineData.y1 + '%');
            line.setAttribute('x2', lineData.x2 + '%');
            line.setAttribute('y2', lineData.y2 + '%');
            if (isEnergy) {
                line.setAttribute('class', 'energy-line');
            }
            return line;
        };
        
        baseGroup.appendChild(createLine(false));
        energyGroup.appendChild(createLine(true));
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    renderRandomConstellation();
});

// --- Ritual Khai Mạc (Hero Beyonder Ritual) ---
document.addEventListener('DOMContentLoaded', () => {
    const chars = document.querySelectorAll('.name-char');
    const canvas = document.getElementById('ritual-canvas');
    if (!canvas || chars.length === 0) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Random start positions from 4 corners for each char
    const corners = [
        [-300, -300], [300, -300], [-300, 300], [300, 300]
    ];
    chars.forEach((char, i) => {
        const [cx, cy] = corners[i % 4];
        // Slight randomness within corner
        const tx = cx + (Math.random() - 0.5) * 200;
        const ty = cy + (Math.random() - 0.5) * 200;
        char.style.setProperty('--tx', `${tx}px`);
        char.style.setProperty('--ty', `${ty}px`);
    });

    // Draw ritual rune circle that fades in then out
    let runeAlpha = 0;
    let runePhase = 'in'; // 'in' | 'hold' | 'out'
    let holdFrames = 0;
    const runes = ['⚗', '✦', '☽', '⚔', '🜂', '⚜', '✧', '☯'];

    function drawRune() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const r  = Math.min(canvas.width, canvas.height) * 0.38;

        ctx.save();
        ctx.globalAlpha = runeAlpha;

        // Outer circle
        ctx.strokeStyle = 'rgba(180, 120, 30, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Inner circle
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.75, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating rune symbols
        const t = Date.now() / 1000;
        runes.forEach((rune, i) => {
            const angle = (i / runes.length) * Math.PI * 2 + t * 0.4;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            ctx.font = '20px serif';
            ctx.fillStyle = 'rgba(212, 175, 55, 0.9)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(rune, x, y);
        });

        // Lines connecting symbols (pentagram-like)
        ctx.strokeStyle = 'rgba(180, 120, 30, 0.3)';
        ctx.lineWidth = 0.8;
        for (let i = 0; i < runes.length; i++) {
            const a1 = (i / runes.length) * Math.PI * 2 + t * 0.4;
            const a2 = ((i + 3) / runes.length) * Math.PI * 2 + t * 0.4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
            ctx.lineTo(cx + Math.cos(a2) * r, cy + Math.sin(a2) * r);
            ctx.stroke();
        }

        ctx.restore();

        // Phase control
        if (runePhase === 'in') {
            runeAlpha += 0.025;
            if (runeAlpha >= 1) { runeAlpha = 1; runePhase = 'hold'; }
        } else if (runePhase === 'hold') {
            holdFrames++;
            if (holdFrames > 80) runePhase = 'out';
        } else if (runePhase === 'out') {
            runeAlpha -= 0.018;
            if (runeAlpha <= 0) {
                runeAlpha = 0;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                return; // Stop animation
            }
        }

        requestAnimationFrame(drawRune);
    }

    // Start after book closes (~2s)
    setTimeout(() => {
        requestAnimationFrame(drawRune);
    }, 2200);
});

// --- Victorian Navbar Gear Tick Sound ---
(function() {
    function createTickSound() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.06);
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('mouseenter', () => {
                try { createTickSound(); } catch(e) {}
            });
        });
    });
})();

// --- LotM Immersive Features ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Lord of the Mysteries Book Loader
    const loader = document.getElementById('lotm-book-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('open');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 2000); // Wait for the 3D flip animation to finish
        }, 1000); // Short delay to let user see the cover
    }

    // 2. Roselle Diary Decryption
    const roselleTexts = document.querySelectorAll('.roselle-text');
    const chineseChars = '天地玄黃宇宙洪荒日月盈昃辰宿列張寒來暑往秋收冬藏閏餘成歲律呂調陽';
    
    roselleTexts.forEach(el => {
        const originalText = el.getAttribute('data-original');
        if (!originalText) return;
        
        let gibberish = '';
        for(let i=0; i<originalText.length; i++) {
            if(originalText[i] === ' ') gibberish += ' ';
            else gibberish += chineseChars.charAt(Math.floor(Math.random() * chineseChars.length));
        }
        el.innerText = gibberish;
        
        let isDecoding = false;
        let isDecoded = false;
        
        el.addEventListener('mouseenter', () => {
            if(isDecoding || isDecoded) return;
            isDecoding = true;
            el.classList.add('decoding');
            
            let iteration = 0;
            const maxIterations = 20;
            const interval = setInterval(() => {
                let currentText = '';
                for(let i=0; i<originalText.length; i++) {
                    if(originalText[i] === ' ') {
                        currentText += ' ';
                    } else if (i < (iteration / maxIterations) * originalText.length) {
                        currentText += originalText[i];
                    } else {
                        currentText += chineseChars.charAt(Math.floor(Math.random() * chineseChars.length));
                    }
                }
                el.innerText = currentText;
                
                if(iteration >= maxIterations) {
                    clearInterval(interval);
                    el.innerText = originalText;
                    isDecoding = false;
                    isDecoded = true;
                    el.classList.remove('decoding');
                }
                iteration++;
            }, 50);
        });
    });

    // 3. The Ravings Audio (Web Audio API)
    const gramophoneBtn = document.getElementById('gramophone-btn');
    let audioCtx = null;
    let isPlaying = false;
    let oscillators = [];
    let gainNode = null;

    if (gramophoneBtn) {
        gramophoneBtn.addEventListener('click', () => {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }

            if (isPlaying) {
                gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
                setTimeout(() => {
                    oscillators.forEach(osc => osc.stop());
                    oscillators = [];
                    audioCtx.suspend();
                }, 1000);
                gramophoneBtn.classList.remove('playing');
                isPlaying = false;
            } else {
                audioCtx.resume();
                gramophoneBtn.classList.add('playing');
                isPlaying = true;

                gainNode = audioCtx.createGain();
                gainNode.connect(audioCtx.destination);
                gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
                gainNode.gain.setTargetAtTime(0.3, audioCtx.currentTime, 1);

                // Low bass drone (Heartbeat base)
                const osc1 = audioCtx.createOscillator();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(45, audioCtx.currentTime); 
                
                const lfo = audioCtx.createOscillator();
                lfo.type = 'sine';
                lfo.frequency.setValueAtTime(1, audioCtx.currentTime); 
                
                const lfoGain = audioCtx.createGain();
                lfoGain.gain.setValueAtTime(0.8, audioCtx.currentTime);
                lfo.connect(lfoGain.gain);
                
                osc1.connect(lfoGain);
                lfoGain.connect(gainNode);

                // Creepy high pitch whisper
                const osc2 = audioCtx.createOscillator();
                osc2.type = 'sawtooth';
                osc2.frequency.setValueAtTime(200, audioCtx.currentTime);
                
                const filter = audioCtx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(600, audioCtx.currentTime);
                
                const osc2Gain = audioCtx.createGain();
                osc2Gain.gain.setValueAtTime(0.02, audioCtx.currentTime); 
                
                osc2.connect(filter);
                filter.connect(osc2Gain);
                osc2Gain.connect(gainNode);

                osc1.start();
                lfo.start();
                osc2.start();
                
                setInterval(() => {
                    if(isPlaying) {
                        osc2.frequency.linearRampToValueAtTime(150 + Math.random()*150, audioCtx.currentTime + 1);
                        filter.frequency.linearRampToValueAtTime(400 + Math.random()*400, audioCtx.currentTime + 1);
                    }
                }, 2000);

                oscillators.push(osc1, lfo, osc2);
            }
        });
    }

    // 4. Honorific Name Glitch
    const heroTitleContainer = document.getElementById('hero-title-container');
    if (heroTitleContainer) {
        const originalHTML = heroTitleContainer.innerHTML;
        const honorificHTML = `
            <p class="greeting glitch-anim" style="font-size: 1.5rem; margin-bottom: 10px;">Kẻ khờ không thuộc về thời đại này.</p>
            <h1 class="name glitch-anim" style="font-size: 2.2rem; margin-bottom: 10px; color: var(--primary-color);">Chúa tể hắc ám phía trên sương mù xám.</h1>
            <h2 class="title glitch-anim" style="font-size: 1.8rem; color: #ff0033;">Vị vua Vàng Đen nắm giữ điềm lành.</h2>
        `;
        
        setInterval(() => {
            heroTitleContainer.innerHTML = honorificHTML;
            setTimeout(() => {
                heroTitleContainer.innerHTML = originalHTML;
            }, 2000); // Glitch stays for 2 seconds
        }, 12000); // Happens every 12 seconds
    }

    // 5. Pathway Switcher
    const pathwayBtn = document.getElementById('pathway-switch-btn');
    const themes = ['', 'theme-error', 'theme-fool'];
    let currentThemeIndex = 0;

    if (pathwayBtn) {
        pathwayBtn.addEventListener('click', () => {
            currentThemeIndex = (currentThemeIndex + 1) % themes.length;
            document.body.className = themes[currentThemeIndex];
        });
    }

    // 6. Interactive Gray Fog Canvas (Smooth Wipe & Heal)
    const canvas = document.getElementById('fog-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;
        
        let mouseX = -1000;
        let mouseY = -1000;

        // Fill initial fog
        ctx.fillStyle = 'rgba(10, 11, 16, 0.98)';
        ctx.fillRect(0, 0, w, h);

        window.addEventListener('resize', () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = 'rgba(10, 11, 16, 0.98)';
            ctx.fillRect(0, 0, w, h);
        });

        // Smooth Animation Loop
        function animateFog() {
            // Heal the fog smoothly
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = 'rgba(10, 11, 16, 0.025)'; // Faint layer heals the fog smoothly
            ctx.fillRect(0, 0, w, h);

            // Wipe fog at mouse position
            if (mouseX > -1000) {
                ctx.globalCompositeOperation = 'destination-out';
                // Extra soft, large gradient for better reading experience
                const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 400);
                gradient.addColorStop(0, 'rgba(0, 0, 0, 0.8)');
                gradient.addColorStop(0.4, 'rgba(0, 0, 0, 0.4)');
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(mouseX, mouseY, 400, 0, Math.PI * 2);
                ctx.fill();
            }

            requestAnimationFrame(animateFog);
        }
        requestAnimationFrame(animateFog);

        // Track mouse
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        // Let fog heal when mouse leaves window
        document.addEventListener('mouseleave', () => {
            mouseX = -1000;
        });

        // Fill fog faster on scroll (lấp sương khi lướt)
        document.addEventListener('scroll', () => {
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = 'rgba(10, 11, 16, 0.15)'; 
            ctx.fillRect(0, 0, w, h);
        });
    }
});

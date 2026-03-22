// Data Structure for Modules
const courseData = [
    {
        id: 1,
        title: "Módulo 1: Criação de Moldes e Cones",
        description: "Aprenda a fazer cones de papel e criar diferentes formatos",
        lessons: [
            { id: 11, title: "Como fazer cone de papel - DIY para iniciantes", duration: "05:00", youtubeId: "D6jWIOzLou0" },
            { id: 12, title: "Como fazer cone de papel muito fácil e rápido", duration: "04:30", youtubeId: "PHg-a_X_m4Y" },
            { id: 13, title: "Cone de papel para enfeitar mesa", duration: "06:15", youtubeId: "dRaBni06Lc4" },
            { id: 14, title: "Criar o formato de cone usando papel (Shorts)", duration: "01:00", youtubeId: "89bAoxQDGSM" },
            { id: 15, title: "How to make paper cones (Ice Cream Cone)", duration: "03:45", youtubeId: "1w6UlBa4CDw" }
        ]
    },
    {
        id: 2,
        title: "Módulo 2: Cones Personalizados",
        description: "Para festas e eventos: cones de guloseimas",
        lessons: [
            { id: 21, title: "Easy-Easy Treat Cone!!", duration: "10:20", youtubeId: "PJbjfzNHFXc" },
            { id: 22, title: "Como fazer cone de guloseimas", duration: "08:10", youtubeId: "MRkj9qJhzgI" },
            { id: 23, title: "Criando cone personalizado de guloseimas com tema", duration: "12:05", youtubeId: "tYpdb9YpuQc" },
            { id: 24, title: "How to make personalized treat cones", duration: "15:30", youtubeId: "ng0X6FK7oSs" },
            { id: 25, title: "Cone de guloseimas personalizado no celular", duration: "09:40", youtubeId: "cSUz57x2edg" }
        ]
    },
    {
        id: 3,
        title: "Módulo 3: Venda de Cones",
        description: "Transforme sua habilidade em lucro",
        lessons: [
            { id: 31, title: "Como ganhar dinheiro vendendo cones trufados", duration: "20:00", youtubeId: "IDSDQCXSCds" },
            { id: 32, title: "Cone trufado - Faça e venda (Recheado)", duration: "18:45", youtubeId: "iwjgnLDZWys" },
            { id: 33, title: "Cones trufados para revender", duration: "25:10", youtubeId: "Cmkw4rZQby8" },
            { id: 34, title: "Make money selling truffle cones at easter", duration: "14:20", youtubeId: "V8jdjuSD3gk" }
        ]
    }
];

// State
let state = {
    userName: localStorage.getItem('ellaAura_userName') || '',
    completedLessons: JSON.parse(localStorage.getItem('ellaAura_completedLessons')) || [],
    currentVideo: null // { moduleId, lessonId }
};

const totalLessons = courseData.reduce((acc, mod) => acc + mod.lessons.length, 0);

// DOM Elements
const nameModal = document.getElementById('nameModal');
const nameForm = document.getElementById('nameForm');
const userNameInput = document.getElementById('userNameInput');
const userNameDisplays = [document.getElementById('userNameDisplay'), document.getElementById('welcomeName'), document.getElementById('certNamePreview')];
const navItems = document.querySelectorAll('.nav-item');
const tabContents = document.querySelectorAll('.tab-content');

// Init
document.addEventListener('DOMContentLoaded', () => {
    checkUserName();
    renderModules();
    renderQuickAccess();
    updateGlobalProgress();
    setupNavigation();
});

// User Name Capture
function checkUserName() {
    if (!state.userName) {
        nameModal.classList.add('active');
    } else {
        updateNameDisplays();
    }
}

nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = userNameInput.value.trim();
    if (name) {
        state.userName = name;
        localStorage.setItem('ellaAura_userName', name);
        updateNameDisplays();
        nameModal.classList.remove('active');
        showToast(`Ah, que nome lindo! Muito bem-vinda, ${name.split(' ')[0]}! ✨`);
    }
});

function updateNameDisplays() {
    if (!state.userName) return;
    const firstName = state.userName.split(' ')[0];
    document.getElementById('welcomeName').textContent = firstName;
    document.getElementById('userNameDisplay').textContent = firstName;
    document.getElementById('certNamePreview').textContent = state.userName;
}

// Navigation
function setupNavigation() {
    navItems.forEach(btn => {
        btn.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
            
            if (tabId === 'certificate') {
                checkCertificateStatus();
            }
        });
    });
}

// Render Content
function renderQuickAccess() {
    const grid = document.getElementById('quickModulesGrid');
    grid.innerHTML = '';
    
    courseData.forEach((mod, index) => {
        const modCompletedLessons = mod.lessons.filter(l => state.completedLessons.includes(l.id)).length;
        const modProgressText = `${modCompletedLessons}/${mod.lessons.length}`;
        
        const card = document.createElement('div');
        card.className = 'quick-card';
        card.innerHTML = `
            <div class="quick-icon"><i class="ph ph-bookmark-simple"></i></div>
            <h4>${mod.title.split(':')[0]}</h4>
            <p style="font-size: 0.85rem; color: var(--clr-text-muted);">${modProgressText} aulas concluídas</p>
        `;
        card.addEventListener('click', () => {
             document.querySelector('[data-tab="modules"]').click();
             setTimeout(() => {
                 const modEl = document.getElementById(`module-${mod.id}`);
                 if (modEl && !modEl.classList.contains('open')) {
                     modEl.querySelector('.module-header').click();
                 }
                 modEl.scrollIntoView({ behavior: 'smooth' });
             }, 300);
        });
        grid.appendChild(card);
    });
}

function renderModules() {
    const container = document.getElementById('modulesList');
    container.innerHTML = '';
    
    courseData.forEach((mod, index) => {
        const modCompleted = mod.lessons.filter(l => state.completedLessons.includes(l.id)).length;
        const total = mod.lessons.length;
        const isOpen = index === 0 ? 'open' : '';
        
        const moduleHTML = `
            <div class="module-item ${isOpen}" id="module-${mod.id}">
                <div class="module-header" onclick="this.parentElement.classList.toggle('open')">
                    <div class="module-title">
                        <h3>${mod.title}</h3>
                        <span>${mod.description}</span>
                    </div>
                    <div class="module-progress">
                        <span class="module-progress-text">${modCompleted}/${total}</span>
                        <i class="ph ph-caret-down toggle-icon"></i>
                    </div>
                </div>
                <div class="module-content">
                    <ul class="lesson-list">
                        ${mod.lessons.map(lesson => {
                            const isCompleted = state.completedLessons.includes(lesson.id);
                            return `
                                <li class="lesson-item ${isCompleted ? 'completed' : ''}" onclick="openVideo(${mod.id}, ${lesson.id})">
                                    <div class="lesson-info">
                                        <i class="ph ${isCompleted ? 'ph-check-circle' : 'ph-play-circle'} lesson-icon"></i>
                                        <div>
                                            <div class="lesson-title">${lesson.title}</div>
                                            <div class="lesson-duration">${lesson.duration}</div>
                                        </div>
                                    </div>
                                </li>
                            `;
                        }).join('')}
                    </ul>
                </div>
            </div>
        `;
        container.innerHTML += moduleHTML;
    });
}

// Progress Management
function updateGlobalProgress() {
    const completed = state.completedLessons.length;
    const percentage = Math.round((completed / totalLessons) * 100) || 0;
    
    document.getElementById('globalProgressBar').style.width = `${percentage}%`;
    document.getElementById('globalProgressText').textContent = `${percentage}%`;
    document.getElementById('certProgressBar').style.width = `${percentage}%`;
    
    const msgEl = document.getElementById('progressMessage');
    if (percentage === 0) msgEl.textContent = "Vamos começar? Assista sua primeira aula.";
    else if (percentage < 30) msgEl.textContent = "Ótimo começo! Continue no seu ritmo.";
    else if (percentage < 70) msgEl.textContent = "Metade do caminho! Você está indo incrivelmente bem.";
    else if (percentage < 100) msgEl.textContent = "Falta tão pouco para o seu certificado!";
    else msgEl.textContent = "Incrível! Você completou tudo! 💖";
    
    updateContinueCard();
    checkCertificateStatus();
}

function updateContinueCard() {
    const card = document.getElementById('continueCard');
    
    // Find first uncompleted lesson
    let nextLesson = null;
    let nextModule = null;
    
    for (let mod of courseData) {
        for (let lesson of mod.lessons) {
            if (!state.completedLessons.includes(lesson.id)) {
                nextLesson = lesson;
                nextModule = mod;
                break;
            }
        }
        if (nextLesson) break;
    }
    
    if (nextLesson && nextModule) {
        card.style.display = 'block';
        card.querySelector('.module-tag').textContent = nextModule.title.split(':')[0];
        card.querySelector('h4').textContent = nextLesson.title;
        card.querySelector('button').onclick = () => openVideo(nextModule.id, nextLesson.id);
    } else {
        card.style.display = 'none'; // All done
    }
}

// Video Player Modal
const videoModal = document.getElementById('videoModal');
const btnMarkDone = document.getElementById('btnMarkDone');

function openVideo(moduleId, lessonId) {
    const youtubePlayer = document.getElementById('youtubePlayer');
    const mockPlayer = document.querySelector('.mock-player');

    if (moduleId === 'bonus') {
        state.currentVideo = { isBonus: true };
        document.getElementById('videoTitle').textContent = "Masterclass Secreta (Bônus)";
        btnMarkDone.style.display = 'none';
        
        if (youtubePlayer) youtubePlayer.style.display = 'none';
        mockPlayer.style.display = 'flex';
        
    } else {
        btnMarkDone.style.display = 'flex';
        state.currentVideo = { moduleId, lessonId };
        const mod = courseData.find(m => m.id === moduleId);
        const lesson = mod.lessons.find(l => l.id === lessonId);
        
        document.getElementById('videoTitle').textContent = `${mod.title.split(':')[0]} - ${lesson.title}`;
        
        if (youtubePlayer) {
            youtubePlayer.style.display = 'block';
            youtubePlayer.src = `https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1`;
        }
        mockPlayer.style.display = 'none';

        // Update button state
        const isCompleted = state.completedLessons.includes(lessonId);
        if (isCompleted) {
            btnMarkDone.classList.replace('btn-primary', 'btn-secondary');
            document.getElementById('markDoneText').textContent = "Desmarcar";
        } else {
            btnMarkDone.classList.replace('btn-secondary', 'btn-primary');
            document.getElementById('markDoneText').textContent = "Marcar como concluído";
        }
    }
    
    videoModal.classList.add('active');
}

document.querySelector('.close-modal').addEventListener('click', () => {
    videoModal.classList.remove('active');
    const youtubePlayer = document.getElementById('youtubePlayer');
    if (youtubePlayer) youtubePlayer.src = "";
});

btnMarkDone.addEventListener('click', () => {
    if (!state.currentVideo || state.currentVideo.isBonus) return;
    
    const { lessonId } = state.currentVideo;
    const index = state.completedLessons.indexOf(lessonId);
    
    if (index > -1) {
        state.completedLessons.splice(index, 1);
        btnMarkDone.classList.replace('btn-secondary', 'btn-primary');
        document.getElementById('markDoneText').textContent = "Marcar como concluído";
    } else {
        state.completedLessons.push(lessonId);
        btnMarkDone.classList.replace('btn-primary', 'btn-secondary');
        document.getElementById('markDoneText').textContent = "Desmarcar";
        
        // Motivational feedback
        const feedbacks = [
            "Um passo a mais! Parabéns! 🌸", 
            "Você é incrível! Continue assim! ✨", 
            "Aula concluída com sucesso! 💖",
            "Menos uma aula rumo ao sucesso! 🦋"
        ];
        showToast(feedbacks[Math.floor(Math.random() * feedbacks.length)]);
    }
    
    localStorage.setItem('ellaAura_completedLessons', JSON.stringify(state.completedLessons));
    renderModules();
    updateGlobalProgress();
});

// Mock Play Video
document.getElementById('playMockVideo').addEventListener('click', function() {
    this.classList.replace('ph-play-circle', 'ph-pause-circle');
    document.querySelector('.mock-video-text').textContent = "Vídeo Exibindo...";
    setTimeout(() => {
        this.classList.replace('ph-pause-circle', 'ph-play-circle');
        document.querySelector('.mock-video-text').textContent = "Videoaula Pausada";
    }, 3000);
});

// Toast System
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Certificate
function checkCertificateStatus() {
    const completed = state.completedLessons.length;
    const isUnlocked = completed === totalLessons && totalLessons > 0;
    
    const statusEl = document.getElementById('certStatus');
    const unlockedEl = document.getElementById('certUnlocked');
    
    if (isUnlocked) {
        statusEl.style.display = 'none';
        unlockedEl.style.display = 'block';
        
        const today = new Date();
        document.getElementById('certDate').textContent = today.toLocaleDateString('pt-BR');
    } else {
        statusEl.style.display = 'block';
        unlockedEl.style.display = 'none';
    }
}

document.getElementById('downloadCertBtn').addEventListener('click', () => {
    const element = document.getElementById('certificatePreview');
    const opt = {
        margin:       0,
        filename:     `Certificado_${state.userName.replace(/\s+/g, '_')}_EllaAura.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'landscape' }
    };

    // New Promise-based usage:
    html2pdf().set(opt).from(element).save().then(() => {
        showToast("Seu certificado foi gerado com sucesso! 🎉");
    });
});

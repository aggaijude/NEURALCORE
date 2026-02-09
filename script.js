const canvas = document.getElementById('neural-bg');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const particleCount = 100;
const connectionDistance = 150;

// Resize handling
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Particle Class
class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#00f3ff';
        ctx.fill();
    }
}

// Initialize particles
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animation Loop
function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, index) => {
        p.update();
        p.draw();

        // Connect particles
        for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

            if (dist < connectionDistance) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 243, 255, ${1 - dist / connectionDistance})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animate);
}
animate();

// Intro Sequence
const continueBtn = document.getElementById('continue-btn');
const introScreen = document.getElementById('intro-screen');
const mainInterface = document.getElementById('main-interface');

continueBtn.addEventListener('click', () => {
    // Zoom out effect for intro
    introScreen.style.opacity = '0';
    introScreen.style.transform = 'scale(1.5)';
    introScreen.style.pointerEvents = 'none';

    // Show main interface
    setTimeout(() => {
        mainInterface.classList.remove('hidden');
        // Small delay to allow display:block to apply before opacity transition
        requestAnimationFrame(() => {
            mainInterface.classList.add('active');
            document.body.style.overflowY = 'auto'; // Enable scrolling

            // Initialize Scroll Observer after main interface is visible
            initScrollObserver();
        });
    }, 800);
});


function initScrollObserver() {
    const observerOptions = {
        threshold: 0, // Trigger as soon as 1 pixel is visible
        rootMargin: "0px 0px -20px 0px" // Slightly less aggressive margin
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const updateElements = document.querySelectorAll('.section-header, .glass-card, .software-item, .training-container, .final-visual');

    updateElements.forEach((el, index) => {
        el.classList.add('reveal');
        observer.observe(el);

        // Failsafe: If it's the first few elements, force reveal them after a short delay
        // This ensures the top of the page is never blank even if observer lags
        if (index < 4) {
            setTimeout(() => {
                el.classList.add('active');
            }, 500 + (index * 100));
        }
    });
}


// ----------------------------------------------------
// PHASE 2: Interactive Modules Data & Logic
// ----------------------------------------------------

const moduleData = {
    ml: {
        title: "MACHINE LEARNING",
        subtitle: "The Science of Algorithms that Improve",
        desc: "Machine Learning (ML) is the subset of AI where computers learn from data without being explicitly programmed for specific rules. It finds patterns in historical data to make predictions.",
        analogy: "Think of it like teaching a child to identify fruits by showing them flashcards (training), rather than writing a rulebook describing every fruit (traditional coding).",
        flow: [
            { title: "Input Data", desc: "Labeled examples (e.g. house prices)" },
            { title: "Feature Extraction", desc: "Identifying key factors (size, location)" },
            { title: "Model Training", desc: "Algorithm finds the math relationship" },
            { title: "Prediction", desc: "Estimating new values" }
        ],
        components: [
            { title: "Supervised Learning", desc: "Training with labeled answer keys." },
            { title: "Unsupervised Learning", desc: "Finding hidden patterns in raw data." },
            { title: "Reinforcement Learning", desc: "Learning through trial and error (rewards)." }
        ],
        pipeline: ["Raw Data", "Preprocessing", "Training Loop", "Validation", "Deployment"],
        apps: [
            { name: "Netflix Recommendation", icon: "🎬", desc: "Suggests movies based on viewing history." },
            { name: "Spam Filters", icon: "📧", desc: "Detects junk emails using pattern matching." },
            { name: "Credit Score Analysis", icon: "💳", desc: "Predicts loan default risks." },
            { name: "Medical Diagnosis", icon: "🩺", desc: "Identifies diseases from patient data." }
        ],
        tools: ["Scikit-Learn", "TensorFlow", "PyTorch", "Hugging Face"],
        learnMore: [
            { label: "Introduction to Machine Learning (Coursera)", url: "https://www.coursera.org/learn/machine-learning" },
            { label: "Scikit-Learn Documentation", url: "https://scikit-learn.org/stable/" },
            { label: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }
        ],
        related: ["dl", "cv", "gen"],
        summary: "Machine Learning is the foundation of modern AI. By leveraging statistical techniques, it enables systems to automatically improve their performance with experience."
    },
    dl: {
        title: "DEEP LEARNING",
        subtitle: "Mimicking the Human Brain",
        desc: "Deep Learning is a specialized type of ML based on Artificial Neural Networks with multiple layers (hence 'Deep'). It excels at processing complex, unstructured data like images and audio.",
        analogy: "If ML is a single specialized calculator, Deep Learning is a stack of millions of calculators passing information to each other, like a digital brain.",
        flow: [
            { title: "Input Layer", desc: "Receives raw pixels or audio" },
            { title: "Hidden Layers", desc: "Extracts abstract features hierarchically" },
            { title: "Activation", desc: "Decides if a neuron should fire" },
            { title: "Output Layer", desc: "Final classification" }
        ],
        components: [
            { title: "Neurons (Nodes)", desc: "Basic computation units." },
            { title: "Weights & Biases", desc: "Parameters adjusted during learning." },
            { title: "Backpropagation", desc: "The algorithm used to correct errors." }
        ],
        pipeline: ["Big Data", "Architecture Design", "Forward Pass", "Backprop Error", "Weight Update"],
        apps: [
            { name: "Face Recognition", icon: "👤", desc: "Identifies people in photos." },
            { name: "Self-Driving Cars", icon: "🚗", desc: "Processes road data in real-time." },
            { name: "Voice Assistants", icon: "🎙️", desc: "Understands spoken commands." },
            { name: "DeepFakes", icon: "🎭", desc: "Generates realistic synthetic media." }
        ],
        tools: ["Keras", "TensorFlow", "PyTorch", "Caffe"],
        learnMore: [
            { label: "Deep Learning Specialization", url: "https://www.deeplearning.ai/" },
            { label: "MIT Deep Learning", url: "https://deeplearning.mit.edu/" },
            { label: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" }
        ],
        related: ["ml", "cv", "llm"],
        summary: "Deep Learning powers the most advanced AI breakthroughs today, allowing machines to perceive the world in ways similar to humans."
    },
    llm: {
        title: "LARGE LANGUAGE MODELS",
        subtitle: "Mastering Human Language",
        desc: "LLMs are deep learning models trained on massive text datasets to understand, generate, and manipulate human language. They predict the next word in a sequence with high accuracy.",
        analogy: "Imagine reading every book in a library and then being able to complete any sentence started by someone else based on probability and context.",
        flow: [
            { title: "Text Input", desc: "Prompt from user" },
            { title: "Tokenization", desc: "Breaking text into numbers" },
            { title: "Transformer", desc: "Attention mechanism processes context" },
            { title: "Text Generation", desc: "Predicting next tokens" }
        ],
        components: [
            { title: "Embeddings", desc: " turning words into vector coordinates." },
            { title: "Transformers", desc: "The architecture allowing parallel processing." },
            { title: "Attention", desc: "Focusing on relevant words in long text." }
        ],
        pipeline: ["Web Crawling", "Tokenization", "Pre-training", "Fine-Tuning", "RLHF"],
        apps: [
            { name: "ChatGPT", icon: "💬", desc: "Conversational AI agent." },
            { name: "Code Copilots", icon: "💻", desc: "Auto-completes programming code." },
            { name: "Translation", icon: "🌐", desc: "Instant language translation." },
            { name: "Content Writing", icon: "📝", desc: "Generates articles and stories." }
        ],
        tools: ["OpenAI API", "Hugging Face Transformers", "LlamaIndex", "LangChain"],
        learnMore: [
            { label: "Attention Is All You Need (Paper)", url: "https://arxiv.org/abs/1706.03762" },
            { label: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course" },
            { label: "LangChain Documentation", url: "https://python.langchain.com/docs/get_started/introduction" }
        ],
        related: ["dl", "gen", "speech"],
        summary: "LLMs have revolutionized NLP, enabling machines to converse, reason, and write code with near-human proficiency."
    },
    cv: {
        title: "COMPUTER VISION",
        subtitle: "Giving Machines Sight",
        desc: "Computer Vision enables AI to 'see' and interpret visual information from the world, translating pixels into meaningful objects and actions.",
        analogy: "Like a detective looking at a blurry photo and gradually identifying a car, then its make, then the license plate.",
        flow: [
            { title: "Image Capture", desc: "Camera sensor input" },
            { title: "Pixel Processing", desc: "Filtering noise, adjusting contrast" },
            { title: "Feature Detection", desc: "Finding edges, shapes, colors" },
            { title: "Object Recognition", desc: "Classifying the object" }
        ],
        components: [
            { title: "CNNs", desc: "Convolutional Neural Networks (specialized for images)." },
            { title: "Pooling", desc: "Reducing image size while keeping info." },
            { title: "Kernels", desc: "Filters that scan the image for features." }
        ],
        pipeline: ["Image Dataset", "Annotation", "Convolution", "Classification", "Bounding Box"],
        apps: [
            { name: "Facial ID", icon: "🔓", desc: "Unlocks devices with face scan." },
            { name: "Autonomous Driving", icon: "🚘", desc: "Navigates traffic safely." },
            { name: "Medical Imaging", icon: "🩻", desc: "Detects tumors in X-rays." },
            { name: "Quality Control", icon: "🏭", desc: "Spots defects in manufacturing." }
        ],
        tools: ["OpenCV", "YOLO", "Roboflow", "TensorFlow Object Detection"],
        learnMore: [
            { label: "OpenCV Documentation", url: "https://docs.opencv.org/" },
            { label: "YOLO Object Detection", url: "https://pjreddie.com/darknet/yolo/" },
            { label: "CS231n: CNNs for Visual Recognition", url: "http://cs231n.stanford.edu/" }
        ],
        related: ["ml", "dl", "gen"],
        summary: "Computer Vision is essential for robotics and automation, allowing systems to interact safely with their physical environment."
    },
    speech: {
        title: "SPEECH MODELS",
        subtitle: "Voice Interaction & Synthesis",
        desc: "Speech AI covers Automatic Speech Recognition (ASR) to convert audio to text, and Text-to-Speech (TTS) to generate human-like voice.",
        analogy: "Transcribing a dictation in real-time (ASR) or reading a script with emotion (TTS).",
        flow: [
            { title: "Audio Wave", desc: "Sound vibration input" },
            { title: "Spectrogram", desc: "Visual representation of frequencies" },
            { title: "Phoneme Decode", desc: "Matching sounds to language sounds" },
            { title: "Word Assembly", desc: "Constructing sentences" }
        ],
        components: [
            { title: "Mel-Spectrograms", desc: "How computers 'hear' audio frequencies." },
            { title: "RNNs / LSTMs", desc: "Handling sequential audio data." },
            { title: "Vocoders", desc: "Synthesizing raw audio waveforms." }
        ],
        pipeline: ["Audio Recording", "Noise Reduction", "Feature Extraction", "Model Inference", "Text/Audio Output"],
        apps: [
            { name: "Siri/Alexa", icon: "🗣️", desc: "Virtual assistants." },
            { name: "Live Captioning", icon: "📺", desc: "Real-time subtitles." },
            { name: "Voice Cloning", icon: "🦜", desc: "Replicating specific voices." },
            { name: "Call Center AI", icon: "📞", desc: "Automated customer support." }
        ],
        tools: ["Whisper", "Murf.ai", "Coqui TTS", "ElevenLabs"],
        learnMore: [
            { label: "OpenAI Whisper", url: "https://openai.com/research/whisper" },
            { label: "Speech Processing Course", url: "https://www.coursera.org/learn/dsp" },
            { label: "Hugging Face Audio Course", url: "https://huggingface.co/learn/audio-course" }
        ],
        related: ["llm", "dl", "gen"],
        summary: "Speech models bridge the gap between spoken human communication and digital text processing."
    },
    gen: {
        title: "GENERATIVE AI",
        subtitle: "Creativity Automated",
        desc: "Generative AI doesn't just analyze data; it creates NEW data. It can generate realistic images, music, code, and videos based on learned patterns.",
        analogy: "An artist who has studied millions of paintings and can now paint a new portrait in the style of Van Gogh.",
        flow: [
            { title: "Prompt", desc: "User description" },
            { title: "Latent Space", desc: "Mathematical representation of concepts" },
            { title: "Denoising", desc: "Refining random noise into an image" },
            { title: "Output", desc: "Final generated artifact" }
        ],
        components: [
            { title: "Diffusion Models", desc: "Removing noise to create images." },
            { title: "GANs", desc: "Two networks fighting to improve realism." },
            { title: "VAEs", desc: "Encoding and decoding complex data distributions." }
        ],
        pipeline: ["Training on Billions of Pairs", "Noise Addition", "Denoising Training", "Prompt Conditioning", "Generation"],
        apps: [
            { name: "Midjourney", icon: "🎨", desc: "High-quality image generation." },
            { name: "DALL-E 3", icon: "🖼️", desc: "Text-to-image by OpenAI." },
            { name: "Music Generation", icon: "🎵", desc: "Composing original tracks." },
            { name: "Video Synthesis", icon: "🎥", desc: "Creating videos from text." }
        ],
        tools: ["Stable Diffusion", "RunwayML", "Suno AI", "Adobe Firefly"],
        learnMore: [
            { label: "Stable Diffusion Public Release", url: "https://stability.ai/blog/stable-diffusion-public-release" },
            { label: "Generative AI on Coursera", url: "https://www.coursera.org/learn/generative-ai-with-llms" },
            { label: "Midjourney Docs", url: "https://docs.midjourney.com/" }
        ],
        related: ["llm", "cv", "dl"],
        summary: "Generative AI creates novel content, empowering creators and automating design, expanding the boundaries of machine imagination."
    }
};

// Overlay Elements

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Overlay Elements
    const overlay = document.getElementById('module-overlay');
    const closeBtn = document.getElementById('close-module');
    const modelCards = document.querySelectorAll('.model-card');

    const mTitle = document.getElementById('m-title');
    const mSubtitle = document.getElementById('m-subtitle');
    const mDesc = document.getElementById('m-desc');
    const mAnalogy = document.getElementById('m-analogy');
    const mFlow = document.getElementById('m-flow');
    const mComponents = document.getElementById('m-components');
    const mPipeline = document.getElementById('m-pipeline');
    const mApps = document.getElementById('m-apps');
    const mTools = document.getElementById('m-tools');
    const mSummary = document.getElementById('m-summary');

    // Link Cards to Data IDs
    // (Assuming the order in HTML matches the keys: ML, DL, LLM, CV, Speech, Gen)
    const keys = ['ml', 'dl', 'llm', 'cv', 'speech', 'gen'];

    if (modelCards.length > 0) {
        modelCards.forEach((card, index) => {
            card.addEventListener('click', () => {
                console.log("Card clicked:", keys[index]); // Debug log
                openModule(keys[index]);
            });
        });
    } else {
        console.error("No model cards found!");
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.classList.add('hidden');
                document.body.style.overflowY = 'auto'; // Re-enable main scroll
            }, 500);
        });
    }
});

function openModule(key) {
    // (Function definition remains global or hoisted, logic inside)
    const overlay = document.getElementById('module-overlay'); // Re-select to be safe
    // ... rest of logic uses global or re-selected elements
    // Ideally I should refactor openModule to not rely on global vars if I moved them inside DOMContentLoaded
    // But since I am appending, I need to be careful.
    // Let's just redefine the needed variables inside openModule or make them global but assigned in DOMContentLoaded.
    // Actually, for minimal disruption, I will keep openModule using the global logic but re-select elements or pass them.

    // Simpler fix: Define variables at top level (let) and assign in DOMContentLoaded. 
    // OR just use document.getElementById inside openModule for the overlay parts.

    const data = moduleData[key];
    if (!data) return;

    // Elements inside overlay
    const mTitle = document.getElementById('m-title');
    const mSubtitle = document.getElementById('m-subtitle');
    const mDesc = document.getElementById('m-desc');
    const mAnalogy = document.getElementById('m-analogy');
    const mFlow = document.getElementById('m-flow');
    const mComponents = document.getElementById('m-components');
    const mPipeline = document.getElementById('m-pipeline');
    const mApps = document.getElementById('m-apps');
    const mTools = document.getElementById('m-tools');
    const mSummary = document.getElementById('m-summary');
    const mLearnMore = document.getElementById('m-learn-more');
    const mRelated = document.getElementById('m-related');

    // Populate Content
    mTitle.innerText = data.title;
    mSubtitle.innerText = data.subtitle;
    mDesc.innerText = data.desc;
    mAnalogy.innerText = '"' + data.analogy + '"';
    mSummary.innerText = data.summary;

    // Clear and Fill Dynamic Lists
    mFlow.innerHTML = data.flow.map(item => `
        <div class="flow-step">
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
        </div>
    `).join('');

    mComponents.innerHTML = data.components.map(item => `
        <div class="comp-card">
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
        </div>
    `).join('');

    mPipeline.innerHTML = data.pipeline.map(item => `
        <div class="pipe-stage">${item}</div>
    `).join('');

    // Apps (Enriched)
    mApps.innerHTML = data.apps.map(item => `
        <div class="app-card extended">
            <span class="app-icon">${item.icon}</span>
            <div class="app-text">
                <strong>${item.name}</strong>
                <span class="app-desc">${item.desc}</span>
            </div>
        </div>
    `).join('');

    mTools.innerHTML = data.tools.map(item => `
        <span class="tool-tag">${item}</span>
    `).join('');

    // Learn More
    if (mLearnMore) {
        mLearnMore.innerHTML = data.learnMore.map(item => `
            <a href="${item.url}" target="_blank" class="resource-link">
                ${item.label} ↗
            </a>
        `).join('');
    }

    // Related Topics
    if (mRelated) {
        mRelated.innerHTML = data.related.map(rKey => {
            const rData = moduleData[rKey];
            return `
                <div class="related-card glass-card" onclick="openModule('${rKey}')">
                    <h5>${rData.title}</h5>
                    <p>Click to explore →</p>
                </div>
            `;
        }).join('');
    }


    // Interactive Demo Logic
    const mDemo = document.getElementById('m-demo');

    // Clear previous demo
    mDemo.innerHTML = '';

    // Only render interactive demo for Computer Vision (cv) or Gen AI (gen)
    // For this request, we focus on CV for "Face Authenticity"
    if (key === 'cv') {
        renderFaceDemo(mDemo);
    } else if (key === 'gen') {
        mDemo.innerHTML = '<div class="demo-container"><h3>Generative Art Demo Coming Soon...</h3></div>';
    } else {
        mDemo.innerHTML = '<div class="demo-container"><p>Interactive demo not available for this module yet.</p></div>';
    }

    // Show Overlay
    overlay.classList.remove('hidden');
    // Force reflow
    void overlay.offsetWidth;
    overlay.classList.add('active');
    document.body.style.overflowY = 'hidden'; // Lock main scroll
    overlay.scrollTop = 0; // Reset scroll
}

function renderFaceDemo(container) {
    container.innerHTML = `
        <div class="demo-container" id="demo-state">
            <div class="upload-zone" id="demo-upload">
                <div class="upload-icon">📷</div>
                <h3>Check Image Authenticity</h3>
                <p>Click to simulate upload</p>
            </div>
        </div>
    `;

    const uploadZone = document.getElementById('demo-upload');
    uploadZone.addEventListener('click', () => {
        startDemoProcess(container);
    });
}

function startDemoProcess(container) {
    // 1. Processing View
    container.innerHTML = `
        <div class="demo-container">
            <div class="processing-view">
                <!-- Using a placeholder image from a reliable source or just a gradient -->
                <div style="width:100%; height:100%; background: linear-gradient(45deg, #111, #222); display:flex; justify-content:center; align-items:center;">
                    <span style="font-size:3rem;">👤</span>
                </div>
                <div class="scan-line"></div>
            </div>
            <div class="pipeline-steps">
                <div class="p-step" id="step1">Face Det.</div>
                <div class="p-step" id="step2">Landmarks</div>
                <div class="p-step" id="step3">Texture</div>
                <div class="p-step" id="step4">Analysis</div>
            </div>
            <p style="margin-top:10px; color:var(--neon-blue);">Analyzing...</p>
        </div>
    `;

    // 2. Animate Steps
    const steps = ['step1', 'step2', 'step3', 'step4'];
    let currentStep = 0;

    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            document.getElementById(steps[currentStep]).classList.add('active');
            currentStep++;
        } else {
            clearInterval(interval);
            showDemoResult(container);
        }
    }, 800); // 0.8s per step
}

function showDemoResult(container) {
    // Randomize result for demo fun
    const isReal = Math.random() > 0.5;
    const confidence = Math.floor(Math.random() * 15) + 85; // 85-99%
    const resultClass = isReal ? 'result-real' : 'result-fake';
    const resultText = isReal ? 'LIKELY REAL' : 'LIKELY FAKE';
    const color = isReal ? '#00ff88' : '#ff0055';

    container.innerHTML = `
        <div class="demo-container">
            <div class="result-view ${resultClass}">
                <h2 style="margin-bottom:10px;">PREDICTION: ${resultText}</h2>
                <p>Confidence Score: ${confidence}%</p>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${confidence}%; background: ${color};"></div>
                </div>
                <button class="glow-button small" style="margin-top:20px;" id="reset-demo">Analyze Another</button>
            </div>
        </div>
    `;

    document.getElementById('reset-demo').addEventListener('click', () => {
        renderFaceDemo(container);
    });
}




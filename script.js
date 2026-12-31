document.addEventListener("DOMContentLoaded", () => {
    // 1. القلوب المتطايرة
    const heartsContainer = document.getElementById("hearts-container");
    if (heartsContainer) {
        setInterval(() => {
            const heart = document.createElement("div");
            heart.className = "floating-heart";
            heart.innerText = "♥";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = (Math.random() * 12 + 10) + "px";
            heart.style.animationDuration = (Math.random() * 6 + 6) + "s";
            heartsContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 12000);
        }, 700);
    }

    // 2. تأثير كتابة الجملة حرف ورا حرف مع مؤشر ذهبي | ثم إظهار كلمة السر (Love)
    const descEl = document.querySelector(".desc-text");
    const passBox = document.querySelector(".password-box");
    const hintText = document.querySelector(".hint-text");
    const unlockBtn = document.getElementById("unlock-btn");

    if (descEl && passBox && hintText && unlockBtn) {
        const fullSentence = descEl.innerText.trim();
        descEl.innerHTML = `<span id="typed-content"></span><span class="typing-cursor">|</span>`;
        const typedSpan = document.getElementById("typed-content");

        [passBox, hintText, unlockBtn].forEach(el => el.classList.add("fade-in-box"));

        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < fullSentence.length) {
                typedSpan.textContent += fullSentence.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typeInterval);
                // إخفاء المؤشر وإظهار مربع كلمة السر والزر بنعومة
                setTimeout(() => {
                    const cursor = descEl.querySelector(".typing-cursor");
                    if (cursor) cursor.style.display = "none";
                    [passBox, hintText, unlockBtn].forEach(el => el.classList.add("show"));
                }, 400);
            }
        }, 55); // سرعة كتابة الحروف انسيابية جداً زي الفيديو
    }

    const passInput = document.getElementById("pass-input");
    const passError = document.getElementById("pass-error");
    const lockScreen = document.getElementById("lock-screen");
    const introScreen = document.getElementById("intro-screen");
    const bgMusic = document.getElementById("bg-music");

    if (unlockBtn) {
        unlockBtn.addEventListener("click", () => {
            if (passInput.value.trim().toLowerCase() === "love") {
                lockScreen.classList.add("hidden");
                introScreen.classList.remove("hidden");
                if (bgMusic) bgMusic.play().catch(() => {});

                // إخفاء جملة تعليمات الظرف السفلية مؤقتاً
                const envInst = document.getElementById("env-instruction");
                if (envInst) envInst.style.opacity = "0";

                // تشغيل الكتابة المزدوجة المتزامنة (إنجليزي يسار->يمين وعربي يمين->يسار)
                const enEl = document.querySelector(".en-serif");
                const arEl = document.querySelector(".ar-serif");
                const goldLine = document.querySelector(".gold-line");
                const startBtn = document.getElementById("open-intro-env-btn");
                const smallHint = document.querySelector("#cover-text-box .small-hint");

                if (enEl && arEl) {
                    const enText = "There's a story I want\nyou to remember...";
                    const arText = arEl.innerText.trim();

                    enEl.setAttribute("dir", "ltr");
                    arEl.setAttribute("dir", "rtl");
                    enEl.innerHTML = `<span id="en-typed"></span><span class="typing-cursor">|</span>`;
                    arEl.innerHTML = `<span id="ar-typed"></span><span class="typing-cursor">|</span>`;

                    const enSpan = document.getElementById("en-typed");
                    const arSpan = document.getElementById("ar-typed");

                    [goldLine, startBtn, smallHint].forEach(el => {
                        if (el) el.classList.add("fade-in-box");
                    });

                    let i = 0, j = 0;
                    const dualTimer = setInterval(() => {
                        let done = true;
                        if (i < enText.length) {
                            const ch = enText.charAt(i);
                            enSpan.innerHTML += (ch === "\n") ? "<br>" : ch;
                            i++;
                            done = false;
                        }
                        if (j < arText.length) {
                            arSpan.textContent += arText.charAt(j);
                            j++;
                            done = false;
                        }
                        if (done) {
                            clearInterval(dualTimer);
                            setTimeout(() => {
                                document.querySelectorAll("#cover-text-box .typing-cursor").forEach(c => c.style.display = "none");
                                [goldLine, startBtn, smallHint].forEach(el => {
                                    if (el) el.classList.add("show");
                                });
                            }, 350);
                        }
                    }, 55);
                }
            } else {
                passError.innerText = "كلمة السر غير صحيحة (الحب بالإنجليزية) ♥";
            }
        });
    }
    

    // 3. الظرف الافتتاحي المقفول بدبوس M
    const openIntroBtn = document.getElementById("open-intro-env-btn");
    const coverTextBox = document.getElementById("cover-text-box");
    const envWrapper = document.getElementById("intro-envelope-wrapper");
    const introEnv = document.getElementById("intro-envelope");
    const mainExp = document.getElementById("main-experience");

    if (openIntroBtn) {
        openIntroBtn.addEventListener("click", () => {
            coverTextBox.classList.add("hidden");
            envWrapper.classList.remove("hidden");
      const envInst = document.getElementById("env-instruction");
            if (envInst) envInst.style.opacity = "1"; 
        });
    }

    if (introEnv) {
        introEnv.addEventListener("click", () => {
            if (introEnv.classList.contains("open")) return;
            introEnv.classList.add("open");
            document.getElementById("env-instruction").innerText = "OPENING OUR STORY...";
            // ينتظر 2.8 ثانية عشان تستمتع بحركة فتح الظرف وخروج الورقة ثم يدخل للموقع
            setTimeout(() => {
                introScreen.classList.add("hidden");
                mainExp.classList.remove("hidden");
            }, 2800);
        });
    }

    // 4. الثيم ورسالة الحب
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.addEventListener("click", () => document.body.classList.toggle("theme-midnight"));

    const openLetterBtn = document.getElementById("open-letter-btn");
    const waxEnvBox = document.getElementById("love-letter-env");
    const letterPaper = document.getElementById("love-letter-paper");

    if (openLetterBtn && waxEnvBox) {
        openLetterBtn.addEventListener("click", () => {
            waxEnvBox.classList.add("opening");

            const rect = openLetterBtn.getBoundingClientRect();
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;
            const icons = ["🫧", "♥", "✨", "💖", ""];

            // إطلاق 65 فقاعة ناعمة تملى الشاشة وتختفي بسلاسة
            for (let i = 0; i < 65; i++) {
                const bubble = document.createElement("div");
                bubble.className = "pop-bubble";
                const size = Math.random() * 38 + 16;
                bubble.style.width = size + "px";
                bubble.style.height = size + "px";
                bubble.style.left = startX + "px";
                bubble.style.top = startY + "px";
                bubble.innerText = icons[Math.floor(Math.random() * icons.length)];
                bubble.style.fontSize = (size * 0.45) + "px";
                bubble.style.animationDelay = (Math.random() * 0.4) + "s";

                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 360 + 60;
                bubble.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
                bubble.style.setProperty("--ty", `${Math.sin(angle) * distance - 180}px`);

                document.body.appendChild(bubble);
                setTimeout(() => bubble.remove(), 4300);
            }

            setTimeout(() => {
                waxEnvBox.classList.add("hidden");
                letterPaper.classList.remove("hidden");
            }, 850);
        });
    }

    // 5. العداد الزمني المباشر من 30 يناير 2025
    const startDate = new Date("2025-01-30T00:00:00").getTime();
    setInterval(() => {
        const diff = Math.abs(Date.now() - startDate);
        document.getElementById("cnt-days").innerText = Math.floor(diff / 86400000);
        const h = Math.floor((diff / 3600000) % 24);
        const m = Math.floor((diff / 60000) % 60);
        const s = Math.floor((diff / 1000) % 60);
        document.getElementById("cnt-hours").innerText = h < 10 ? "0" + h : h;
        document.getElementById("cnt-mins").innerText = m < 10 ? "0" + m : m;
        document.getElementById("cnt-secs").innerText = s < 10 ? "0" + s : s;
    }, 1000);

    // 6. الرسالة السرية (30/1/2006)
    const unlockSecretBtn = document.getElementById("unlock-secret-btn");
    if (unlockSecretBtn) {
        unlockSecretBtn.addEventListener("click", () => {
            if (document.getElementById("secret-pass-input").value.trim().toLowerCase() === "30/1/2006") {
                document.getElementById("secret-lock-box").classList.add("hidden");
                document.getElementById("secret-revealed-box").classList.remove("hidden");
            } else {
                alert("كلمة السر غير صحيحة!");
            }
        });
    }

    // 7. صندوق المفاجأة والزر الهارب
    const giftBox = document.getElementById("gift-closed-box");
    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");

    if (giftBox) {
        giftBox.addEventListener("click", () => {
            giftBox.classList.add("hidden");
            document.getElementById("gift-question-box").classList.remove("hidden");
        });
    }
    if (noBtn) {
        const dodge = () => {
            noBtn.style.transform = `translate(${(Math.random() - 0.5) * 180}px, ${(Math.random() - 0.5) * 100}px)`;
        };
        noBtn.addEventListener("mouseover", dodge);
        noBtn.addEventListener("touchstart", dodge);
    }
    if (yesBtn) {
        yesBtn.addEventListener("click", () => {
            document.getElementById("gift-question-box").classList.add("hidden");
            document.getElementById("gift-accepted-box").classList.remove("hidden");
        });
    }

    // 8. لعبة الذكريات (6 كروت بتأثير 3D وعناوين الذكريات)
    const grid = document.getElementById("memory-grid");
    const memoryItems = [
        { src: "photo1.jpg", title: "أول مرة" },
        { src: "photo2.jpg", title: "ضحكة لا تُنسى" },
        { src: "photo3.jpg", title: "آخر الليل" }
    ];
    let cards = [...memoryItems, ...memoryItems];
    let flipped = [], matched = 0, moves = 0;

    function initGame() {
        if (!grid) return;
        grid.innerHTML = "";
        flipped = []; matched = 0; moves = 0;
        document.getElementById("game-win-box").classList.add("hidden");
        document.getElementById("game-status-text").innerText = "ابدأي";
        cards.sort(() => Math.random() - 0.5);

        cards.forEach((item) => {
            const card = document.createElement("div");
            card.className = "game-card";
            card.dataset.src = item.src;
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-back">
                        <span>♡</span>
                        <small>MEMORY</small>
                    </div>
                    <div class="card-front">
                        <img src="${item.src}" onerror="this.src='https://placeholder.com♥'">
                        <div class="card-caption">${item.title}</div>
                    </div>
                </div>
            `;
            card.addEventListener("click", () => {
                if (flipped.length === 2 || card.classList.contains("flipped") || card.classList.contains("matched")) return;
                card.classList.add("flipped");
                flipped.push(card);
                if (flipped.length === 2) {
                    moves++;
                    document.getElementById("game-status-text").innerText = `${moves} محاولات`;
                    if (flipped[0].dataset.src === flipped[1].dataset.src) {
                        flipped.forEach(c => c.classList.add("matched"));
                        matched++;
                        flipped = [];
                        if (matched === 3) {
                            document.getElementById("moves-count-text").innerText = `خلصتِ اللعبة في ${moves} محاولة.`;
                            document.getElementById("game-win-box").classList.remove("hidden");
                        }
                    } else {
                        setTimeout(() => {
                            flipped.forEach(c => c.classList.remove("flipped"));
                            flipped = [];
                        }, 850);
                    }
                }
            });
            grid.appendChild(card);
        });
    }
    initGame();
    const restartBtn = document.getElementById("restart-game-btn");
    if (restartBtn) restartBtn.addEventListener("click", initGame);

    // 9. الموسيقى والعودة للأعلى
    const toggleMusic = () => {
        if (!bgMusic) return;
        const eq = document.getElementById("equalizer");
        if (bgMusic.paused) { bgMusic.play().catch(() => {}); eq.classList.add("playing"); }
        else { bgMusic.pause(); eq.classList.remove("playing"); }
    };
    document.getElementById("side-music-btn")?.addEventListener("click", toggleMusic);
    document.getElementById("bottom-music-bar")?.addEventListener("click", toggleMusic);
    document.getElementById("card-play-btn")?.addEventListener("click", toggleMusic);
    document.getElementById("scroll-top-btn")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// 10. تفعيل حركة الظهور الناعم عند النزول بالشاشة (Scroll Reveal)
    const revealTargets = document.querySelectorAll(
        ".timeline-item, .memory-card, .wax-envelope-box, .counter-card, .card-box, .gift-box, .section-heading"
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("is-visible");
                }, idx * 90); // تتابع ناعم بين البطاقات المتجاورة
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach((el) => {
        el.classList.add("reveal-item");
        revealObserver.observe(el);
    });
});
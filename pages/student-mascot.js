(() => {
    if (document.getElementById("bmStudentMascot")) return;

    const style = document.createElement("style");
    style.textContent = `
        #bmStudentMascot {
            position: fixed;
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 8px;
            pointer-events: none;
            opacity: 0;
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
        }
        #bmStudentMascot.edge-right {
            right: 0;
            bottom: 92px;
            flex-direction: row;
            transform: translate3d(125%, 0, 0) scale(0.94);
        }
        #bmStudentMascot.edge-left {
            left: 0;
            bottom: 92px;
            flex-direction: row-reverse;
            transform: translate3d(-125%, 0, 0) scale(0.94);
        }
        #bmStudentMascot.edge-bottom {
            right: 16px;
            bottom: 72px;
            flex-direction: column-reverse;
            align-items: flex-end;
            transform: translate3d(0, 130%, 0) scale(0.94);
        }
        #bmStudentMascot.show {
            opacity: 1;
            pointer-events: auto;
            transform: translate3d(0, 0, 0) scale(1);
        }
        .bm-mascot-bubble {
            background: #ffffff;
            color: #0f172a;
            border: 1px solid #cbd5e1;
            border-radius: 12px;
            padding: 8px 11px;
            font-size: 11.5px;
            font-weight: 600;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
            max-width: 175px;
            line-height: 1.35;
        }
        .bm-mascot-btn {
            width: 56px;
            height: 56px;
            border-radius: 999px;
            border: 2px solid #1e3a8a;
            background: #eff6ff;
            box-shadow: 0 10px 22px rgba(30, 58, 138, 0.24);
            display: grid;
            place-items: center;
            cursor: pointer;
            position: relative;
            animation: bmReadBob 1.5s ease-in-out infinite;
            -webkit-tap-highlight-color: transparent;
        }
        .bm-mascot-btn.peek-wave {
            animation: bmPeekBounce 0.6s ease;
        }
        .bm-mascot-emoji {
            font-size: 26px;
            line-height: 1;
            transform: translateY(-3px);
        }
        .bm-mascot-book {
            position: absolute;
            bottom: 4px;
            font-size: 15px;
            transform-origin: center bottom;
            animation: bmPageFlip 1.1s ease-in-out infinite;
        }
        @keyframes bmReadBob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
        }
        @keyframes bmPageFlip {
            0%, 100% { transform: rotate(-7deg) scale(1); }
            50% { transform: rotate(8deg) scale(1.07); }
        }
        @keyframes bmPeekBounce {
            0% { transform: scale(1); }
            45% { transform: scale(1.14) rotate(-5deg); }
            100% { transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
            #bmStudentMascot, .bm-mascot-btn, .bm-mascot-book {
                animation: none !important;
                transition: none !important;
            }
        }
    `;
    document.head.appendChild(style);

    function getTimeGreeting() {
        const h = new Date().getHours();
        if (h >= 5 && h < 12) return "Good Morning! ☀️ Padhai shuru?";
        if (h >= 12 && h < 17) return "Good Afternoon! 🌤️ Break ke baad padhai!";
        if (h >= 17 && h < 21) return "Good Evening! 🌆 Revision time!";
        return "Good Night! 🌙 Kal milte hain!";
    }

    const studyLines = [
        "Padhai jaari hai! 📖",
        "Attendance check kar li?",
        "Notice board dekha?",
        "Ek chapter aur! ✨"
    ];

    const edges = ["edge-right", "edge-bottom", "edge-left"];

    const wrap = document.createElement("div");
    wrap.id = "bmStudentMascot";
    wrap.className = "edge-right";
    wrap.setAttribute("aria-live", "polite");
    wrap.innerHTML = `
        <div class="bm-mascot-bubble" id="bmMascotText">${getTimeGreeting()}</div>
        <button type="button" class="bm-mascot-btn" title="Tap to wish" aria-label="Reading student mascot">
            <span class="bm-mascot-emoji" aria-hidden="true">🧒🏽</span>
            <span class="bm-mascot-book" aria-hidden="true">📘</span>
        </button>
    `;
    document.body.appendChild(wrap);

    const bubble = wrap.querySelector("#bmMascotText");
    const btn = wrap.querySelector(".bm-mascot-btn");
    let hideTimer = null;
    let cycleTimer = null;
    let step = 0;

    function setEdge(edgeClass) {
        edges.forEach((e) => wrap.classList.remove(e));
        wrap.classList.add(edgeClass);
    }

    function showMascot(forceGreeting = false) {
        const nextEdge = edges[step % edges.length];
        setEdge(nextEdge);

        if (forceGreeting || step % 3 === 0) {
            bubble.textContent = getTimeGreeting();
        } else {
            bubble.textContent = studyLines[(step - 1) % studyLines.length];
        }
        step += 1;

        requestAnimationFrame(() => wrap.classList.add("show"));
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => wrap.classList.remove("show"), 4800);
    }

    function handleTouch() {
        bubble.textContent = getTimeGreeting();
        wrap.classList.add("show");
        btn.classList.remove("peek-wave");
        void btn.offsetWidth;
        btn.classList.add("peek-wave");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => wrap.classList.remove("show"), 4500);
    }

    btn.addEventListener("click", handleTouch);

    // Pehli baar 2.2s baad jhankega, phir har 14s mein alag edge se
    setTimeout(() => showMascot(true), 2200);
    cycleTimer = setInterval(() => showMascot(false), 14000);

    window.addEventListener("beforeunload", () => {
        clearTimeout(hideTimer);
        clearInterval(cycleTimer);
    });
})();
(() => {
    if (document.getElementById("bmStudentMascot")) return;

    const style = document.createElement("style");
    style.textContent = `
        #bmStudentMascot {
            position: fixed;
            right: 14px;
            bottom: 76px;
            z-index: 9999;
            display: flex;
            align-items: flex-end;
            gap: 8px;
            pointer-events: none;
            opacity: 0;
            transform: translate3d(0, 120%, 0) scale(0.92);
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
        }
        #bmStudentMascot.show {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            pointer-events: auto;
        }
        .bm-mascot-bubble {
            background: #ffffff;
            color: #0f172a;
            border: 1px solid #cbd5e1;
            border-radius: 12px 12px 2px 12px;
            padding: 7px 10px;
            font-size: 11px;
            font-weight: 600;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
            max-width: 155px;
            line-height: 1.3;
        }
        .bm-mascot-btn {
            width: 54px;
            height: 54px;
            border-radius: 999px;
            border: 2px solid #1e3a8a;
            background: #eff6ff;
            box-shadow: 0 10px 22px rgba(30, 58, 138, 0.22);
            display: grid;
            place-items: center;
            cursor: pointer;
            position: relative;
            animation: bmReadBob 1.5s ease-in-out infinite;
        }
        .bm-mascot-emoji {
            font-size: 26px;
            line-height: 1;
            transform: translateY(-2px);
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
            0%, 100% { transform: rotate(-6deg) scale(1); }
            50% { transform: rotate(8deg) scale(1.06); }
        }
        @media (prefers-reduced-motion: reduce) {
            #bmStudentMascot, .bm-mascot-btn, .bm-mascot-book {
                animation: none !important;
                transition: none !important;
            }
        }
    `;
    document.head.appendChild(style);

    const lines = [
        "Padhai jaari hai! 📖",
        "Attendance check kar li?",
        "Notice board dekha?",
        "Keep learning! ✨"
    ];

    const wrap = document.createElement("div");
    wrap.id = "bmStudentMascot";
    wrap.setAttribute("aria-live", "polite");
    wrap.innerHTML = `
        <div class="bm-mascot-bubble" id="bmMascotText">${lines[0]}</div>
        <button type="button" class="bm-mascot-btn" title="Hide for now" aria-label="Reading student mascot">
            <span class="bm-mascot-emoji" aria-hidden="true">🧒🏽</span>
            <span class="bm-mascot-book" aria-hidden="true">📘</span>
        </button>
    `;
    document.body.appendChild(wrap);

    const bubble = wrap.querySelector("#bmMascotText");
    const btn = wrap.querySelector(".bm-mascot-btn");
    let hideTimer = null;
    let cycleTimer = null;
    let idx = 0;

    function showMascot() {
        bubble.textContent = lines[idx % lines.length];
        idx += 1;
        wrap.classList.add("show");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => wrap.classList.remove("show"), 4200);
    }

    btn.addEventListener("click", () => {
        clearTimeout(hideTimer);
        wrap.classList.remove("show");
    });

    // First entry after 2.5s, then every 16s
    setTimeout(showMascot, 2500);
    cycleTimer = setInterval(showMascot, 16000);

    window.addEventListener("beforeunload", () => {
        clearTimeout(hideTimer);
        clearInterval(cycleTimer);
    });
})();
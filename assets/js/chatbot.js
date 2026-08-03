/* ===========================================================================
   Portfolio chatbot widget
   - Floating button toggles a chat panel
   - Text input -> POST /portfolio/chat
   - Mic button  -> records audio with MediaRecorder -> POST /portfolio/transcribe
                    -> then sends the transcribed text to /portfolio/chat
   =========================================================================== */

(function () {
    "use strict";

    // ---- CONFIG ----------------------------------------------------------
    // TODO: set these to your deployed Render URL and (if you set it) the
    // PORTFOLIO_API_KEY you configured in Render's env vars.
    const API_BASE = "https://social-chat-cazg.onrender.com";
    const API_KEY  = "ZPqb9y0nj9dur52U4DZT5YEf9bZXfxRM";

    const HEADERS = API_KEY
        ? { "Authorization": "Bearer " + API_KEY }
        : {};

    // ---- PREMADE ANSWERS ------------------------------------------------
    // Map of normalized question text -> canned answer (markdown allowed).
    // When a user's message (or a quick-question click) matches one of these
    // keys, the answer is shown instantly WITHOUT calling the AI backend,
    // saving tokens. Keep keys lowercase and punctuation-free for matching.
    const PREMADE_ANSWERS = {
        "tell me about marcs projects":
            "Marc has built projects across AI, backend development, machine learning, automation, and data analysis. Highlights include:\n\n" +
            "1. **This Chatbot** - The AI assistant you're talking to now on Marc's portfolio, built with FastAPI and a custom LLM API connected to his self-hosted AI Lab.\n\n" +
            "2. **AI-powered Email Classification** - An email classification system using a locally hosted LLM through LM Studio, featuring IMAP email ingestion, structured data extraction, and a full-stack dashboard.\n" +
            "3. **AI-powered Document Processing** - A multi-tenant platform for processing companie's delivery notes with Flask, OAuth 2.0 (Google & Microsoft), WhatsApp integration, secure REST APIs, and AI-powered document extraction.\n" +
            "4. **Data Analysis Dashboards** - Interactive dashboards with real-time filtering and visualizations for business insights and decision making.\n" +
            "5. **Real-time Digit Recognition** - A convolutional neural network built with Python and TensorFlow for live handwritten digit recognition.\n" +
            "6. **Python Data Scraping Tools** - Automated data extraction tools built with Scrapy, using AI or custom rules to identify and collect relevant information.\n" +
            "You can also explore the Projects section below for more details or ask about any specific project.",
        "does marc have experience with cloud microservices":
            "Yes! Marc has hands-on experience with cloud microservices, including:\n\n" +
            "- **Azure** (Functions, AI Foundry, AI Search, Vector Databases, etc.)\n" +
            "- **Docker** containerization and orchestration\n" +
            "- **REST & gRPC** service design\n" +
            "- **CI/CD** pipelines with Azure and GitHub Actions\n\n" +
            "Ask me about a specific cloud topic if you'd like more detail."
    };

    /**
     * Normalize a question string for premade-answer matching:
     * lowercase, trim, collapse whitespace, strip trailing punctuation.
     */
    function normalizeQuestion(q) {
        return String(q || "")
            .toLowerCase()
            .trim()
            .replace(/['']/g, "")
            .replace(/\s+/g, " ")
            .replace(/[?.!]+$/g, "");
    }

    /**
     * Convert a small subset of Markdown to safe HTML.
     * Supports: **bold**, *italic*, `inline code`, numbered lists,
     * bullet lists, paragraphs and line breaks. HTML is escaped first
     * so user/AI content can't inject markup.
     */
    function renderMarkdown(md) {
        if (!md) return "";
        // 1. Escape HTML to prevent injection.
        let html = md
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // 2. Split into lines so we can group list items.
        const lines = html.split(/\r?\n/);
        const out = [];
        let inOl = false, inUl = false;

        function closeLists() {
            if (inOl) { out.push("</ol>"); inOl = false; }
            if (inUl) { out.push("</ul>"); inUl = false; }
        }

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const olMatch = line.match(/^\s*(\d+)\.\s+(.*)$/);
            const ulMatch = line.match(/^\s*[-*]\s+(.*)$/);

            if (olMatch) {
                if (inUl) { out.push("</ul>"); inUl = false; }
                if (!inOl) { out.push("<ol>"); inOl = true; }
                out.push("<li>" + inlineMd(olMatch[2]) + "</li>");
            } else if (ulMatch) {
                if (inOl) { out.push("</ol>"); inOl = false; }
                if (!inUl) { out.push("<ul>"); inUl = true; }
                out.push("<li>" + inlineMd(ulMatch[1]) + "</li>");
            } else if (line.trim() === "") {
                closeLists();
                out.push(""); // paragraph break marker
            } else {
                closeLists();
                out.push("<p>" + inlineMd(line) + "</p>");
            }
        }
        closeLists();

        // 3. Join paragraphs. Adjacent <p> blocks become separate paragraphs;
        //    single newlines inside a paragraph become <br>.
        return out
            .join("\n")
            .replace(/<\/p>\n<p>/g, "</p><p>")
            .replace(/\n/g, "<br>");
    }

    /** Inline markdown: bold, italic, inline code. */
    function inlineMd(text) {
        return text
            .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
            .replace(/\*([^*]+)\*/g, "<em>$1</em>")
            .replace(/`([^`]+)`/g, "<code>$1</code>");
    }

    // ---------------------------------------------------------------------
    // Build the widget DOM once on DOMContentLoaded
    // ---------------------------------------------------------------------
    function buildWidget() {
        // Toggle button (floating)
        const toggle = document.createElement("button");
        toggle.id = "chatbot-toggle";
        toggle.setAttribute("aria-label", "Open chat");
        toggle.innerHTML = `
            <svg class="chat-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 5.94 2 10.8c0 2.5 1.3 4.74 3.36 6.27V22l3.1-1.7c1.06.3 2.18.46 3.34.46 5.52 0 10-3.94 10-8.8S17.52 2 12 2zm1 11.9l-2.5-2.66L5.5 14.4l5.5-5.84 2.5 2.66 5.5-2.16L13.5 14.9z"/></svg>
            <svg class="close-icon" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        `;
        document.body.appendChild(toggle);

        // Chat panel
        const panel = document.createElement("div");
        panel.id = "chatbot-panel";
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-label", "Chat with Marc's assistant");
        panel.innerHTML = `
            <div id="chatbot-header">
                <div class="bot-info">
                    <div class="bot-avatar"><img src="assets/img/profile-pic-old.jpeg" alt="Marc Marcet" /></div>
                    <div>
                        <div class="bot-name">Marc's Assistant</div>
                        <div class="bot-status">Ask me anything</div>
                    </div>
                </div>
                <button class="header-close" aria-label="Close chat">
                    <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
            </div>
            <div id="chatbot-messages"></div>
            <div id="chatbot-quick-questions">
                <button class="quick-q" data-q="Tell me about Marc's projects">Marc's projects</button>
                <button class="quick-q" data-q="Does Marc have experience with Cloud microservices?">Cloud experience?</button>
            </div>
            <div id="chatbot-input">
                <button id="chatbot-mic" aria-label="Record voice" title="Record voice">
                    <svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                </button>
                <textarea id="chatbot-text" rows="1" placeholder="Type your message..." autocomplete="off"></textarea>
                <button id="chatbot-send" aria-label="Send">
                    <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                </button>
            </div>
        `;
        document.body.appendChild(panel);

        // ---- Wire up events ------------------------------------------------
        const messagesEl = panel.querySelector("#chatbot-messages");
        const textEl     = panel.querySelector("#chatbot-text");
        const sendBtn    = panel.querySelector("#chatbot-send");
        const micBtn     = panel.querySelector("#chatbot-mic");
        const closeBtn   = panel.querySelector(".header-close");

        // ---- State (declared up front so event handlers can reference them) -
        let isBusy = false;
        let mediaRecorder = null;
        let recordedChunks = [];
        let recordingStream = null;

        // Conversation history sent with every request so the backend can
        // keep context across turns. Each entry is { role, content } where
        // role is "user" or "assistant". Resets on every page load.
        const history = [];

        // Max number of prior turns sent to the backend for context.
        // Each turn = 1 user + 1 assistant message, so 6 turns = 12 messages.
        const MAX_HISTORY_MESSAGES = 12;

        toggle.addEventListener("click", () => {
            const open = panel.classList.toggle("is-open");
            toggle.classList.toggle("is-open", open);
            if (open) setTimeout(() => textEl.focus(), 250);
        });
        closeBtn.addEventListener("click", () => {
            panel.classList.remove("is-open");
            toggle.classList.remove("is-open");
        });

        sendBtn.addEventListener("click", sendText);

        // Quick question buttons — clicking sends the preset question and
        // hides the suggestion row so it doesn't clutter the conversation.
        const quickRow = panel.querySelector("#chatbot-quick-questions");
        quickRow.addEventListener("click", (e) => {
            const btn = e.target.closest(".quick-q");
            if (!btn || isBusy) return;
            sendText(btn.dataset.q);
        });

        // Auto-grow the textarea up to a max height, then scroll.
        // Enter sends; Shift+Enter inserts a newline.
        const MAX_INPUT_HEIGHT = 110; // ~5 lines at 13.5px font
        function autoGrow() {
            textEl.style.height = "auto";
            const h = Math.min(textEl.scrollHeight, MAX_INPUT_HEIGHT);
            textEl.style.height = h + "px";
            // Only show the scrollbar once content actually overflows.
            textEl.classList.toggle("is-scrollable", textEl.scrollHeight > MAX_INPUT_HEIGHT);
        }
        textEl.addEventListener("input", autoGrow);
        textEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendText();
            }
        });

        micBtn.addEventListener("click", toggleRecording);

        // Greeting message
        addBotMessage("Hi! I'm Marc's assistant. This is a chatbot Marc built as an example of his skills. Ask me about his experience, projects or skills. You can also tap the mic and speak.");

        // ---- Helpers -------------------------------------------------------
        function setBusy(busy) {
            isBusy = busy;
            sendBtn.disabled = busy;
            micBtn.disabled = busy;
            textEl.disabled = busy;
        }

        function addUserMessage(text) {
            const el = document.createElement("div");
            el.className = "chat-msg user";
            el.textContent = text;
            messagesEl.appendChild(el);
            history.push({ role: "user", content: text });
            scrollDown();
        }

        function addBotMessage(text) {
            const el = document.createElement("div");
            el.className = "chat-msg bot";
            el.innerHTML = renderMarkdown(text);
            messagesEl.appendChild(el);
            history.push({ role: "assistant", content: text });
            scrollDown();
        }

        function addErrorMessage(text) {
            const el = document.createElement("div");
            el.className = "chat-msg error";
            el.textContent = text;
            messagesEl.appendChild(el);
            scrollDown();
        }

        function showTyping() {
            const el = document.createElement("div");
            el.className = "chat-typing";
            el.id = "chatbot-typing";
            el.innerHTML = "<span></span><span></span><span></span>";
            messagesEl.appendChild(el);
            scrollDown();
        }

        function hideTyping() {
            const el = document.getElementById("chatbot-typing");
            if (el) el.remove();
        }

        function scrollDown() {
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        // ---- Send text to /portfolio/chat ----------------------------------
        async function sendText(text) {
            if (typeof text !== "string") text = textEl.value.trim();
            if (!text || isBusy) return;
            addUserMessage(text);
            textEl.value = "";
            textEl.style.height = "auto"; // collapse textarea back to one line
            textEl.classList.remove("is-scrollable");
            // Hide the quick-question suggestions once the conversation starts.
            const quickRow = panel.querySelector("#chatbot-quick-questions");
            if (quickRow) quickRow.classList.add("is-hidden");

            // ---- Premade answer short-circuit (saves AI tokens) -----------
            const canned = PREMADE_ANSWERS[normalizeQuestion(text)];
            if (canned) {
                // Small artificial delay so the reply feels natural.
                showTyping();
                setTimeout(() => {
                    hideTyping();
                    addBotMessage(canned);
                }, 350);
                return;
            }

            await callChat(text);
        }

        async function callChat(query) {
            setBusy(true);
            showTyping();
            try {
                // Send only the most recent messages to keep the payload small.
                const trimmedHistory = history.slice(-MAX_HISTORY_MESSAGES);
                const res = await fetch(API_BASE + "/portfolio/chat", {
                    method: "POST",
                    headers: Object.assign({ "Content-Type": "application/json" }, HEADERS),
                    body: JSON.stringify({ query: query, history: trimmedHistory })
                });
                if (!res.ok) throw new Error("HTTP " + res.status);
                const data = await res.json();
                hideTyping();
                const reply = data.reply || "(no reply)";
                addBotMessage(reply);
            } catch (err) {
                hideTyping();
                // Remove the user turn that failed so history stays consistent
                // with what the backend actually saw.
                if (history.length && history[history.length - 1].role === "user") {
                    history.pop();
                }
                addErrorMessage("Sorry, I couldn't reach the assistant. Please try again later.");
                console.error("chatbot error:", err);
            } finally {
                setBusy(false);
            }
        }

        // ---- Voice recording via MediaRecorder -----------------------------
        async function toggleRecording() {
            if (isBusy) return;
            if (mediaRecorder && mediaRecorder.state === "recording") {
                mediaRecorder.stop();
                return;
            }
            try {
                recordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            } catch (err) {
                addErrorMessage("Microphone access denied or unavailable.");
                console.error("mic error:", err);
                return;
            }

            recordedChunks = [];
            // webm/opus is what most browsers produce and Whisper accepts it.
            const mime = MediaRecorder.isTypeSupported("audio/webm")
                ? "audio/webm"
                : "";
            mediaRecorder = new MediaRecorder(recordingStream, mime ? { mimeType: mime } : undefined);

            mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) recordedChunks.push(e.data);
            };

            mediaRecorder.onstop = async () => {
                // Release the mic immediately
                recordingStream.getTracks().forEach(t => t.stop());
                micBtn.classList.remove("is-recording");
                micBtn.title = "Record voice";

                if (recordedChunks.length === 0) return;
                const blob = new Blob(recordedChunks, { type: mime || "audio/webm" });
                await transcribeAndSend(blob);
            };

            mediaRecorder.start();
            micBtn.classList.add("is-recording");
            micBtn.title = "Stop recording";
        }

        async function transcribeAndSend(blob) {
            setBusy(true);
            showTyping();
            try {
                const form = new FormData();
                form.append("file", blob, "audio.webm");

                const res = await fetch(API_BASE + "/portfolio/transcribe", {
                    method: "POST",
                    headers: HEADERS, // NOTE: do NOT set Content-Type — browser sets the boundary
                    body: form
                });
                if (!res.ok) throw new Error("HTTP " + res.status);
                const data = await res.json();
                hideTyping();

                const text = (data.text || "").trim();
                if (!text) {
                    addErrorMessage("I couldn't hear that — try again?");
                    setBusy(false);
                    return;
                }
                // Whisper often mishears "Marc" as "Mark" — fix it (case-insensitive)
                // so the assistant gets the correct name.
                const fixed = text.replace(/\bmark\b/gi, "Marc");
                // Show what was understood, then send it to the chat endpoint
                addUserMessage(fixed);
                await callChat(fixed);
            } catch (err) {
                hideTyping();
                addErrorMessage("Transcription failed. Please try again.");
                console.error("transcribe error:", err);
                setBusy(false);
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", buildWidget);
    } else {
        buildWidget();
    }
})();

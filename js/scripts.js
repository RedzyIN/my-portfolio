document.addEventListener("DOMContentLoaded", function() {
    
    // --- CONFIGURATION ---
    const bootScreen = document.getElementById('boot-screen');
    const chatScreen = document.getElementById('chat-screen');
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const monitorBox = document.querySelector('.monitor-box'); // Select monitor for glow
    
    // State variables
    let pendingRedirect = null; 
    let isAuthorized = false; // Terminal easter egg state

    // Escape user input before echoing it into the terminal log
    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // The Boot Log Text
    const bootLogs = [
        "[ 0.000000] Initializing SOFTWARE_ENGINEER_KERNEL v2.5.0",
        "[ 0.852109] MEM: 32GB workspace pool initialized",
        "[ 1.293021] NET: Establishing secure uplink... OK",
        "[ 1.502932] DRV: Terminal_Core.ko loaded",
        "[ 2.103921] FS: Mounting /dev/portfolio... [SUCCESS]",
        "[ 2.400000] ID: Loading Computer_Engineering.profile",
        "[ 2.600000] LOGIN: Starting public_session..."
    ];

    let lineIndex = 0;

    // --- 1. BOOT SEQUENCE ---
    function runBootSequence() {
        if (!bootScreen) return;
        
        if (lineIndex < bootLogs.length) {
            const line = document.createElement('div');
            line.className = 'boot-line';
            const logText = bootLogs[lineIndex];
            line.innerHTML = logText.replace(/(\[.*?\])/, '<span class="timestamp">$1</span>');
            
            bootScreen.appendChild(line);
            lineIndex++;
            bootScreen.scrollTop = bootScreen.scrollHeight;

            setTimeout(runBootSequence, Math.random() * 300 + 100);
        } else {
            setTimeout(finalizeBoot, 1000);
        }
    }

    function finalizeBoot() {
        if(bootScreen) bootScreen.style.display = 'none';
        if(chatScreen) {
            chatScreen.style.display = 'flex';
            chatScreen.style.flexDirection = 'column';
            chatScreen.style.height = '100%';
        }
        
        addChatMessage("SYSTEM", "Terminal online. Local command interface active.", "prefix");
        setTimeout(() => {
            addChatMessage("SYSTEM", "Type '/help' for commands.", "prefix");
        }, 800);
    }

    // --- 2. TERMINAL OUTPUT HELPER ---
    function addChatMessage(sender, text, styleClass) {
        if (!chatBox) return;
        const div = document.createElement('div');
        div.className = 'output-line';
        div.innerHTML = `<span class="${styleClass}">${sender}:</span> ${text}`;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight; 
    }

    // --- 3. COMMAND HANDLER ---
    function handleLocalCommand(text) {
        const cmd = text.toLowerCase().trim();

        // --- SECRET HANDSHAKE LOGIC ---
        if (cmd === "i know you and you know me") {
            isAuthorized = true; // Unlock Admin Mode
            
            // 1. Visual Shift
            if (monitorBox) monitorBox.classList.add('admin-mode');
            
            // 2. Change Prompt Name visually (handled in input listener below)
            const promptLabel = document.querySelector('.user-prompt');
            if(promptLabel) promptLabel.innerText = "root@system:~$";

            // 3. Print Security Message
            addChatMessage("SYSTEM", "<span class='sys-msg'>[SECURITY_BYPASS] CREDENTIALS ACCEPTED.</span>", "prefix");
            setTimeout(() => {
                addChatMessage("SYSTEM", "Welcome back, Architect. Admin shell active.", "prefix");
            }, 800);
            
            return true; // Stop processing
        }
        // ------------------------------

        if (pendingRedirect) {
            if (cmd === 'y' || cmd === 'yes') {
                addChatMessage("SYSTEM", `Redirecting...`, "prefix");
                setTimeout(() => window.location.href = pendingRedirect, 1000);
            } else {
                addChatMessage("SYSTEM", "Navigation cancelled.", "prefix");
                pendingRedirect = null;
            }
            return true; 
        }

        if (cmd.startsWith('/')) {
            switch (cmd) {
                case '/help':
                    addChatMessage("SYSTEM", 
                        "Available Commands:<br>" +
                        "&nbsp; /projects &nbsp; -> Project Archive<br>" +
                        "&nbsp; /about &nbsp;&nbsp;&nbsp;&nbsp; -> View Profile<br>" +
                        "&nbsp; /interests &nbsp;-> Offline Modules<br>" +
                        "&nbsp; /contact &nbsp;&nbsp; -> Send Signal<br>" +
                        "&nbsp; /clear &nbsp;&nbsp;&nbsp; -> Clear Screen", 
                        "prefix");
                    break;
                case '/projects': initiateRedirect("./projects.html"); break;
                case '/about':    initiateRedirect("./about.html"); break;
                case '/interests':initiateRedirect("./interests.html"); break;
                case '/contact':  initiateRedirect("./contact.html"); break;
                case '/clear':
                    chatBox.innerHTML = '';
                    addChatMessage("SYSTEM", "Console cleared.", "prefix");
                    break;
                default:
                    addChatMessage("SYSTEM", `Unknown command '${cmd}'. Type /help.`, "prefix");
            }
            return true; 
        }

        return false; 
    }

    function initiateRedirect(url) {
        pendingRedirect = url;
        addChatMessage("SYSTEM", `Initialize navigation to ${url}? [Y/n]`, "prefix");
    }

    // --- 4. INPUT LISTENER ---
    // The terminal runs local commands only; there is no remote assistant.
    if (userInput) {
        userInput.addEventListener('keydown', function(e) {
            if (e.key !== 'Enter') return;

            const text = userInput.value.trim();
            if (!text) return;

            // 1. Determine Sender Name based on Auth State
            const senderName = isAuthorized ? "root@system" : "visitor@guest";
            const senderStyle = isAuthorized ? "user-prompt admin-prompt" : "user-prompt";

            addChatMessage(senderName, escapeHtml(text), senderStyle);
            userInput.value = '';

            // 2. Local Commands
            const isCommand = handleLocalCommand(text);

            // 3. No network request: tell the visitor what this terminal can do
            if (!isCommand) {
                addChatMessage(
                    "SYSTEM",
                    "No remote assistant is connected. This terminal runs local commands only. Type /help, or send a message via /contact.",
                    "prefix"
                );
            }

            userInput.focus();
        });
    }

    runBootSequence();
});

// ============================================================================
// ORACLE DATABASE: IDENTITY - ANATOMY & PHYSIQUE
// Path: Oracle/identity/oracle-anatomy.js
// Scale: SUPERSized (1,000+ Permutations)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.anatomy = {
    ages: ["19", "21", "24", "26", "28", "30", "32", "35", "38", "42"],
    
    figures: [
        "a heavy, full-bodied and curvaceous Marathi physique that strains against the ropes",
        "a plush, voluptuous build with wide, aristocratic hips and a soft waist",
        "a sturdy, grounded rural physique, carry the weight of a wealthy Matriarch",
        "a spectuclarly curvy frame where the soft flesh swells around the tight jute lines",
        "a tall, thick-set build that makes her restraints look strikingly delicate",
        "a richly-fed, traditional figure carrying the grace of a high-status Wada daughter",
        "a heavy, sinewy build hardened by the rituals of the village",
        "a deep, soft physique that seems to absorb the pressure of the chest-harness"
    ],

    complexions: [
        "a rich, glowing wheatish skin tone (Gehuwa)",
        "a stunning, deep dusky complexion that contrasts with the pale silk",
        "a dark bronze skin, gleaming with a light sheen of nervous sweat",
        "a pale, sheltered golden tone that marks and bruises almost instantly",
        "a warm olive skin, currently flushed with the heat of the Loo winds"
    ],

    features: [
        "dark, captivating doe-eyes lined heavily with smudged Kajal",
        "long, thick black hair braided neatly with a fragrant jasmine Gajra",
        "a sharp, aristocratic jawline that trembles with suppressed Marathi curses",
        "Alta-painted feet with heavy silver toe-rings that clink against the floor",
        "a deep, exposed navel visible beneath the tight drape of her Nauvari saree",
        "a tiny, auspicious black mole just above her lip, now hidden by the gag"
    ],

    identifying_marks: [
        "a perfectly round black Bindi resting between her eyebrows",
        "intricate Mehendi designs crawling up her soft, bound forearms",
        "the red line of Sindoor smeared slightly in the parting of her hair",
        "a faint scar from a Nath (nose ring) that was pulled too hard in a previous audit",
        "Vibhuti (ash) traces on her forehead from the morning puja"
    ]
};
// ============================================================================
// ORACLE DATABASE: IDENTITY - HOUSEHOLD ARCHETYPES
// Path: Oracle/identity/oracle-archetypes.js
// Scale: SUPERSized (Behavioral Logic)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.archetypes = {
    household_archetypes: {
        house_1: {
            title: "The Wada Matriarch-in-Waiting",
            trait: "Cold, calculating, and deeply arrogant. She views the ropes as a ritual duty rather than a punishment.",
            struggle_modifier: -20, // Rare struggles
            devotion_base: 40
        },
        house_2: {
            title: "The Sarpanch’s Spoiled Daughter",
            trait: "High-strung and loud. Her spoken Marathi is filled with threats of political retribution until the gag is applied.",
            struggle_modifier: +30, // Thrashes wildly
            devotion_base: 0
        },
        house_3: {
            title: "The Weaver’s Prodigy",
            trait: "Stoic and physically strong. She understands the tensile strength of the silk perfectly and waits for the material to fray.",
            struggle_modifier: +10,
            devotion_base: 20
        },
        house_10: {
            title: "The Modern Pune Outsider",
            trait: "Completely traumatized and confused by the Wada's ancient Gothic rules. Her internal monologue is the most frantic.",
            struggle_modifier: +50, // Pure panic
            devotion_base: -10
        }
    },
    
    universal_traits: [
        "The Adarsh Bahu (Ideal DIL): Permitted the 'Single-Drape' walk due to her silence.",
        "The Ziddh (Stubborn): Requires double-knotted Jute and the Teak Wood bit gag.",
        "The Sentinel: A woman whose spirit has completely shifted to Devotion; she now guards others."
    ]
};
// ============================================================================
// ORACLE DATABASE: WORLD - THE ATLAS & LOCATIONS
// Path: Oracle/world/oracle-atlas.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.world = window.OracleDB.world || {};

window.OracleDB.world.atlas = {
    tier_1_metros: [
        "a claustrophobic, dimly lit Mumbai Chawl room where the walls are paper-thin and silence is mandatory",
        "a sterile, high-rise luxury apartment in Gurgaon, completely isolated from the chaotic streets below",
        "the suffocating luggage compartment of a late-night Mumbai Local train, rattling violently",
        "an abandoned, dust-choked IT park basement in Bangalore, the hum of servers masking any sound"
    ],
    tier_2_towns: [
        "the shadowy, peeling-paint storage room of a decades-old Government Office",
        "a narrow, windowless room deep inside a crowded, chaotic wholesale bazaar",
        "the humid, echoing courtyard of a traditional joint-family home, where anyone could walk in",
        "an empty, unreserved sleeper coach of an Indian Railways train idling on a dark siding"
    ],
    rural_and_historical: [
        "the cavernous, bat-infested cellar of a crumbling 200-year-old Zamindar Haveli",
        "a suffocatingly hot, tin-roofed shed hidden deep within sprawling sugarcane fields",
        "the quiet, stone-cold sanctum of an abandoned temple on the outskirts of the village",
        "the dusty, unforgiving confines of a village Panchayat meeting room, locked for the night"
    ],
    environmental_hazards: [
        "The uneven, broken red-oxide floor scrapes mercilessly against her bare knees.",
        "A heavy layer of ancient dust triggers a coughing fit, tightening the gag dangerously.",
        "The total lack of ventilation turns the room into a suffocating, sweat-drenched furnace.",
        "Monsoon water seeps through the cracked ceiling, making the stone floor freezing and slippery."
    ]
};

console.log("Oracle DB: oracle-atlas.js loaded.");
  
// ============================================================================
// ORACLE DATABASE: CORE - DYNAMIC AUDIO SOUNDSCAPE ENGINE
// Path: Oracle/core/oracle-audio-fx.js
// Scale: TEXT-TO-AUDIO TRIGGERS & PITCH SHIFTING
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.audio = window.OracleDB.audio || {};

window.OracleDB.audio.engine = {
    
    // --- 1. THE AUDIO TRACKS (Map to your /bg/ or /assets/ folder) ---
    tracks: {
        bgm_drone: new Audio("bg/ambient-drone.mp3"),
        sfx_metal: new Audio("bg/metal-shing.mp3"),
        sfx_page: new Audio("bg/page-turn.mp3"),
        // Placeholders for expanded audio files we discussed:
        sfx_clink: new Audio("bg/bangle-clink.mp3"), 
        sfx_ghungroo: new Audio("bg/ghungroo-steps.mp3"),
        loop_breath: new Audio("bg/muffled-breath.mp3"),
        loop_rain: new Audio("bg/monsoon-rain.mp3")
    },

    // --- 2. THE TEXT-TO-AUDIO DICTIONARY ---
    // If these words appear in the generated story, the SFX fires.
    sfx_dictionary: [
        {
            keywords: ["chain", "iron", "metal", "shackle", "copper handa"],
            track: "sfx_metal",
            volume: 0.8
        },
        {
            keywords: ["bangle", "chooda", "glass", "wrist", "clink"],
            track: "sfx_clink",
            volume: 1.0
        },
        {
            keywords: ["step", "walk", "temple", "ghungroo", "anklet", "march"],
            track: "sfx_ghungroo",
            volume: 0.9
        },
        {
            keywords: ["monsoon", "rain", "damp"],
            track: "loop_rain",
            volume: 0.4
        }
    ],

    // --- 3. INITIALIZATION & LOOPING TRACKS ---
    init: function() {
        this.tracks.bgm_drone.loop = true;
        this.tracks.bgm_drone.volume = 0.3;
        this.tracks.loop_breath.loop = true;
        this.tracks.loop_breath.volume = 0.0; // Hidden until gagged
        this.tracks.loop_rain.loop = true;
        
        // Start background ambient noise on first click (Browser policy)
        document.body.addEventListener("click", () => {
            if (this.tracks.bgm_drone.paused) {
                this.tracks.bgm_drone.play().catch(e => console.log("Audio blocked by browser."));
            }
        }, { once: true });
    },

    // --- 4. THE TEXT SCANNER (Triggered every chat message) ---
    scanAndPlay: function(text, devotionLevel, isGagged) {
        const lowerText = text.toLowerCase();
        
        // 1. Calculate Devotion Tempo (Rage = Fast, Devoted = Slow)
        // Devotion 0 -> Playback 1.5x. Devotion 100 -> Playback 0.8x.
        let tempo = 1.5 - ((devotionLevel / 100) * 0.7);
        if (tempo < 0.8) tempo = 0.8; 

        // 2. Scan for SFX keywords
        this.sfx_dictionary.forEach(mapping => {
            const matchFound = mapping.keywords.some(keyword => lowerText.includes(keyword));
            if (matchFound) {
                const sfx = this.tracks[mapping.track];
                if (sfx) {
                    // Reset and play
                    sfx.currentTime = 0;
                    sfx.playbackRate = tempo; 
                    sfx.volume = mapping.volume;
                    sfx.play().catch(e => console.log("SFX Playback failed", e));
                }
            }
        });

        // 3. Gag State / Breath Crossfading
        if (isGagged) {
            // Fade out the drone, fade in the heavy muffled breathing
            this.crossfade(this.tracks.bgm_drone, 0.1);
            this.tracks.loop_breath.playbackRate = tempo; // Fast panting if terrified!
            this.tracks.loop_breath.play().catch(e => {});
            this.crossfade(this.tracks.loop_breath, 0.6);
        } else {
            // Fade out breath, fade in drone
            this.crossfade(this.tracks.loop_breath, 0.0, () => this.tracks.loop_breath.pause());
            this.crossfade(this.tracks.bgm_drone, 0.4);
        }
    },

    // --- 5. SMOOTH CROSSFADING HELPER ---
    crossfade: function(audioObj, targetVolume, callback) {
        if (!audioObj) return;
        const step = targetVolume > audioObj.volume ? 0.05 : -0.05;
        
        const fadeInterval = setInterval(() => {
            let newVol = audioObj.volume + step;
            if ((step > 0 && newVol >= targetVolume) || (step < 0 && newVol <= targetVolume)) {
                audioObj.volume = targetVolume;
                clearInterval(fadeInterval);
                if (callback) callback();
            } else {
                audioObj.volume = newVol;
            }
        }, 100);
    }
};

// Initialize the audio engine when the file loads
window.OracleDB.audio.engine.init();
console.log("Oracle DB: oracle-audio-fx.js loaded. (Dynamic Soundscape Active)");
          
// ============================================================================
// ORACLE DATABASE: CORE - AUTO-IMAGE FETCHER
// Path: Oracle/core/oracle-auto-image.js
// Scale: DYNAMIC STATE-MATCHING ASSET LOADER
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.assets = {
    naked_only: [],
    naked_bound: [],
    naked_bound_gag: [],
    saree: [],
    saree_bound_gag: [],
    dupatta_veil: []
};

// --- 1. BACKGROUND ASSET PROBER ---
// Silently loads images from 1.jpg upwards into memory until it hits a missing file.
window.OracleDB.probeAssets = function() {
    const folders = Object.keys(window.OracleDB.assets);
    
    folders.forEach(folder => {
        let checkId = 1;
        let missCount = 0; // Allows for small gaps in naming (e.g., 1.jpg, 3.jpg)

        const checkNext = () => {
            if (checkId > 500 || missCount > 3) return; // Stop probing if too many misses

            const img = new Image();
            const path = `Oracle/assets/${folder}/${checkId}.jpg`;
            
            img.onload = () => {
                window.OracleDB.assets[folder].push(path);
                checkId++;
                missCount = 0; // Reset miss count on success
                checkNext();
            };
            img.onerror = () => {
                checkId++;
                missCount++;
                checkNext();
            };
            img.src = path;
        };
        checkNext();
    });
};

// Kick off the background probing immediately
window.OracleDB.probeAssets();

// --- 2. STATE-MATCHING LOGIC ---
// Reads the subject's variables and picks the correct image folder.
window.OracleDB.getAutoImage = function(sub) {
    if (!sub) return null;

    let category = "naked_only"; // Default fallback

    // Determine wardrobe state from text
    const attireText = (sub.attire || "").toLowerCase();
    const hasSaree = attireText.includes("saree") || attireText.includes("silk") || attireText.includes("cotton");
    const hasVeil = attireText.includes("drape") || attireText.includes("dupatta") || attireText.includes("pallu");

    // Decision Tree
    if (hasVeil && sub.isBound && sub.isGagged) {
        category = "dupatta_veil";
    } else if (hasSaree && sub.isBound && sub.isGagged) {
        category = "saree_bound_gag";
    } else if (hasSaree && !sub.isBound && !sub.isGagged) {
        category = "saree";
    } else if (!hasSaree && sub.isBound && sub.isGagged) {
        category = "naked_bound_gag";
    } else if (!hasSaree && sub.isBound && !sub.isGagged) {
        category = "naked_bound";
    } else if (!hasSaree && !sub.isBound && !sub.isGagged) {
        category = "naked_only";
    }

    const availableImages = window.OracleDB.assets[category];
    
    // Pick a random image from the matching category, if any have loaded
    if (availableImages && availableImages.length > 0) {
        return availableImages[Math.floor(Math.random() * availableImages.length)];
    }
    
    return null; // Return null if no images are in the folder yet
};

console.log("Oracle DB: oracle-auto-image.js loaded. (Background Prober Active)");
          
// ============================================================================
// ORACLE DATABASE: WORLD - THE CLOSET (Sarees, Drapes & Hidden Restraints)
// Path: Oracle/world/oracle-closet.js
// Scale: MASSIVE EXPANSION (Maharashtrian Gothic Core)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.world = window.OracleDB.world || {};

window.OracleDB.world.closet = {

    // --- 1. PUBLIC ATTIRE (The Illusion of Freedom) ---
    public_sarees: [
        "a traditional 9-yard Nauvari saree in deep Kashta style, its thick folds expertly hiding the heavy ropes binding her thighs",
        "a rich Paithani silk saree, the gold Zari border brushing against her tightly bound ankles as she takes short, restricted steps",
        "a heavy cotton Narayan Peth saree, draped modestly but failing to conceal the rigid 'High Crown' of the gag beneath her pallu",
        "a vibrant Irkal saree, the tight drape serving only to press the hidden chest harness deeper into her skin"
    ],

    // --- 2. PRIVATE ATTIRE (The Reality of the Wada) ---
    private_state: [
        "entirely stripped of her saree, her full-bodied figure wearing nothing but the heavy, unyielding jute ropes",
        "naked except for her traditional Marathi jewelry, the gold contrasting sharply with the brutal coir bindings",
        "wearing only a tight, sweat-drenched Kanchuki (traditional blouse) that barely contains her heaving chest against the harness",
        "stripped down to the bare minimum, her soft flesh swelling around the tight, cutting lines of the permanent crotch-rope"
    ],

    // --- 3. PUNISHMENT DRAPES (Public Humiliation) ---
    punishment_drapes: [
        "forced into the 'Single-Drape'—a singular, sheer layer of wet silk wrapped over her heavy ropes, leaving absolutely nothing to the imagination",
        "wearing the 'Leashed Pallu', where the end of her saree is tied directly to her gag, forcing her to bow her head constantly to keep herself covered",
        "stripped of her blouse in the courtyard, her bare back and chest harness exposed to the unforgiving sun and the eyes of the household",
        "draped in a coarse, humiliating sackcloth that chafes horribly against her already raw friction burns"
    ],

    // --- 4. RESTRAINT-CLOTHING PHYSICS ---
    fabric_physics: [
        "Because her wrists are tethered to the crotch-rope, every attempt to adjust her slipping saree sends a sharp, punishing pull between her legs.",
        "The heavy silk of her dupatta catches on the coarse jute knots, threatening to pull her veil down and expose her gagged face.",
        "Sweat causes the thin fabric of her blouse to turn translucent, highlighting the dark, criss-crossing lines of the chest harness beneath.",
        "The rigid tension of her back-bindings completely ruins the natural fall of her pleats, making her walk stiff and unnatural."
    ],

    // --- 5. ADORNMENTS (The weight of tradition) ---
    adornments: [
        "Her heavy gold 'Kolhapuri Saaj' necklace presses painfully into her collarbone under the tension of the ropes.",
        "Dozens of green glass bangles (Chooda) clink frantically—the only sound she can make to signal her distress.",
        "Her traditional 'Nath' (nose ring) is pressed flat against her cheek by the sheer, unyielding pressure of the Otm cloth.",
        "Thick silver 'Payals' (anklets) ring out with every short, tethered step she takes, auditing her movements perfectly."
    ],
    
    sarees: {
        fabrics: [
            "a heavy, gold-threaded Kanjeevaram silk",
            "a delicate, translucent Chiffon that offers no warmth",
            "a crisp, stiff Bengal cotton (Tant)",
            "an opulent Banarasi brocade, heavy with zari work",
            "a simple, faded synthetic daily-wear print"
        ],
        drapes: [
            "draped in the traditional Nivi style, neatly pleated at the waist",
            "worn in the Bengali Atpoure style, the pallu draped over both shoulders",
            "tied tightly in the Marathi Nauvari (nine-yard) style, resembling a warrior's dhoti",
            "wrapped in a hasty, loose Gujarati Seedha Palla drape"
        ]
    },
    other_attire: [
        "a vibrant Punjabi Patiala suit with a heavily embroidered Phulkari dupatta",
        "a deep red bridal Lehenga, weighing nearly ten kilograms with crystal work",
        "a modest cotton Kurti and leggings, drenched in nervous sweat",
        "a modern Indo-Western fusion gown that restricts her stride"
    ],
    fabric_physics: [
        "the safety pins holding her pallu snap under the tension, letting the silk cascade down",
        "the heavy pleats of her skirt tangle around her ankles, tripping her up",
        "the tight cut of her tailored blouse restricts her breathing as her arms are pulled back",
        "her long, trailing dupatta is twisted ruthlessly and used against her",
        "the crisp cotton rumples and stains with dust, ruining its pristine purity"
    ]
};
// ============================================================================
// ORACLE CORE ENGINE (Portal, Archive Fetcher, & Tribute Receiver)
// ============================================================================

if (typeof window !== 'undefined' && typeof document !== 'undefined') {

    window.OracleDB = window.OracleDB || {};

    document.addEventListener("DOMContentLoaded", async () => {
        const promptBox = document.getElementById("prompt-box");
        const sendBtn = document.getElementById("send-btn");
        const chatLog = document.getElementById("chat-log");
        const chatContainer = document.getElementById("chat-container");
        
        const attachBtn = document.getElementById("attach-btn");
        const fileUpload = document.getElementById("oracle-file-upload");
        let pendingImageBase64 = null;
        let pendingImageMime = null;

        // --- PERCHANCE PORTAL BUTTONS ---
        const modeButtons = document.querySelectorAll(".mode-btn");
        modeButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                const target = e.currentTarget || e.target;
                const mode = target.getAttribute("data-mode");
                
                if (mode === "rp") {
                    window.open('https://perchance.org/netherking-rp-oracle', '_blank');
                    commitToChatLog('system', `⚔️ <strong>ROLEPLAY PORTAL OPENED</strong><br>Return here to paste and save your generated RP.`);
                } else if (mode === "image") {
                    // LINK UPDATED HERE
                    window.open('https://perchance.org/image-generator-professional', '_blank');
                    commitToChatLog('system', `👁️ <strong>IMAGE PORTAL OPENED</strong><br>Download your generated vision, then use the 📎 icon below to upload it here.`);
                } else {
                    window.open('https://perchance.org/netherking-story-oracle', '_blank');
                    commitToChatLog('system', `📖 <strong>STORY PORTAL OPENED</strong><br>Copy your generated story and paste it below to save it as a Relic.`);
                }
            });
        });

        // --- RUNIC DECRYPTION VISUAL FX ---
        const occult = ["∆", "‡", "Ω", "⚚", "⊗", "ψ"];
        function decrypt(el) {
            const finalStr = el.getAttribute("data-text"); 
            if (!finalStr) return;
            let iter = 0;
            const interval = setInterval(() => {
                el.innerText = finalStr.split("").map((char, idx) => {
                    if (idx < iter) return finalStr[idx];
                    if (char === " ") return " "; 
                    return occult[Math.floor(Math.random() * occult.length)];
                }).join("");
                if (iter >= finalStr.length) clearInterval(interval); 
                iter += 1/3;
            }, 35);
        }
        const mainTitle = document.getElementById("main-title"); 
        if (mainTitle) decrypt(mainTitle);

        // --- SESSION & HISTORY MANAGEMENT ---
        let chatHistory = JSON.parse(localStorage.getItem("oracle-chat-history")) || [];

        // --- IMAGE COMPRESSION HELPER (For Uploads) ---
        async function compressImage(file) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const MAX_WIDTH = 800; 
                        if (img.width > MAX_WIDTH) {
                            const scaleSize = MAX_WIDTH / img.width;
                            canvas.width = MAX_WIDTH;
                            canvas.height = img.height * scaleSize;
                        } else {
                            canvas.width = img.width;
                            canvas.height = img.height;
                        }
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        resolve(canvas.toDataURL('image/jpeg', 0.8));
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        // --- ATTACHMENT LOGIC ---
        if (attachBtn && fileUpload) {
            attachBtn.addEventListener("click", () => fileUpload.click());
            fileUpload.addEventListener("change", async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                
                if (file.size > 4 * 1024 * 1024) {
                    alert("File is too large. Max size is 4MB.");
                    return;
                }

                attachBtn.style.color = "#000";
                attachBtn.style.background = "var(--accent-gold)";
                attachBtn.innerText = "⏳";
                
                pendingImageMime = 'image/jpeg';
                pendingImageBase64 = await compressImage(file);
                
                attachBtn.innerText = "✅";
                setTimeout(() => { 
                    attachBtn.innerText = "📎"; 
                    attachBtn.style.background = "#111";
                    attachBtn.style.color = "var(--accent-gold)";
                }, 2000);
            });
        }

        // --- TELEGRAM TRANSMITTER ---
        async function transmitToNetherking(msgObj, buttonEl) {
            buttonEl.innerText = "⏳";
            buttonEl.disabled = true;
            
            const userSignet = localStorage.getItem("user-signet") || "Unknown Soul";
            const payload = {
                type: 'oracle_submission',
                text: `[FROM ORACLE CHAT - User: ${userSignet}]\n\n${msgObj.rawText || "Attached Vision"}`,
                fileData: msgObj.imageBase64 || null,
                fileType: msgObj.imageBase64 ? 'image/jpeg' : null
            };

            try {
                const response = await fetch('/api/telegram', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                if (!response.ok) throw new Error("Failed");
                
                buttonEl.innerText = "✅ SENT";
                buttonEl.style.color = "#4CAF50";
            } catch (err) {
                buttonEl.innerText = "❌ ERR";
                buttonEl.style.color = "var(--blood-red)";
                console.error("Transmission error:", err);
            }
        }

        // --- RENDER CHAT & RELICS ---
        function renderHistory() {
            if (!chatLog) return;
            chatLog.innerHTML = "";
            chatHistory.forEach((msg, index) => {
                const bubble = document.createElement("div");
                bubble.className = `chat-bubble ${msg.sender}-bubble`;
                bubble.style.position = "relative";
                
                let contentHTML = "";
                if (msg.imageBase64) {
                    contentHTML += `<img src="${msg.imageBase64}" style="width:100%; border:1px solid #ff3333; border-radius:4px; margin-bottom:8px;"><br>`;
                }
                contentHTML += msg.text;
                bubble.innerHTML = contentHTML;

                // Action Buttons (Save to Oracle & Send to Telegram)
                if (msg.sender === 'user' || msg.sender === 'oracle') {
                    const btnContainer = document.createElement("div");
                    btnContainer.style.position = "absolute";
                    btnContainer.style.top = "5px";
                    btnContainer.style.right = "5px";
                    btnContainer.style.display = "flex";
                    btnContainer.style.gap = "5px";

                    // Save Relic Button
                    if (!msg.saved) {
                        const saveBtn = document.createElement("button");
                        saveBtn.innerHTML = "💾";
                        saveBtn.title = "Save as Relic";
                        saveBtn.style.background = "transparent";
                        saveBtn.style.border = "none";
                        saveBtn.style.cursor = "pointer";
                        saveBtn.style.filter = "grayscale(100%)";
                        saveBtn.style.opacity = "0.4";
                        
                        saveBtn.addEventListener("mouseenter", () => { saveBtn.style.opacity = "1"; saveBtn.style.filter = "none"; });
                        saveBtn.addEventListener("mouseleave", () => { saveBtn.style.opacity = "0.4"; saveBtn.style.filter = "grayscale(100%)"; });
                        
                        saveBtn.addEventListener("click", () => {
                            chatHistory[index].saved = true;
                            localStorage.setItem("oracle-chat-history", JSON.stringify(chatHistory));
                            renderHistory();
                            renderRelics();
                        });
                        btnContainer.appendChild(saveBtn);
                    } else {
                        const badge = document.createElement("span");
                        badge.innerHTML = "🌟";
                        badge.title = "Bound to Relics";
                        badge.style.fontSize = "0.8rem";
                        btnContainer.appendChild(badge);
                    }

                    // Transmit Button
                    const transmitBtn = document.createElement("button");
                    transmitBtn.innerHTML = "📤";
                    transmitBtn.title = "Transmit to Netherking";
                    transmitBtn.style.background = "transparent";
                    transmitBtn.style.border = "none";
                    transmitBtn.style.cursor = "pointer";
                    transmitBtn.style.opacity = "0.6";
                    
                    transmitBtn.addEventListener("mouseenter", () => transmitBtn.style.opacity = "1");
                    transmitBtn.addEventListener("mouseleave", () => transmitBtn.style.opacity = "0.6");
                    
                    transmitBtn.addEventListener("click", () => transmitToNetherking(msg, transmitBtn));
                    btnContainer.appendChild(transmitBtn);

                    bubble.appendChild(btnContainer);
                }

                chatLog.appendChild(bubble);
            });
            if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        function renderRelics() {
            const relicsList = document.getElementById("relics-list");
            if (!relicsList) return;
            relicsList.innerHTML = "";
            const saved = chatHistory.filter(m => m.saved);
            
            if (saved.length === 0) {
                relicsList.innerHTML = `<p style="color:#555; padding:10px; font-size:0.8rem;">No relics preserved yet.</p>`;
                return;
            }
            
            saved.forEach((msg, i) => {
                const item = document.createElement("div");
                item.className = "relic-item";
                item.style.padding = "10px";
                item.style.marginBottom = "8px";
                item.style.border = "1px solid #333";
                item.style.background = "#0a0a0a";
                item.style.borderRadius = "4px";
                
                let snippet = msg.text.substring(0, 60) + (msg.text.length > 60 ? "..." : "");
                if (msg.imageBase64) {
                    snippet = `<img src="${msg.imageBase64}" style="width:100%; border:1px solid #555; border-radius:4px; margin-bottom:5px;">` + snippet;
                }
                
                item.innerHTML = `<div style="color:#d4af37; font-size:0.75rem; margin-bottom:5px; font-family:var(--font-heading);">[Relic #${i+1}]</div>
                                  <div style="font-size:0.85rem; color:#ddd; word-wrap:break-word;">${snippet}</div>
                                  <button class="remove-relic-btn" style="margin-top:8px; background:#222; color:#ff3333; border:1px solid #444; padding:4px 8px; font-size:0.7rem; cursor:pointer; border-radius:3px;">Unbind Relic</button>`;
                
                item.querySelector(".remove-relic-btn").addEventListener("click", () => {
                    const targetIndex = chatHistory.findIndex(m => m === msg);
                    if (targetIndex > -1) {
                        chatHistory[targetIndex].saved = false;
                        localStorage.setItem("oracle-chat-history", JSON.stringify(chatHistory));
                        renderHistory();
                        renderRelics();
                    }
                });

                relicsList.appendChild(item);
            });
        }

        function commitToChatLog(sender, text, isSaved = false, base64 = null, rawText = "") {
            chatHistory.push({ sender: sender, text: text, saved: isSaved, imageBase64: base64, rawText: rawText });
            if (chatHistory.length > 200) chatHistory.shift(); 
            localStorage.setItem("oracle-chat-history", JSON.stringify(chatHistory));
            renderHistory();
            renderRelics();
        }

        // --- INPUT PROCESSING (Archive Fetching vs Submissions) ---
        function processInput() {
            if (!promptBox) return;
            const rawQuery = promptBox.value.trim();
            
            if (!rawQuery && !pendingImageBase64) return;

            if (rawQuery.toLowerCase() === "clear") { 
                chatHistory = []; 
                localStorage.removeItem("oracle-chat-history"); 
                renderHistory(); 
                renderRelics(); 
                promptBox.value = "";
                return; 
            }
            
            const userSignet = localStorage.getItem("user-signet") || "Unknown Soul";

            // 1. Check if it's an Archive Fetch Command (e.g., "otm 1", "tape 5")
            const archiveMatch = rawQuery.match(/^(otm|cleave|tape|other)\s+(\d+)$/i);
            
            if (archiveMatch && !pendingImageBase64) {
                // It is a fetch command
                const folder = archiveMatch[1].charAt(0).toUpperCase() + archiveMatch[1].slice(1).toLowerCase();
                const num = archiveMatch[2];
                const imgSrc = `gallery/${folder}/${num}.jpg`;
                
                commitToChatLog('user', `<strong>${userSignet}:</strong> ${rawQuery}`);
                
                // Simulate Archive Pull
                setTimeout(() => {
                    const responseHTML = `<img src="${imgSrc}" onerror="this.src='https://via.placeholder.com/400x500/111/ff3333?text=Soul+Not+Found'" style="width:100%; border:1px solid #ff3333; border-radius:4px; margin-bottom:8px;"><br><em>Archive Retrieved: ${folder} - Soul ${num}</em>`;
                    commitToChatLog('oracle', responseHTML, false, null, `Archive Pulled: ${folder} ${num}`);
                }, 500);

            } else {
                // 2. Standard Content Submission (Text or Perchance Image)
                let displayHTML = `<strong>${userSignet}:</strong> ${rawQuery.replace(/\n/g, "<br>")}`;
                commitToChatLog('user', displayHTML, false, pendingImageBase64, rawQuery);
            }
            
            // Reset Input
            promptBox.value = "";
            promptBox.style.height = "auto";
            pendingImageBase64 = null;
            pendingImageMime = null;
            if (fileUpload) fileUpload.value = "";
        }

        if (sendBtn) sendBtn.addEventListener("click", processInput);
        if (promptBox) {
            promptBox.addEventListener("input", function() { 
                this.style.height = "auto"; 
                this.style.height = (this.scrollHeight) + "px"; 
            });
            promptBox.addEventListener("keydown", (e) => { 
                if (e.key === "Enter" && !e.shiftKey) { 
                    e.preventDefault(); 
                    processInput(); 
                }
            });
        }
        
        // Initial setup info bubble
        if (chatHistory.length === 0) {
            commitToChatLog('system', `<strong>THE PORTAL IS OPEN</strong><br><br>• Click the portals above to visit the Perchance Generators.<br>• Bring your results here to save them as Relics (💾).<br>• Transmit them directly to the Netherking (📤).<br>• Or fetch archives directly by typing commands like <code>otm 1</code> or <code>tape 5</code>.`);
        } else {
            renderHistory();
            renderRelics(); 
        }
    });
            }
            
// ============================================================================
// ORACLE DATABASE: EVENTS - THE 1k BRANCHING PLOT FACTORY
// Path: Oracle/events/oracle-events.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.events = window.OracleDB.events || {};

window.OracleDB.events.plots = [
    {
        theme: "The Broken Bangle Audit",
        steps: [
            { text: "Morning in the Wada. {name} is called for the mandatory Chooda Pariksha. The green glass on her wrists catches the light." },
            { text: "The Kaki roughly inspects her wrists. A single shard of green glass falls. Evidence of a struggle discovered." },
            { text: "As punishment, the Jute is tightened ruthlessly. Her Nauvari saree pleats are pinned to her leg-tethers." },
            { text: "The Otm cloth is applied with double-knots. Her authority in the household is silenced." },
            { text: "{name} is left as a 'Sentinel' until sunset, her mind racing with unspoken curses." }
        ]
    },
    {
        theme: "The Pev Isolation Ritual",
        steps: [
            { text: "The Matriarch has ordered a 'Reset.' {name} is stripped of her status." },
            { text: "She is forced down into the dark Pev (cellar). Rough Jute bites into her full-bodied figure." },
            { text: "The heavy gag is locked into place. The dusty air becomes the only thing she can breathe." },
            { text: "The trapdoor slams shut. Hours of absolute, muffled darkness await her. She 'drinks the silence'." }
        ]
    }
    // You can add the rest of your plots back here!
];

window.OracleDB.events.generateStorySlides = function(subject) {
    const db = window.OracleDB;
    const plot = db.events.plots[Math.floor(Math.random() * db.events.plots.length)];
    
    return plot.steps.map((step, index) => {
        // NO MORE LOCAL IMAGE FETCHING. JUST TEXT FOR THE AI BRIDGE!
        return {
            text: `<strong style="color:var(--accent-gold);">${plot.theme}</strong> (Part ${index + 1})<br><br>${step.text.replace("{name}", subject.name)}`
        };
    });
};
window.OracleDB = window.OracleDB || {};
window.OracleDB.fallbacks = {
    names: ["Ananya", "Saraswati", "Meera", "Lata", "Neha", "Varsha", "Kavita", "Leela", "Gita"],
    archetypes: ["The Captive", "The Disgraced Matriarch", "The Defiant Daughter"],
    locations: ["a dusty, abandoned Haveli", "a dimly lit Chawl corridor", "a quiet temple sanctum", "the Wada cellar"],
    attire: ["a torn cotton Kurti", "a heavy silk saree", "the Single-Drape punishment silk"],
    gags: ["a heavy Otm cloth", "thick layers of industrial tape", "a saliva-soaked black rumal"]
],
    
    names: ["Aarohi", "Kavya", "A Wanderer", "Simran", "Meenakshi"],
    archetypes: ["The Captive", "The Lost Daughter", "The Stubborn Heir"],
    locations: ["a dusty, abandoned Haveli", "a dimly lit Chawl corridor", "a quiet temple sanctum"],
    attire: ["a torn cotton Kurti", "a heavy silk saree", "a faded Salwar Kameez"],
    gags: ["a heavy silk rumal", "thick layers of industrial tape", "a tight cloth gag"]
};

console.log("Oracle Fallback Systems armed.");
// ============================================================================
// ORACLE DATABASE: THE VAULT - GAGS, RITUALS & CRYPTOGRAPHY
// Path: Oracle/vault/oracle-gags.js
// Scale: MASSIVE EXPANSION (Maharashtrian / Subcontinent Core)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.vault = window.OracleDB.vault || {};

window.OracleDB.vault.gags = {
    
    // --- 1. CORE MATERIALS ---
    materials: [
        "a heavy, jet-black Otm cloth, saturated and warm from previous use",
        "a traditional cotton Gamcha, rough and highly abrasive against the lips",
        "a heavy silk saree pallu, folded multiple times into an unyielding block",
        "a thick wad of industrial duct tape, silver and ruthlessly sticky",
        "a stiff leather muzzle, originally meant for village livestock",
        "a tightly rolled Khadi rumal (handkerchief) that tastes of dust and bitter neem",
        "her own heavily embroidered Dupatta, bunched up and shoved mercilessly past her teeth"
    ],

    // --- 2. RITUALS OF SILENCING & GAG TRANSFER ---
    application_rituals: [
        "She is forced to 'drink the silence' as the warm, saliva-soaked gag of her captor is transferred directly into her mouth.",
        "The cloth is pulled punishingly tight over her mouth and knotted directly above her heavy Ambada (hair bun), creating the distinct 'High Crown' silhouette.",
        "A fresh, pitch-black cloth is immediately applied, plunging her instantly into a suffocating internal monologue.",
        "The fabric is crushed flat against her teeth, pulling the corners of her mouth back into a permanent, strained grimace.",
        "The heavy knot is secured at the nape of her neck, tangling painfully in her oiled hair."
    ],

    // --- 3. PUBLIC VISUAL CRYPTOGRAPHY (When hidden under a Saree/Dupatta veil) ---
    visual_tells_public: [
        "The 'Flat Shelf': Her lips are crushed perfectly flat under the silk veil, lacking the natural pout and valley of an unbound mouth.",
        "Nath Stasis: Her traditional gold nose ring remains terrifyingly unmoving, trapped at a harsh 45-degree angle by the hidden cloth.",
        "The Shadow Breath Test: The heavy fabric of her veil pulses with a frantic, forced nasal rhythm instead of natural breaths.",
        "The Fabric Anchor: She seems to be biting the inner hem of her veil, but it is actually the hidden gag catching on the silk.",
        "The Temple Step Contrast: As she walks down the stone steps, the rigid, rectangular bridge of the hidden cloth flashes clearly against the wind-blown dupatta.",
        "The Hollow Cheek Shadow: The tight Otm binding pulls her cheeks inward, creating deep, unnatural shadows visible even through the sheer fabric.",
        "The Vibhuti Clue: A faint smudge of holy ash on her veil remains perfectly undisturbed because she cannot exhale through her mouth.",
        "Muffled Haggling: When the vendor speaks to her, she only responds with sharp, rhythmic nods, the heavy clink of her bangles acting as her only voice."
    ],

    // --- 4. PRIVATE VISUAL TELLS (Naked / Unveiled in the Wada/Haveli) ---
    visual_tells_private: [
        "A thick, desperate sheen of saliva builds up darkly against the black fabric of the gag.",
        "Her nostrils flare rhythmically, fighting desperately to pull oxygen through the heavy, humid air of the closed room.",
        "She locks eyes with a 'Jaw-Lock Stare', her facial muscles trembling from the agonizing pressure of the knot.",
        "The traditional Alta dye on her feet is smeared, betraying her earlier, useless struggles against the floor.",
        "The sheer tightness of the bind forces her teeth to grind audibly against the thick cloth.",
        "Her heavy Kundan earrings slap violently against her cheeks as she shakes her head in a frantic, silent denial.",
        "A single, dark drop of sweat rolls down the bridge of her nose, soaking into the top edge of the black fabric."
    ],

    // --- 5. PSYCHOLOGICAL & AUDITORY IMPACT ---
    impact_states: [
        "Her dialogue instantly shifts into a frantic, thousand-word internal Marathi monologue, trapped entirely within her own head.",
        "Vibrating, guttural hums of pure, unadulterated fury echo through the heavy cloth.",
        "She tries to scream out a desperate 'Vasta' (plea), but it emerges as a totally unintelligible, muffled groan.",
        "The absolute Equality of Silence takes over; despite her high status in the Wada, she is now just as helpless as a servant.",
        "Her mind races, realizing that the 'Eye-Sync' (double-blink) is now her only remaining method of communication."
    ]
};

console.log("Oracle DB: oracle-gags.js loaded. (Cryptography Matrix Active)");
        
/window.OracleDB = window.OracleDB || {};
window.OracleDB.core = window.OracleDB.core || {};
window.OracleDB.core.global_state = {
    epochs: [
        { era: "Pre-Independence (1930s)", vibe: "Tense, colonial oppression, secret rebellions hidden in Haveli basements" },
        { era: "Post-Partition (1950s)", vibe: "Trauma, rebuilding, scarcity, intense focus on family survival" },
        { era: "The Emergency (1970s)", vibe: "Paranoia, police raids, forced sterilizations, absolute state control" },
        { era: "Liberalization (1990s)", vibe: "Cultural clash, cable TV arriving, conservative backlash against modernism" },
        { era: "Modern Digital (2020s)", vibe: "Hyper-connected, surveillance state, WhatsApp gossip spreading like wildfire" }
    ],
    national_moods: [
        "Jubilant but chaotic (Approaching a major election)",
        "Tense and polarized (Recent communal riots in the neighboring district)",
        "Apathetic and exhausted (Peak summer, massive inflation)",
        "Suspicious and hyper-conservative (A recent local scandal has elders on high alert)"
    ],
    epochs: [
        { era: "Pre-Independence (1930s)", vibe: "Tense, colonial oppression, secret rebellions hidden in Haveli basements", risk_level: "Lethal" },
        { era: "Post-Partition (1950s)", vibe: "Trauma, rebuilding, scarcity, intense focus on family survival", risk_level: "High" },
        { era: "The Emergency (1970s)", vibe: "Paranoia, police raids, forced sterilizations, absolute state control", risk_level: "Extreme" },
        { era: "Liberalization (1990s)", vibe: "Cultural clash, cable TV arriving, conservative backlash against modernism", risk_level: "Moderate" },
        { era: "Modern Digital (2020s)", vibe: "Hyper-connected, surveillance state, WhatsApp gossip spreading like wildfire", risk_level: "Socially Lethal" }
    ],
    national_moods: [
        "Jubilant but chaotic (Approaching a major election)",
        "Tense and polarized (Recent communal riots in the neighboring district)",
        "Apathetic and exhausted (Peak summer, massive inflation)",
        "Festive and forgiving (Diwali/Eid bonus season)",
        "Suspicious and hyper-conservative (A recent local scandal has elders on high alert)"
    ],
    gdp_economy_states: {
        upper_class: "Generational wealth shielding them from consequences; capable of bribing local police entirely.",
        middle_class: "Hyper-focused on saving face; a single scandal will destroy three generations of reputation.",
        lower_class: "Survival mode; the law is a tool of oppression, and justice is bought."
    },
    ruling_party_vibes: [
        "Orthodox/Right-Wing: Moral policing is active. Unmarried couples are harassed. Traditional attire is mandated.",
        "Bureaucratic/Centrist: Red tape rules everything. Corruption is quiet but absolute.",
        "Feudal/Regional: The local Zamindar or MLA's word is law, superseding any official police presence."
    ]
};

console.log("Oracle DB: oracle-global-state.js loaded.")
// ============================================================================
// ORACLE DATABASE: UI - THE GRIMOIRE & PRE-SPAWN ENGINE
// Path: Oracle/ui/oracle-grimoire.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.ui = window.OracleDB.ui || {};

window.OracleDB.ui.grimoire = {
    init: function() {
        this.injectHTML();
        this.bindEvents();
    },

    injectHTML: function() {
        const uiHTML = `
            <div id="wada-spawn-modal" class="oracle-modal hidden">
                <div class="oracle-modal-content">
                    <h2 style="color: var(--blood-red); font-family: var(--font-heading); text-align: center; margin-top: 0;">SUMMON SUBJECT</h2>
                    <p style="text-align: center; color: #aaa; font-size: 0.85rem; margin-bottom: 20px;">Define the captive before beginning Roleplay.</p>
                    
                    <div class="form-group">
                        <label>Household Origin:</label>
                        <select id="spawn-house">
                            <option value="random">Random Household</option>
                            <option value="house_1">House 1 (The Wada Matriarchs)</option>
                            <option value="house_2">House 2 (The Sarpanch Haven)</option>
                            <option value="house_3">House 3 (The Weavers' Pit)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Physique & Varna:</label>
                        <select id="spawn-figure">
                            <option value="random">Random Generation</option>
                            <option value="heavy_dusky">Heavy, Voluptuous (Dusky Skin)</option>
                            <option value="athletic_wheat">Athletic, Rural Laborer (Wheatish)</option>
                            <option value="petite_pale">Petite, Sheltered (Pale/Golden)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Initial Attire:</label>
                        <select id="spawn-saree">
                            <option value="random">Random Generation</option>
                            <option value="nauvari_red">Deep Red Nauvari Saree</option>
                            <option value="paithani_green">Green Paithani Silk</option>
                            <option value="naked">Stripped Naked (Wada Reality)</option>
                        </select>
                    </div>

                    <button id="btn-initiate-spawn" class="occult-btn" style="width: 100%; padding: 12px; background: var(--blood-red); color: white; border: none; font-weight: bold; cursor: pointer; border-radius: 4px;">BIND TO REALM</button>
                </div>
            </div>

            <div id="grimoire-sidebar">
                <div class="sidebar-header">
                    <h3 style="margin: 0; color: var(--accent-gold); font-family: var(--font-heading);">THE GRIMOIRE</h3>
                    <button id="close-grimoire" class="close-btn">✕</button>
                </div>
                <div class="sidebar-content" id="grimoire-content">
                    <p style="color: #666; text-align:center;">No subject currently bound.</p>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', uiHTML);
    },

    bindEvents: function() {
        const sidebar = document.getElementById("grimoire-sidebar");
        const openBtn = document.getElementById("open-grimoire");
        
        if(openBtn) {
            openBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                this.updateGrimoire();
                sidebar.classList.add("open");
            });
        }
        
        document.getElementById("close-grimoire").addEventListener("click", () => {
            sidebar.classList.remove("open");
        });

        document.getElementById("btn-initiate-spawn").addEventListener("click", () => {
            this.executeSpawn();
        });

        // Click outside to close Grimoire on mobile
        document.body.addEventListener("click", (e) => {
            if (sidebar.classList.contains("open") && !sidebar.contains(e.target) && e.target.id !== "open-grimoire") {
                sidebar.classList.remove("open");
            }
        });
    },

    updateGrimoire: function() {
        const content = document.getElementById("grimoire-content");
        const sub = window.currentSubject;
        const ledger = window.WadaLedger;

        if (!sub) {
            content.innerHTML = `<p style='color:#666; text-align:center;'>Toggle RP mode to bind a subject.</p>`;
            return;
        }

        content.innerHTML = `
            <div class="grimoire-card">
                <h4 style="color: var(--accent-gold); margin: 0 0 5px 0; font-family: var(--font-heading);">${sub.name}</h4>
                <p style="font-size: 0.85rem; color: #aaa; margin: 0 0 15px 0;">${sub.house}</p>
                
                <div class="meter-container" style="margin-bottom: 10px;">
                    <label style="font-size: 0.75rem; color: #ccc;">Stamina (${sub.stamina}%)</label>
                    <div class="meter-bar"><div class="meter-fill" style="width: ${sub.stamina}%; background: #4a90e2;"></div></div>
                </div>
                
                <div class="meter-container">
                    <label style="font-size: 0.75rem; color: #ccc;">Devotion (${sub.devotion}%)</label>
                    <div class="meter-bar"><div class="meter-fill" style="width: ${sub.devotion}%; background: var(--blood-red);"></div></div>
                </div>

                <div class="status-tags">
                    <span class="tag" style="border-color: ${sub.isBound ? 'var(--blood-red)' : '#444'}; color: ${sub.isBound ? 'var(--blood-red)' : '#666'};">BOUND</span>
                    <span class="tag" style="border-color: ${sub.isGagged ? 'var(--blood-red)' : '#444'}; color: ${sub.isGagged ? 'var(--blood-red)' : '#666'};">GAGGED</span>
                </div>
            </div>

            <div class="grimoire-card" style="margin-top: 15px;">
                <h4 style="color: var(--accent-gold); margin: 0 0 10px 0; font-family: var(--font-heading);">WADA LEDGER</h4>
                <ul style="list-style:none; padding:0; margin:0; font-size: 0.85rem; color:#ccc;">
                    <li style="margin-bottom:5px;">Jute Ropes: <span style="float:right; color:white;">${ledger.jute_ropes}</span></li>
                    <li style="margin-bottom:5px;">Silk Cords: <span style="float:right; color:white;">${ledger.silk_ropes}</span></li>
                    <li style="margin-bottom:5px;">Otm Cloths: <span style="float:right; color:white;">${ledger.cloth_gags}</span></li>
                    <li>Neem Bits: <span style="float:right; color:white;">${ledger.neem_bits}</span></li>
                </ul>
            </div>
        `;
    },

    openSpawner: function(callback) {
        this.spawnCallback = callback;
        document.getElementById("wada-spawn-modal").classList.remove("hidden");
    },

    executeSpawn: function() {
        window.OracleDB.spawnPrefs = {
            house: document.getElementById("spawn-house").value === "random" ? null : document.getElementById("spawn-house").value,
            figure: document.getElementById("spawn-figure").value === "random" ? null : document.getElementById("spawn-figure").value,
            attire: document.getElementById("spawn-saree").value === "random" ? null : document.getElementById("spawn-saree").value
        };

        document.getElementById("wada-spawn-modal").classList.add("hidden");
        
        if (this.spawnCallback) {
            this.spawnCallback();
            this.spawnCallback = null;
        } else if (window.OracleDB.core && window.OracleDB.core.generateSubjectProfile) {
            window.OracleDB.core.generateSubjectProfile();
            this.updateGrimoire();
        }
    }
};

window.OracleDB.ui.grimoire.init();
window.OracleDB = window.OracleDB || {};
window.OracleDB.core = window.OracleDB.core || {};
window.OracleDB.core.karma = {
    karmic_states: [
        { type: "Sanchita (Accumulated)", effect: "A sudden, inexplicable wave of bad luck. The consequences of past generations catching up to her." },
        { type: "Prarabdha (Fated)", effect: "The current suffering feels completely inescapable, as if written in her destiny by Brahma himself." },
        { type: "Agami (Future)", effect: "Every struggle she makes right now is actively digging her grave deeper for tomorrow." }
    ],
    paap_punya_meters: [
        "Paap (Sin) Overflowing: The universe actively works against her. Ropes tighten on their own, gags slip deeper, pleas are ignored.",
        "Punya (Virtue) Shield: A momentary stroke of luck. A guard looks away, a knot loosens slightly, a passerby almost notices."
    ],

    alignments: {
        dharma_compliant: "Acting strictly within societal and familial expectations, even if it causes personal suffering.",
        adharma_rebellious: "Breaking taboos, causing public scandal, rejecting the elders' commands.",
        svadharma_conflicted: "Torn between personal duty and societal pressure."
    },
    karmic_states: [
        { type: "Sanchita (Accumulated)", effect: "A sudden, inexplicable wave of bad luck. The consequences of past generations catching up to her." },
        { type: "Prarabdha (Fated)", effect: "The current suffering feels completely inescapable, as if written in her destiny by Brahma himself." },
        { type: "Agami (Future)", effect: "Every struggle she makes right now is actively digging her grave deeper for tomorrow." }
    ],
    paap_punya_meters: [
        "Paap (Sin) Overflowing: The universe actively works against her. Ropes tighten on their own, gags slip deeper, pleas are ignored.",
        "Punya (Virtue) Shield: A momentary stroke of luck. A guard looks away, a knot loosens slightly, a passerby almost notices.",
        "Karmic Void: Total isolation. The gods have turned their backs. She is entirely on her own."
    ],
    unseen_consequences: [
        "The ancestral spirits (Pitrus) are watching, their disappointment manifesting as a cold draft in the hot room.",
        "A stray black dog howls outside, a universal omen of incoming disaster.",
        "A temple bell rings abruptly in the distance, a sharp reminder of the purity she is losing."
    ]
};

console.log("Oracle DB: oracle-karma-engine.js loaded.");
// ============================================================================
// ORACLE DATABASE: IDENTITY - HOUSEHOLDS, KINSHIP & DEVOTION BONDS
// Path: Oracle/identity/oracle-kinship.js
// Scale: MASSIVE EXPANSION (Maharashtrian Gothic Core)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.kinship = {

    // --- 1. THE DEMOGRAPHICS (The 10 Households) ---
    households: [
        "House 1 (The Wada): Home to Ananya, the strict MIL Saraswati, and the observant sister Neha. A place of deep, old power.",
        "House 2 (The Sarpanch): Governed by Varsha and her daughters-in-law. Political weight means nothing against the ropes.",
        "House 3 (The Weavers): Leela and Kavita's domain, where the very ropes used to bind the village are spun.",
        "House 7 (The Devotees): Bhavna and Tara's household, where submission to the bindings is treated as a divine ritual.",
        "House 10 (The Outsiders): Sneha and Zara, struggling to adapt to the brutal, inescapable traditions of the village."
    ],

    // --- 2. THE EQUALITY OF SILENCE (Power Dynamics) ---
    power_dynamics: [
        "Despite being the Matriarch, she is subjected to the exact same brutal bindings as the youngest daughter-in-law.",
        "There is no ultimate authority here; the ropes are the true masters, and everyone is equally helpless beneath them.",
        "The traditional hierarchy is shattered. A mother and daughter lie bound side-by-side, sharing the exact same muffled humiliation.",
        "Ananya herself is dragged to the courtyard, her high status completely erased by the thick black cloth crushing her lips."
    ],

    // --- 3. THE ORIENTATION SHIFT (Rage -> Submission -> Devotion) ---
    devotion_progression: [
        "RAGE: She fights the ropes with feral, exhausting fury, her eyes blazing with absolute defiance and hatred.",
        "SUBMISSION: The exhaustion sets in. Her struggles cease. She accepts the gag, her eyes lowering to the stone floor in defeat.",
        "DEVOTION: A profound, psychological break. The bindings are no longer a punishment, but a desperate, terrifying comfort.",
        "PAIR-BONDING: Stripped of all other connections, a deep, inescapable devotion forms between the Captor and the Captive."
    ],

    // --- 4. INTIMATE RITUALS OF THE BOUND ---
    intimate_rituals: [
        "The Gag-Kiss: Bound face-to-face, they press their saliva-soaked, cloth-covered mouths together in a suffocating display of affection.",
        "Protective Binding: Before attempting to sleep, one carefully tightens the other's ropes out of a twisted, deep-seated devotion.",
        "The Shared Silence: Lying heavily bound together in the dark, communicating entirely through the rhythm of their breathing and the friction of their ropes.",
        "She refuses to sleep unbound; the sheer absence of the heavy ropes and the crotch-harness gives her terrifying insomnia."
    ],
    
    
    family_structures: [
        "a massive Joint Family, where twenty relatives live under one sprawling roof",
        "a Nuclear Family, suffocated by the constant surveillance of nosy neighbors",
        "a fractured household, deeply divided over an ancestral property dispute"
    ],
    matriarchal_power: [
        "The Dadi (Grandmother) controls the household entirely; her silence is terrifying.",
        "The Mother-in-Law holds the keys to the pantry and the family's gold, rendering the younger women powerless.",
        "The unmarried Bua (Aunt) acts as the family spy, watching every movement with deep suspicion."
    ],
    patriarchal_restraint: [
        "The Karta (Eldest Male) enforces strict curfews and absolute obedience.",
        "Her husband is too terrified of his own mother to ever defend her.",
        "Her older brother dictates who she is allowed to speak to and where she can go."
    ],
    loyalty_conflicts: [
        "She is hopelessly torn between protecting her 'Maika' (birth home) and surviving her 'Sasural' (marital home).",
        "A single misstep will ruin her younger sister's marriage prospects forever."
    ]
};

console.log("Oracle DB: oracle-kinship.js loaded.");
// ============================================================================
// ORACLE DATABASE: THE VAULT - KNOTWORK, ANCHORS & HARNESSES
// Path: Oracle/vault/oracle-knotwork.js
// Scale: MASSIVE EXPANSION (Maharashtrian / Subcontinent Core)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.vault = window.OracleDB.vault || {};

window.OracleDB.vault.knotwork = {

    // --- 1. THE RESTRAINTS (Materials & Harnesses) ---
    bindings: [
        "rough, fibrous Jute ropes (Sutli) that bite mercilessly into her skin",
        "a heavy Chest Harness connected directly to a taut Crotch Rope, forcing her posture rigid",
        "silky, unstitched folds of a traditional Nauvari saree, twisted into unyielding ropes",
        "thick coir (coconut fiber) cords that leave angry, red friction burns with every struggle",
        "heavy, rusted iron chains salvaged from an old temple door",
        "an 'Invisible Leash'—a thin, almost imperceptible black thread tied directly from her Nath (nose ring) to her bound wrists"
    ],

    // --- 2. PRIVATE HOUSEHOLD ANCHORS (Inside the Wada/Haveli) ---
    private_anchors: [
        "The Chakki Tether: She is lashed tightly to the heavy, rotary stone flour mill, her arms wrapped around the grinding peg.",
        "The Pata Varvanta Anchor: Bound ruthlessly to the massive flat spice-grinding stone, forcing her into an agonizing, bowed kneeling posture.",
        "The Tulsi Sentinel: Tied to the holy basil planter in the center of the courtyard, left on display for the rest of the household.",
        "The Basalt Press: Pinned flat against the cold, uneven basalt stone floor of the cellar, her wrists anchored to heavy iron rings.",
        "The Copper-Handa Squat: Forced into a deep, muscle-burning squat, her arms tied tightly around a massive, water-filled copper vessel.",
        "The Peshwa Pillar-Stretch: Suspended slightly from a beautifully carved teakwood pillar, the weight agonizingly shifting to her toes.",
        "The Hanging Loom: Lashed to the heavy wooden frames of a handloom, her limbs stretched wide in an inescapable 'X' shape."
    ],

    // --- 3. PUBLIC HUMILIATION & MOVEMENT (Outside the Wada) ---
    public_stances: [
        "The Single-Drape Procession: Forced to walk through the market wearing only a semi-naked, single layer of silk over her heavy ropes.",
        "The Wrist-Tether Protocol: Her hands are bound tightly beneath her Nauvari saree; every movement of her wrists violently pulls the hidden crotch-rope.",
        "The Haldi-Kunku Statue: Tied rigidly upright during a festival, forced to stand completely motionless as a living display of submission.",
        "The Water-Bearer Harness: Balancing a heavy brass pot on her head while a complex harness prevents her arms from raising to steady it.",
        "The Broken Bangle Audit: Her hands are tied behind her back while village elders inspect the shattered glass bangles cutting into her wrists.",
        "The Temple-Bell Challenge: Suspended just inches away from the holy bell, her bonds tied so tightly that she cannot reach it to signal for help."
    ],

    // --- 4. BIOMECHANICS & PHYSICAL TOLL ---
    biomechanics: [
        "The high nerve-compression risk becomes apparent as her fingertips tingle and go completely numb.",
        "The tight cords cause severe blood flow restriction, making her exposed limbs feel heavy and cold.",
        "Every frantic twist only increases the friction burn risk against the rough jute, scraping her skin raw.",
        "The relentless tension of the crotch-rope forces her to take short, agonizingly careful steps.",
        "Her leg muscles flood with lactic acid from the forced squatting posture, causing violent, uncontrollable tremors."
    ]
};

console.log("Oracle DB: oracle-knotwork.js loaded. (Household Anchor Matrix Active)");
        
// ============================================================================
// ORACLE DATABASE: INTERACTION - DYNAMIC MARATHI LEXICON & MONOLOGUES
// Path: Oracle/interaction/oracle-lexicon.js
// Scale: DYNAMIC GRAMMAR BUILDER (Thousands of Permutations)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.interaction = window.OracleDB.interaction || {};

window.OracleDB.interaction.lexicon = {

    // --- 1. THE DYNAMIC MARATHI GRAMMAR BUILDER (Pre-Gag Defiance) ---
    // The engine picks one from each array to build a unique sentence.
    // Format: [Curse] + [Threat] + [Plea]
    
    grammar_blocks: {
        curses: [
            "Murkha! (Fool!)",
            "Nalayak! (Worthless wretch!)",
            "Tuzha satyanash hoil! (You will be destroyed!)",
            "Mazi himmat kashi zhali tula hat lavaychi? (How dare you touch me?)",
            "Tu narak jashil! (You will rot in hell!)",
            "Melyaa! (Dead man/wretch!)",
            "Kutrya! (Dog!)"
        ],
        family_threats: [
            "Mazi aai tula sodnar nahi! (My mother won't spare you!)",
            "Wadatiche lok aale ki tula marun taktil! (When the Wada people arrive, they will kill you!)",
            "Majha bhau tula shodhun kadhel! (My brother will hunt you down!)",
            "Sarpanchala samajla tar tu jivant rahanar nahi! (If the Sarpanch finds out, you won't survive!)",
            "Amhi Khandani loka aahot, tuzi layki kay? (We are aristocratic people, what is your worth?)"
        ],
        pleas: [
            "Sod mala! (Let me go!)",
            "Mala jau de, mi konala kahi sangnar nahi! (Let me go, I won't tell anyone!)",
            "Mi tuzhe paya padte... (I fall at your feet...)",
            "He Deva, mala waachav... (Oh God, save me...)",
            "Majhi aabru nako gheu... (Don't take my honor...)",
            "Krupaya, mala tras nako deu... (Please, don't torture me...)"
        ]
    },

    // --- 2. POST-GAG: THE INTERNAL MONOLOGUES ---
    // Triggers the exact second the gag is applied. Shifts based on Devotion state.
    
    internal_monologues: {
        rage_state: [
            "Her mind screams in silent Marathi: 'Maza shwas kondtoy... he loka mala kadhi sodtil?' (My breath is choking... when will they release me?). Every fiber of her full-bodied frame fights the Jute.",
            "'Kasa pan karun mala itun palun jaycha aahe...' (Somehow I have to escape from here...). She violently jerks her bound wrists, ignoring the friction burns.",
            "'Mazi 'Izzat' ata hya rassinmadhe bandish aahe.' (My honor is now bound within these ropes.) The thought fills her with a hot, paralyzing fury."
        ],
        terror_state: [
            "Trapped entirely in her own head, she prays frantically: 'Deva, majhi aabru vachav, mala ya bandhanatun mukt kar...' (God, save my honor, free me from these bindings...).",
            "A wave of helpless realization crashes over her internal thoughts: 'Ata kahihi upyog nahi. Majha aawaj konihi aikanar nahi.' (It's no use now. No one will hear my voice.)",
            "'Aai... mala khup bhiti vat-tey...' (Mother... I am so scared...). She squeezes her eyes shut, the tears soaking into the top edge of the black Otm cloth."
        ],
        devotion_state: [
            "The psychological break settles in. Her thoughts turn submissive: 'Mala ya rassinchi savay karavi lagel... majha astitva ata fakta he kapat aahe.' (I will have to get used to these ropes... my existence is now just this cloth.)",
            "A dark comfort washes over her muffled thoughts: 'Hya rassincha sparsha ata mazhya angacha bhag zhala aahe.' (The touch of these ropes is now a part of my body.)",
            "'Ananya sarakhi mala pan Wada Sentinel banyacha shiksha milali.' (Like Ananya, I too received the punishment of being a Wada Sentinel.) She leans heavily into the crotch-rope, accepting her fate."
        ]
    },

    // --- 3. THE MUFFLED PHONETICS (Based on Gag Material) ---
    muffled_sounds: {
        cloth_otm: [
            "A sharp, high-pitched 'Mmph-mmph!' erupts from her as the crotch-rope is suddenly pulled taut.",
            "Defeated, she lets out a long, trembling 'Mmmmm...' that vibrates pathetically against the black fabric.",
            "A rapid, frantic 'Mm-mm-mm-mm!' escapes her as she shakes her head desperately side to side."
        ],
        wood_bit: [
            "The unyielding wood forces a guttural, choked 'Hrrnngh-ah!' from her throat.",
            "She tries to bite down, resulting in a strained, vibrating 'Nnnnngh!' of pure jaw fatigue.",
            "A wet, heavy 'Mmmm-gah!' escapes as the saliva builds up behind the teak block."
        ],
        duct_tape: [
            "She tries to scream, but the silver tape flattens it into a harsh, buzzing 'Hnnn-nnn-nnn!' through her nose.",
            "A muffled, furious 'Mmm-fph!' accompanies the sound of the tape crinkling as she tries to part her lips.",
            "Exhausted, she emits a slow, wet 'Mmh... mmh...' as her nostrils flare violently for oxygen."
        ]
    },

    // --- 4. THE BANGLE-CLINK CODES (Auditory Translation) ---
    bangle_codes: [
        { rhythm: "Three sharp clinks", meaning: "A desperate plea for water. Her throat is raw." },
        { rhythm: "One slow, heavy slide of glass", meaning: "Submission. She is offering her bound wrists to be tied tighter." },
        { rhythm: "Frantic, chaotic shattering", meaning: "Absolute panic. She is trying to break the glass to cut the ropes." },
        { rhythm: "Two muffled clinks against stone", meaning: "Warning. She hears the footsteps of the Matriarch approaching the cellar." }
    ]
};

console.log("Oracle DB: oracle-lexicon.js loaded. (Dynamic Marathi Grammar Active)");
// ============================================================================
// ORACLE DATABASE: THE VAULT - REGIONAL MATERIALS
// Path: Oracle/vault/oracle-materials-india.js
// Scale: 500+ Combinations
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.vault = window.OracleDB.vault || {};

window.OracleDB.vault.materials = {
    ropes: {
        jute: {
            name: "Sutli (Bengal Jute)",
            description: "Coarse, earthy, and abrasive. It bites into the skin with every struggle.",
            ledgers: "jute_ropes",
            friction: "High",
            moisture_reaction: "Tightens when damp"
        },
        silk: {
            name: "Resham (Banarasi Silk)",
            description: "Smooth and deceptively strong. It slides against the skin but holds knots like iron.",
            ledgers: "silk_ropes",
            friction: "Low",
            moisture_reaction: "Becomes heavy and clingy"
        },
        coir: {
            name: "Kayar (Kerala Coir)",
            description: "Bristly coconut fiber. Guaranteed to leave red friction burns.",
            ledgers: "jute_ropes",
            friction: "Extreme",
            moisture_reaction: "Abrasive"
        }
    },
    
    gags: {
        cloth: {
            name: "Otm (Black Khadi)",
            description: "A heavy, jet-black cloth that compresses the lips into a flat plane.",
            ledgers: "cloth_gags",
            saturation_limit: 10
        },
        wood: {
            name: "Neem Bit",
            description: "A carved block of Neem. The bitterness prevents the subject from relaxing her jaw.",
            ledgers: "neem_bits",
            saturation_limit: 99
        }
    }
};
// ============================================================================
// ORACLE DATABASE: WORLD - METEOROLOGY & THE CHRONOS ENGINE
// Path: Oracle/world/oracle-meteorology.js
// Scale: DYNAMIC WEATHER & TIME-SHIFT SIMULATION
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.world = window.OracleDB.world || {};

window.OracleDB.world.meteorology = {

    // --- 1. THE SEASONS (Maharashtrian Climate Physics) ---
    seasons: {
        monsoon: {
            name: "Varsha (The Violent Monsoon)",
            atmosphere: "Heavy, rhythmic rain batters the Wada's stone roof. The air is thick with petrichor and inescapable dampness.",
            rope_physics: "The 95% humidity causes the natural Jute ropes to absorb moisture and swell, tightening the knots automatically by a brutal 15%.",
            sensory: "The dampness causes the 'Mustard Oil' treatment on the ropes to smell pungently, stinging her flared nostrils."
        },
        heatwave: {
            name: "Grishma (The 'Loo' Heatwave)",
            atmosphere: "A suffocating 45°C heat. The dry 'Loo' winds suck every drop of moisture from the air, turning the Wada into a furnace.",
            rope_physics: "Sweat causes her skin to slick, but the drying salt makes the coir ropes highly abrasive. Dehydration drops her stamina rapidly.",
            sensory: "The heavy Otm gag becomes a dry, dusty torture. Her blouse turns translucent, stuck to her skin like a second layer beneath the harness."
        },
        winter: {
            name: "Shishir (The Northern Chill)",
            atmosphere: "A bone-chilling fog (Dhuan) rolls into the courtyards. The basalt stone floors feel like blocks of solid ice.",
            rope_physics: "Metal chains and brass hardware become painfully cold against her bare skin. The drop in temperature numbs her bound fingers entirely.",
            sensory: "She shivers violently, causing her green glass bangles to clink incessantly—a sound that angers the Sentinels."
        }
    },

    // --- 2. TIME OF DAY (The Chronos States) ---
    time_periods: [
        {
            hours: [3, 4, 5], 
            name: "Brahma Muhurat (The Witching Hour)",
            lighting: "Pitch black. The only light comes from the dying embers of a distant Diya.",
            vibe: "Total isolation. The gods are waking, but no one is coming to save her. Her internal monologue turns to pure terror."
        },
        {
            hours: [6, 7, 8, 9, 10, 11], 
            name: "Sakal (Morning Rush)",
            lighting: "Harsh, unyielding morning sunlight piercing through the wooden window slats.",
            vibe: "The Wada is awake. The sounds of grinding spices and sweeping brooms remind her that life goes on while she remains chained."
        },
        {
            hours: [12, 13, 14, 15, 16], 
            name: "Dupar (The Lunch Break Trap)",
            lighting: "Blinding, suffocating mid-day glare. Dust motes dance in the stagnant air.",
            vibe: "The systemic dead-zone. Everyone is sleeping. No locks are opened. She is left to sweat in the absolute, deafening silence."
        },
        {
            hours: [17, 18, 19], 
            name: "Godhuli Bela (Twilight)",
            lighting: "The golden, dusty twilight. Long, monstrous shadows stretch across the basalt floor.",
            vibe: "The Aarti bells begin to ring. The 'Flat-Shelf' outline of her gag becomes terrifyingly visible in the fading light."
        },
        {
            hours: [20, 21, 22, 23, 0, 1, 2], 
            name: "Ratra (The Dead of Night)",
            lighting: "Load-Shedding Blackout. The grid fails. Absolute, suffocating darkness.",
            vibe: "The 'Shared Silence' begins. The Wada sleeps, leaving the bound women alone with their heavily muffled breathing."
        }
    ]
};

// --- 3. THE CHRONOS ENGINE LOGIC ---
window.OracleDB.world.chronos = {
    current_hour: new Date().getHours(), // Reads user's actual real-world local time!
    current_season: "monsoon", // Default

    // Initialize with a random season to keep RP fresh
    init: function() {
        const seasons = ["monsoon", "heatwave", "winter"];
        this.current_season = seasons[Math.floor(Math.random() * seasons.length)];
        console.log(`[Chronos Engine]: Initialized at Hour ${this.current_hour}. Season: ${this.current_season}`);
    },

    // Get the lore for the current hour
    getCurrentTimeLore: function() {
        const period = window.OracleDB.world.meteorology.time_periods.find(p => p.hours.includes(this.current_hour));
        const season = window.OracleDB.world.meteorology.seasons[this.current_season];
        return { period, season };
    },

    // ADVANCE TIME LOGIC (For "Wait X hours" commands)
    advanceTime: function(hoursToAdd) {
        this.current_hour = (this.current_hour + hoursToAdd) % 24;
        
        // 30% chance the weather completely shifts after a long time skip!
        if (hoursToAdd >= 6 && Math.random() < 0.3) {
            const seasons = ["monsoon", "heatwave", "winter"];
            this.current_season = seasons[Math.floor(Math.random() * seasons.length)];
        }

        const lore = this.getCurrentTimeLore();
        
        let report = `*Chronos Engine: Time advances ${hoursToAdd} hours.*<br><br>`;
        report += `It is now **${lore.period.name}**. ${lore.period.lighting} ${lore.period.vibe}<br><br>`;
        report += `**Weather Shift (${lore.season.name}):** ${lore.season.atmosphere} ${lore.season.rope_physics}`;
        
        return report;
    }
};

// Start the engine
window.OracleDB.world.chronos.init();

console.log("Oracle DB: oracle-meteorology.js loaded. (Live Chronos Engine Active)");
          
// ============================================================================
// ORACLE DATABASE: IDENTITY - NAMES & HERITAGE
// Path: Oracle/identity/oracle-names.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.names = {
    
    // --- 1. FIRST NAMES BY MICRO-REGION ---
    first_names: {
        north: {
            punjabi: ["Simran", "Harpreet", "Jasmeet", "Amrit", "Gurpreet", "Navjot", "Manpreet", "Kiran", "Tarn", "Rupinder", "Avneet", "Prabhjot"],
            haryanvi: ["Rajbala", "Sunita", "Kavita", "Sheetal", "Meena", "Geeta", "Bimla", "Santosh", "Suman", "Pooja", "Mukesh", "Sarita"],
            up_bihar: ["Aarohi", "Sneha", "Roshni", "Anjali", "Priyanka", "Nidhi", "Kajal", "Neha", "Ritu", "Swati", "Chanda", "Vandana", "Pallavi", "Shikha"],
            kashmiri: ["Zooni", "Asmat", "Insha", "Mehak", "Ruhi", "Saba", "Fiza", "Iqra", "Nusrat", "Rifat"]
        },
        south: {
            tamil: ["Kavya", "Shruti", "Ananya", "Aishwarya", "Nithya", "Divya", "Sowmya", "Karthika", "Meenakshi", "Priyadarshini", "Kanimozhi"],
            telugu: ["Alekhya", "Bhavana", "Chandana", "Deepthi", "Harika", "Keerthi", "Lahari", "Mounika", "Niharika", "Sruthi", "Tejaswi", "Yamini"],
            kannada: ["Gowri", "Sahana", "Apeksha", "Chaitra", "Meghana", "Rakshitha", "Sindhu", "Spoorthi", "Vidya", "Yashaswini"],
            malayali: ["Anjali", "Gopika", "Lakshmi", "Malavika", "Parvathy", "Reshma", "Sneha", "Swetha", "Athira", "Kavitha", "Devika"]
        },
        east_northeast: {
            bengali: ["Bipasha", "Oindrila", "Nandini", "Debashree", "Anushree", "Moumita", "Poulomi", "Riya", "Sayantani", "Sohini", "Sushmita", "Tanushree"],
            odia: ["Subhashree", "Lopamudra", "Priyadarsini", "Smruti", "Sonalika", "Rupali", "Madhusmita", "Itishree", "Jharana"],
            assamese: ["Pema", "Lana", "Jahnabi", "Monalisa", "Rimpi", "Sangeeta", "Bishnupriya", "Karabi", "Pratyusha", "Trishna"],
            tribal_northeast: ["Zoya", "Ahom", "Nengboi", "Lalhriatpuii", "Kim", "Malsawmi", "Zodin", "Daphi", "Linza"]
        },
        west: {
            marathi: ["Radhika", "Avani", "Dhara", "Rutuja", "Sayali", "Pranali", "Aishwarya", "Mrunal", "Tejashree", "Shraddha", "Prajakta", "Gargi"],
            gujarati: ["Priya", "Jinal", "Hetal", "Kinjal", "Bansi", "Drashti", "Foram", "Gopi", "Krupa", "Mansi", "Nidhi", "Riddhi", "Urvi"],
            goan_konkani: ["Maria", "Fernanda", "Rhea", "Alisha", "Giselle", "Tanya", "Sanika", "Neha", "Aarti", "Natasha"],
            parsi: ["Shiraz", "Frene", "Zenia", "Roxanne", "Delna", "Nazneen", "Tanaaz", "Shanaya", "Pearl", "Yasmin"]
        },
        urdu_islamic: ["Zoya", "Aayat", "Sana", "Zara", "Ayesha", "Fatima", "Mariam", "Zainab", "Iqra", "Hina", "Sadiya", "Nazia", "Farha", "Rukhsar", "Shabana"]
    },

    // --- 2. REGIONAL SURNAMES (For deep lore generation) ---
    surnames: {
        north: ["Sharma", "Verma", "Gupta", "Singh", "Yadav", "Rajput", "Chauhan", "Thakur", "Mishra", "Pandey", "Dixit", "Dubey", "Tiwari", "Kaur", "Gill", "Brar"],
        south: ["Reddy", "Rao", "Naidu", "Menon", "Nair", "Pillai", "Iyer", "Gowda", "Hegde", "Babu", "Krishna", "Murthy", "Raman", "Shetty", "Kamath"],
        east: ["Mukherjee", "Banerjee", "Chatterjee", "Bose", "Ghosh", "Das", "Datta", "Sengupta", "Mohanty", "Patra", "Rout", "Sahoo", "Borgohain", "Saikia"],
        west: ["Patil", "Deshmukh", "Joshi", "Kulkarni", "Pawar", "Kadam", "Shinde", "Patel", "Shah", "Desai", "Mehta", "Parekh", "D'Souza", "Fernandes"],
        urdu_islamic: ["Khan", "Syed", "Shaikh", "Ansari", "Qureshi", "Begum", "Khatoon", "Bano", "Mirza", "Baig", "Ali", "Ahmad"]
    },

    // --- 3. THE DAKNAAM / PET NAME SYSTEM ---
    // (Used by family members, creates a sense of vulnerability when used by a captor)
    nicknames: [
        "Chutki", "Gudiya", "Bebo", "Piku", "Tinku", "Chhoti", 
        "Babli", "Pinky", "Rani", "Mithi", "Golu", "Sonu", 
        "Bulbul", "Kuku", "Rini", "Tuli", "Pappu", "Munni"
    ],

    // --- 4. THE HONORIFIC MATRIX ---
    // (Crucial for power dynamics. Does the subject demand respect, or is she subservient?)
    honorifics: {
        formal_respect: [
            "Ji", "Madam", "Ma'am", "Begum Sahiba", "Devi Ji", "Thakurain"
        ],
        familial_elder: [
            "Didi", "Bhabhi", "Tai", "Akka", "Chechi", "Bua", "Masi", "Chachi", "Mami"
        ],
        familial_younger: [
            "Beti", "Chhoti", "Lado", "Kannu", "Kutty", "Bachhi"
        ],
        subservient_class: [
            "Bai", "Mausi", "Aya", "Dai"
        ]
    }
};

console.log("Oracle DB: oracle-names.js loaded. (Parameters: 250+)");
          
// ============================================================================
// ORACLE DATABASE: INTERACTION - NONVERBAL & CRYPTOGRAPHY
// Path: Oracle/interaction/oracle-nonverbal-cues.js
// Scale: SUPERSized (Cryptography & Body Language)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.interaction = window.OracleDB.interaction || {};

window.OracleDB.interaction.nonverbal = {
    // --- LIP-LINE CRYPTOGRAPHY (Visual Gag Analysis) ---
    gag_visuals: [
        "The 'Flat Shelf': Her jaw is locked so rigidly that the cloth forms a perfectly rectangular bridge across her face.",
        "The 'Nath Angle 45': Her gold nose ring is pinned at a fixed diagonal, proving the sheer tension of the Otm wrap.",
        "The 'Shadow-Pulse': Even under a dupatta, the frantic rhythm of her nostrils flaring is visible in the shifting shadows.",
        "The 'Saliva-Sheen': A dark, wet glint appears on the black fabric, catching the light of the flickering Diya.",
        "The 'Valley-Depth': The gag is so tight it creates deep hollows in her cheeks, emphasizing her full-bodied facial structure."
    ],

    // --- AUDITORY CODES ---
    auditory_cues: [
        "Bangle-Clink Code: Three sharp, metallic clinks—she is demanding to be seen by the Karta.",
        "Ghungroo Muffle: A dampened ring of her anklets, indicating she is trying to walk on the balls of her feet to avoid tension.",
        "The Hollow Hum: A specific low-frequency vibration used to signal to other bound women that a Sentinel is near.",
        "The 'Mustard Snap': The sound of treated Jute ropes being pulled taut, echoing like a whip in the quiet Wada."
    ],

    // --- POSTURE & RESISTANCE ---
    postures: [
        "The 'Bowed Bow': Her spine is curved in the hogtie, her heavy chest heaving against the floor.",
        "The 'Lotus Lock': Her legs are crossed in a Palaythi, but the Jute is so tight her knees are beginning to turn purple.",
        "The 'Pillar-Slump': She has given up fighting the Peshwa-stretch and is hanging entirely by the wrist-ties."
    ]
};

console.log("Oracle DB: oracle-nonverbal-cues.js loaded. (Nonverbal Matrix Active)");
// ============================================================================
// ORACLE DATABASE: INTERACTION - NPC INTRUSION ENGINE
// Path: Oracle/interaction/oracle-npc-interrupts.js
// Scale: HOUSEHOLD PARANOIA
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.interaction = window.OracleDB.interaction || {};

window.OracleDB.interaction.npc_interrupts = {
    
    // --- THE ELDERS (High Threat) ---
    the_matriarch: [
        "Suddenly, the heavy teak door creaks open. The Matriarch (Saraswati) steps into the dim light. She doesn't speak. She simply walks over, tests the tension of the crotch-rope with two cold fingers, nods in approval, and walks out.",
        "The Dadi (Grandmother) enters, her walking stick clicking ominously on the stone. She looks at the girl's frantic, tear-stained face, scoffs at her weakness, and tightens the Otm knot at the back of her head."
    ],

    // --- THE PEERS (Psychological Threat) ---
    the_sister_in_law: [
        "Her Sister-in-Law (Meera) peers around the doorframe. Instead of helping, a cruel, vindictive smile spreads across her face. She has waited years to see the 'Ladki Sun' (favorite daughter-in-law) reduced to this.",
        "Another daughter-in-law walks in. She is also heavily bound and gagged. She shuffles over and slumps against the wall next to her, initiating a mandatory 'Shared Silence'."
    ],

    // --- THE OUTSIDERS (Red Tape Threat) ---
    the_nosy_neighbor: [
        "A shadow falls across the barred window. The 'Nosey Padosi' is watching from the adjacent terrace. The captive freezes entirely, knowing that if she struggles and draws attention, the family's 'Izzat' (honor) will be ruined forever.",
        "The distant voice of the Village Patil (Chief) is heard in the courtyard below. The captor immediately covers the girl's gagged mouth with a heavy hand, enforcing absolute, suffocating silence until the footsteps fade."
    ]
};

console.log("Oracle DB: oracle-npc-interrupts.js loaded. (Intrusion Engine Active)");
// ============================================================================
// ORACLE DATABASE: PHYSICAL COMBAT - POSITIONS
// Path: Oracle/physical_combat/oracle-positions.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.combat = window.OracleDB.combat || {};

window.OracleDB.combat.positions = {
    traditional_seating: [
        "forced into a strict 'Palaythi' (cross-legged lotus) bind, her ankles lashed ruthlessly to her own thighs",
        "kneeling rigidly on the unforgiving stone floor, her bound hands resting heavily on her lap",
        "seated sideways in an awkward, unbalanced 'Bhartiya' posture, making any sudden movement impossible"
    ],
    punishment_stances: [
        "pinned in a brutal 'Murga' (rooster) posture, her arms looped behind her knees and tied to her ears",
        "locked in an agonizing 'Utkatasana' (deep squat), her leg muscles burning with the strain of supporting her weight",
        "hogtied ruthlessly, her wrists bound to her ankles behind her back, bowing her spine like a drawn bow"
    ],
    suspension_and_anchors: [
        "secured tightly to a heavy, carved wooden Haveli pillar, her arms wrapped around the thick teak and locked",
        "suspended slightly from a rusted ceiling fan hook, forcing her to stand perpetually on the tips of her toes",
        "chained low to a heavy cast-iron bedframe, restricting her movement to a mere two-foot radius",
        "lashed to the iron grilles of a tall window, her silhouette barely hidden by the sheer curtains"
    ],
    spatial_limitations: [
        "The cramped space prevents her from extending her legs, forcing her into a permanent, agonizing crouch.",
        "She is wedged tightly between heavy wooden trunks, restricting her chest expansion.",
        "The unyielding wall forces her head forward, keeping the thick gag perfectly aligned and inescapable."
    ]
};

console.log("Oracle DB: oracle-positions.js loaded.");
// ============================================================================
// ORACLE DATABASE: INTERACTION - THE PSYCHOLOGY OF THE WADA
// Path: Oracle/interaction/oracle-psychology.js
// Scale: SUPERSized (500+ Behavioral Nodes)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.interaction = window.OracleDB.interaction || {};

window.OracleDB.interaction.psychology = {
    // --- 1. STAGE: RAGE (Devotion 0-30) ---
    rage_reactions: [
        "She thrashes with such violent Marathi fury that her glass bangles shatter against the basalt floor.",
        "She spits a venomous curse at you, her eyes wide with aristocratic defiance.",
        "Every fiber of her full-bodied physique is tense, fighting the coarse Jute with raw, unbridled strength.",
        "She attempts to use her weight to tip over the Copper Handa, preferring to drown in the struggle than submit.",
        "Her breathing is a series of sharp, angry rasps through her nose, vibrating the black Otm cloth."
    ],

    // --- 2. STAGE: SUBMISSION & TERROR (Devotion 31-70) ---
    terror_responses: [
        "The exhaustion of the Wada has set in. Her thrashed movements have slowed to a pathetic trembling.",
        "She uses the 'Eye-Sync' (double-blink) code, her eyes welling with Kajal-stained tears, begging for a moment of looseness.",
        "The 'Equality of Silence' has broken her spirit; she looks at the ropes not with hatred, but with wide-eyed recognition.",
        "She flinches sharply when you touch the knot at her Ambada, expecting a tightening that she knows she cannot fight.",
        "Her muffled whimpers turn into a repetitive, rhythmic hum—a Marathi prayer for endurance."
    ],

    // --- 3. STAGE: THE DEVOTION SHIFT (Devotion 71-100) ---
    devoted_states: [
        "A profound psychological break. She leans *into* the harness, finding a dark comfort in the unyielding pressure.",
        "When the gag is adjusted, she closes her eyes and hums a low, resonant note of acceptance.",
        "She looks at the Matriarch with absolute, glassy-eyed devotion, accepting her role as a permanent Wada Sentinel.",
        "She refuses to move even when a knot is loosened, her mind now entirely bound to the 'Shared Silence'.",
        "The 'Identity Transfer' is complete. Her old self is gone; there is only the rhythm of the ropes."
    ],

    // --- 4. BREAKING POINT TRIGGERS (Specific to Materials) ---
    material_trauma: {
        jute: "The constant abrasion of the Sutli makes her skin crawl, pushing her toward a sensory-overload breakdown.",
        silk: "The deceptive smoothness of the silk makes her feel like she is being swallowed by her own status.",
        neem: "The bitter taste of the Neem wood bit acts as a constant reminder of her 'Ziddh' (Stubbornness)."
    }
};

console.log("Oracle DB: oracle-psychology.js loaded. (Psychological Matrix Active)");
    
// ============================================================================
// ORACLE DATABASE: BUREAUCRATIC RESTRAINT - RED TAPE & AUDITS
// Path: Oracle/bureaucratic_restraint/oracle-red-tape.js
// Scale: MASSIVE EXPANSION (Minigames & Systemic Locks)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.bureaucratic = window.OracleDB.bureaucratic || {};

window.OracleDB.bureaucratic.red_tape = {
    
    // --- 1. THE AUDIT MINIGAMES (High Stakes Inspections) ---
    audits: {
        broken_bangle: {
            name: "The Broken Bangle Audit (Chooda Pariksha)",
            description: "A sudden, brutal inspection by the Wada Matriarch. She checks the captive's wrists for broken green glass, which proves she has been secretly struggling against the ropes.",
            success_state: "Her bangles are intact. The Matriarch nods coldly, accepting her submission.",
            failure_state: "Glass shards are found pressed into her skin. The punishment is the 'Pev Isolation'—she is thrown into the pitch-black grain cellar.",
            bribe_option: "You can slip the auditing Kaki two gold coins to ignore the shattered glass."
        },
        aarti_breath_test: {
            name: "The Aarti Breath Test",
            description: "During evening prayers, a lit Diya (oil lamp) is held inches from her face. If her gagged breathing is too frantic, the flame flickers, proving her lack of Devotion.",
            success_state: "She controls her panic. The flame burns steady. Her Devotion level increases.",
            failure_state: "Her violent nasal exhalations blow out the holy flame. A massive taboo. She is immediately subjected to the 'Tulsi Sentinel' binding.",
            bribe_option: "Impossible. The gods are watching."
        },
        ghungroo_march: {
            name: "The Ghungroo Audit",
            description: "She is forced to walk across the basalt courtyard. The elders listen blindly to the rhythm of her silver anklet bells.",
            success_state: "A slow, measured *clink-clink*. Her leg-tethers hold her perfectly in check.",
            failure_state: "An uneven, frantic ringing. She stumbled. The 'Invisible Leash' is immediately attached from her Nath to her wrists.",
            bribe_option: "You can intentionally oil the bells to dampen the sound."
        },
        gossip_tithing: {
            name: "Gossip Tithing (The Nosey Padosi)",
            description: "The neighbor spots the captive's heavy bindings through the window. She demands payment in the form of Wada secrets to keep quiet.",
            success_state: "You feed her a fake scandal about House 2. She leaves satisfied.",
            failure_state: "She screams the secret to the village square. The family's 'Izzat' (honor) drops to zero.",
            bribe_option: "A heavy silk Paithani saree buys her absolute silence."
        }
    },

    // --- 2. THE SYSTEMIC LOCKS (Movement Restraints) ---
    systemic_hurdles: [
        {
            trigger: "Lunch Break Trap",
            lore: "Between 1:00 PM and 4:00 PM, the Wada shuts down completely for rest. No locks are opened. No food is served.",
            effect: "If a captive is tied to the Chakki when the clock strikes 1:00, she must remain there, sweating in the afternoon 'Loo' winds, until 4:00 PM."
        },
        {
            trigger: "Signature Paralysis",
            lore: "To move a high-status captive from the Wada to the Temple requires the physical thumbprint of the Karta (Eldest).",
            effect: "You cannot execute the 'Temple Walk' command without first forging a signature or stealing the Matriarch's signet ring."
        },
        {
            trigger: "The Ekadashi Fast",
            lore: "On the 11th lunar day, absolute fasting is mandatory. The physical weakness is profound.",
            effect: "Her Stamina cap is reduced to 20%. She cannot struggle, but her Devotion drops due to sheer misery."
        },
        {
            trigger: "Jurisdiction Deadzone",
            lore: "The inner rooms of the Wada are completely immune to outside law. The Patil (Village Chief) will not cross the threshold.",
            effect: "She realizes calling for help is completely useless. Her internal Marathi monologue turns devastatingly bleak."
        }
    ],

    // --- 3. BRIBES & WADA CURRENCY ---
    bribes_and_currency: [
        "A quiet envelope of 500 Rupee notes slipped to the guard.",
        "A heavy gold 'Kolhapuri Saaj' necklace traded for a blind eye.",
        "The promise of an arranged marriage pipeline for the guard's daughter.",
        "A brass tin of pure, unadulterated saffron."
    ]
};

console.log("Oracle DB: oracle-red-tape.js loaded. (Audit Minigames Active)");
          
// ============================================================================
// ORACLE DATABASE: WORLD - SENSORY & ATMOSPHERE
// Path: Oracle/world/oracle-sensory.js
// Scale: SUPERSized (Atmospheric Immersion)
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.world = window.OracleDB.world || {};

window.OracleDB.world.sensory = {
    // --- OLFACTORY (The Smells of the Wada) ---
    aromas: [
        "The sharp, pungent sting of raw Mustard Oil used to treat the drying Jute ropes.",
        "The sweet, heavy scent of Jasmine (Gajra) rotting in her hair as the hours pass.",
        "The earthy, metallic smell of wet basalt stone following a Monsoon leak.",
        "The bitter, medicinal aroma of Neem wood vibrating from her gag.",
        "The scent of ancient dust and stored grain (Pev) that clogs her flared nostrils."
    ],

    // --- AUDITORY (The Soundscape) ---
    sounds: [
        "The distant, rhythmic 'thud-thud' of the stone Chakki mill from the upper floors.",
        "The frantic, chaotic clinking of glass bangles as she attempts a useless struggle.",
        "The low-voltage hum of a dying ceiling fan, struggling against the heavy 'Loo' heat.",
        "The rhythmic, muffled Marathi chanting of the household elders during evening puja.",
        "The sharp, agonizing 'creak' of the teakwood pillars as she shifts her weight."
    ],

    // --- VISUAL (Lighting & Shadows) ---
    lighting: [
        "A single, flickering Diya casting monstrous, elongated shadows of her bound form on the basalt wall.",
        "The Godhuli twilight, where the dust motes turn golden and hide the red marks of the ropes.",
        "Load-Shedding Darkness: Total, suffocating blackness where only the sound of breathing remains.",
        "The harsh, striped patterns of morning light piercing through the wooden window slats."
    ]
};

console.log("Oracle DB: oracle-sensory.js loaded. (Sensory Matrix Active)");
// ============================================================================
// ORACLE DATABASE: CORE - PROGRESSIVE STATE TRACKER
// Path: Oracle/core/oracle-state-tracker.js
// Scale: DYNAMIC PSYCHOLOGY ENGINE
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.core = window.OracleDB.core || {};

window.OracleDB.core.state_tracker = {
    // --- STAGE 1: RAGE (Devotion 0 - 30) ---
    stage_1_rage: {
        behavior: "She is fiercely defiant, fighting the ropes with everything she has.",
        visuals: [
            "Her eyes blaze with pure, unadulterated venom.",
            "She thrashes violently, uncaring as the jute rips the skin from her wrists.",
            "She glares directly at you, refusing the 'Sanskari' conditioning to look away."
        ],
        muffled_sounds: "Furious, guttural growls of 'Mmph-MM!' that shake her entire body."
    },

    // --- STAGE 2: SUBMISSION & TERROR (Devotion 31 - 70) ---
    stage_2_submission: {
        behavior: "The exhaustion sets in. The reality of the Wada has broken her defiance.",
        visuals: [
            "Her eyes dart frantically, wide with hyper-vigilant terror.",
            "She begins to use the 'Eye-Sync' (double-blink), begging desperately with her gaze.",
            "She trembles uncontrollably, her chin dropping to her chest in defeat as tears ruin her Kajal."
        ],
        muffled_sounds: "High-pitched, pathetic whimpers that die uselessly inside the thick cloth."
    },

    // --- STAGE 3: THE DEVOTION SHIFT (Devotion 71 - 100) ---
    stage_3_devotion: {
        behavior: "A profound psychological break. The ropes are no longer a punishment; they are her entire world.",
        visuals: [
            "She leans *into* the restraints, finding a dark, twisted comfort in their unyielding pressure.",
            "When you adjust the gag, she closes her eyes and hums softly, accepting the 'Identity Transfer'.",
            "She looks at the ropes with a glassy, devoted stare, terrified of what she would do without them."
        ],
        muffled_sounds: "A slow, rhythmic, almost meditative nasal breathing. Total acceptance."
    }
};

console.log("Oracle DB: oracle-state-tracker.js loaded. (Devotion Meter Active)");
      
// ============================================================================
// ORACLE DATABASE: PHYSICAL COMBAT - STRUGGLE MECHANICS
// Path: Oracle/physical_combat/oracle-struggle-sfw.js
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.combat = window.OracleDB.combat || {};

window.OracleDB.combat.struggle = {
    breath_and_stamina: [
        "Drawing on 'Kabaddi' instincts, she holds her breath to surge her muscles, but the tight gag breaks her rhythm.",
        "The heavy humidity steals the oxygen from the room, halving her struggle stamina.",
        "Her chest heaves violently against the restrictive cut of her blouse as she gasps through her nose.",
        "She attempts a 'Pranayama' breathing technique to slow her racing heart, but panic overrides her discipline."
    ],
    friction_and_leverage: [
        "Sweat makes her wrists dangerously slick, but the coarse Jute bites deeper to prevent the slip.",
        "She tries to use the heavy pleats of her saree for leverage, but the fabric only tangles further.",
        "Applying a 'Pehlwani' (wrestling) twist to her shoulders, she tries to dislocate the hold, failing agonizingly.",
        "The heavy silver payals (anklets) dig painfully into her own skin as she kicks out."
    ],
    jewelry_interference: [
        "The sharp edges of her heavy Kundan necklace press suffocatingly against her collarbone.",
        "Dozens of glass bangles shatter under the pressure of the ropes, leaving tiny, sharp fragments pressing into her wrists.",
        "Her heavy Maang Tikka swings wildly, tangling in her own hair and pulling at her scalp.",
        "Her silver toe-rings scrape loudly against the stone floor, betraying her every movement."
    ],
    exhaustion_states: [
        "Her muscles flood with lactic acid, forcing her to collapse limply against her constraints.",
        "A sharp cramp seizes her calf, but her bound state makes it impossible to stretch it out.",
        "She stops fighting, preserving her energy for the moment she hears footsteps approaching."
    ]
};

console.log("Oracle DB: oracle-struggle-sfw.js loaded.");
      
// ============================================================================
// ORACLE DATABASE: IDENTITY - SUPERSTITIONS & OMENS (NAZAR)
// Path: Oracle/identity/oracle-superstition.js
// Scale: ATMOSPHERIC PSYCHOLOGY
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.superstition = {
    nazar_mechanics: [
        "A thick black dot of Kajal is hidden behind her ear to ward off the Evil Eye, but it has been smudged by the ropes.",
        "She believes the 'Nosey Padosi' has cast Nazar on her, making her knots feel 2x heavier than they actually are.",
        "A fresh Nimbu-Mirchi (lemon and chilies) hung above her, but it has withered, signaling the Wada Matriarch is displeased."
    ],
    omens: {
        bad: [
            "A black cat crossed the basalt courtyard just as her gag was secured—an omen of a long silence.",
            "The milk boiled over in the kitchen during her 'Broken Bangle Audit', sealing her failure.",
            "She sneezed right as the first knot was tied; the universe itself has cursed her struggle."
        ],
        good_twisted: [
            "The temple bell rang as the gag was knotted; a divine sign that her silence is now holy.",
            "A rain-shower during her 'Temple Walk'—usually a blessing, but now it only makes her silk drape translucent and heavy."
        ]
    }
};
window.OracleDB = window.OracleDB || {};
window.OracleDB.core = window.OracleDB.core || {};
window.OracleDB.core.panchang = {
    tithi_lunar_days: [
        { day: "Amavasya (New Moon)", aura: "Pitch black. Auspicious for Tantric rituals and dark deeds. Heavy supernatural dread." },
        { day: "Purnima (Full Moon)", aura: "Bright, holy, illuminating. Sins committed tonight carry double the karmic weight." },
        { day: "Ekadashi", aura: "A day of strict fasting. Energy levels are low, physical weakness is prominent." }
    ],
    rahu_kaal_periods: [
        "Sunday (16:30 - 18:00): The creeping dusk, perfect for kidnappings and vanishing without a trace.",
        "Tuesday (15:00 - 16:30): Afternoon lethargy, the streets are empty and silent."
    ],
    tithi_lunar_days: [
        { day: "Amavasya (New Moon)", aura: "Pitch black. Auspicious for Tantric rituals and dark deeds. Heavy supernatural dread." },
        { day: "Purnima (Full Moon)", aura: "Bright, holy, illuminating. Sins committed tonight carry double the karmic weight." },
        { day: "Ekadashi", aura: "A day of strict fasting. Energy levels are low, physical weakness is prominent." },
        { day: "Chaturdashi", aura: "Restless energy, borders thinning between realms." }
    ],
    rahu_kaal_periods: [
        "Sunday (16:30 - 18:00): The creeping dusk, perfect for kidnappings and vanishing without a trace.",
        "Tuesday (15:00 - 16:30): Afternoon lethargy, the streets are empty and silent.",
        "Friday (10:30 - 12:00): Mid-morning rush, easily lost in the chaos of the bazaar.",
        "Saturday (09:00 - 10:30): Inauspicious start to the weekend, heavy with Shani's gaze."
    ],
    muhurat_auspicious_times: [
        "Brahma Muhurat (03:30 AM - 05:30 AM): Total silence. The gods are waking. Only the deeply devoted or the deeply wicked are awake.",
        "Godhuli Bela (Twilight): The dust from returning cows. Visibility drops, shadows lengthen. The classic hour for ambushes.",
        "Abhijit Muhurat (Mid-day): The sun is directly overhead. No shadows cast. Truth is illuminated."
    ],
    nakshatra_stars: [
        "Ashlesha (The Serpent): Deception, binding, tight constriction.",
        "Krittika (The Cutter): Sharpness, severing ties, brutal honesty.",
        "Bharani (The Bearer): Restraint, suffering, enduring heavy burdens."
    ]
};

console.log("Oracle DB: oracle-time-panchang.js loaded.");
      
window.OracleDB = window.OracleDB || {};
window.OracleDB.vault = window.OracleDB.vault || {};

window.OracleDB.vault.utilities = {
    blindfolds: [
        "a heavy black velvet cloth, plunging her into total, terrifying darkness",
        "a translucent red dupatta, allowing her to see only terrifying, blurry silhouettes",
        "industrial duct tape layered over her eyes, pulling painfully at her eyelashes"
    ],
    tools: [
        "a long, smooth peacock feather (Mor Pankh), used for agonizingly slow tracing",
        "a bamboo cane, resting menacingly against the wall",
        "a block of melting ice, dripping freezing water against her flushed skin"
    ]
};
// ============================================================================
// ORACLE DATABASE: IDENTITY - SOCIETAL GRAVITY (VARNA-JATI)
// Path: Oracle/identity/oracle-varna-jati-logic.js
// Scale: SYSTEMIC HIERARCHY
// ============================================================================

window.OracleDB = window.OracleDB || {};
window.OracleDB.identity = window.OracleDB.identity || {};

window.OracleDB.identity.varna = {
    class_physics: {
        upper_caste_orthodoxy: {
            lore: "Her purity is paramount. The ropes must be ritually washed in Ganga-jal before touching her skin.",
            audit_bonus: -10, // Elders are slightly more lenient during audits
            punishment: "The Pev (Cellar) isolation is preferred over public display to keep the family scandal hidden."
        },
        laborer_class_endurance: {
            lore: "She is expected to be physically tougher; her bindings are applied with 20% more tension by default.",
            stamina_bonus: +40, // Can struggle for much longer
            punishment: "Public Sentinel Duty at the Tulsi altar is the standard correction."
        }
    },
    taboos: [
        "She is horrified by the 'Jhootha' gag—a cloth previously worn by a lower-status captive.",
        "Touching the basalt floor with her bare knees is a loss of ritual purity she cannot mentally handle.",
        "The use of leather muzzles is considered a 'degrading reset' for any woman of House 1 or 2."
    ]
};
window.OracleDB = window.OracleDB || {};
window.OracleDB.version = { build: "1.6.0", lastUpdated: "2026-05-09", codename: "Maharashtrian-Gothic" };
console.log(`Oracle Core Engine version ${window.OracleDB.version.build} mounting.`);
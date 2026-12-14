(() => {
    "use strict";

    const GA_MEASUREMENT_ID = "G-83DXM629Y0";
    const STORAGE_KEY = "pikatools-theme";
    const DARK_THEME = "dark";
    const LIGHT_THEME = "light";

    const TOOL_SEO_DATA = {
        "image-compressor.html": {
            name: "PikaTools Image Compressor",
            category: "MultimediaApplication",
            heading: "How to Compress Images Online (Image Ka Size Kam Kaise Kare)",
            summary:
                "Use PikaTools Image Compressor to reduce JPG, PNG, and WebP file sizes down to 20 KB, 50 KB, or 100 KB without losing visible clarity — ideal for SSC, UPSC, banking, and college admission portals.",
            steps: [
                "Tap the upload box above and choose one or multiple photos from your phone or computer.",
                "Select your target KB size or preferred compression quality level.",
                "Click Compress and download your lightweight image immediately."
            ],
            faqs: [
                {
                    q: "Image ka size 20KB ya 50KB tak kam kaise kare?",
                    a: "PikaTools Image Compressor me apni photo upload karein, target size box me 20 KB ya 50 KB enter karein, aur Compress dabakar turant download karein."
                },
                {
                    q: "Does compressing a photo reduce its clarity or upload it to a server?",
                    a: "PikaTools optimizes images directly inside your browser so your photos stay private on your device while maintaining crisp readability."
                },
                {
                    q: "Which image formats are supported?",
                    a: "You can compress JPG, JPEG, PNG, and WebP images for free with no daily limit or watermark."
                }
            ]
        },
        "image-resizer.html": {
            name: "PikaTools Image Resizer",
            category: "MultimediaApplication",
            heading: "How to Resize Image Dimensions Online (Photo Resize Kaise Kare)",
            summary:
                "Change image width and height in pixels, centimeters, or percentage for passport photos, signatures, social media posts, and online application forms in seconds.",
            steps: [
                "Upload the JPG, PNG, or WebP photo you want to resize.",
                "Enter your required width and height in pixels or choose a preset ratio.",
                "Apply the new dimensions and download your resized photo."
            ],
            faqs: [
                {
                    q: "Form bharne ke liye photo aur signature resize kaise kare?",
                    a: "Apni photo ya signature upload karein, required width aur height pixels me daalein, aur Resize dabakar turant download karein."
                },
                {
                    q: "Can I keep the original aspect ratio while resizing?",
                    a: "Yes, you can lock the aspect ratio so your image scales proportionally without stretching or distortion."
                },
                {
                    q: "Is PikaTools Image Resizer free on mobile?",
                    a: "Yes, it works smoothly on Android, iPhone, and desktop browsers without installing any app."
                }
            ]
        },
        "image-cropper.html": {
            name: "PikaTools Image Cropper",
            category: "MultimediaApplication",
            heading: "How to Crop Photos Online (Photo Crop Kaise Kare)",
            summary:
                "Trim unwanted edges and frame photos into exact square (1:1), passport, banner, or custom aspect ratios right in your browser.",
            steps: [
                "Select an image from your gallery or device.",
                "Drag the crop frame or choose an aspect ratio preset like 1:1, 4:3, or 16:9.",
                "Save and download your neatly cropped image."
            ],
            faqs: [
                {
                    q: "Passport size ya square photo crop kaise kare?",
                    a: "Photo upload karke 1:1 ya custom ratio chunein, frame ko face par set karein, aur Crop dabakar download kar lein."
                },
                {
                    q: "Does cropping lower image resolution?",
                    a: "Only the outer trimmed area is removed; the selected portion keeps its original sharpness."
                },
                {
                    q: "Are my personal photos saved anywhere?",
                    a: "No, all cropping happens locally inside your web browser."
                }
            ]
        },
        "image-converter.html": {
            name: "PikaTools Image Converter",
            category: "MultimediaApplication",
            heading: "How to Convert JPG, PNG & WebP Images Online",
            summary:
                "Convert images freely between JPG, PNG, and modern WebP formats in one click for faster websites, transparent backgrounds, or portal uploads.",
            steps: [
                "Upload one or more JPG, PNG, or WebP images.",
                "Choose your desired output format (JPG, PNG, or WebP).",
                "Convert and download your new image files instantly."
            ],
            faqs: [
                {
                    q: "WebP ya PNG photo ko JPG me kaise badle?",
                    a: "PikaTools Image Converter me file upload karein, output format JPG select karein, aur Convert dabakar download karein."
                },
                {
                    q: "Why convert JPG or PNG to WebP?",
                    a: "WebP files are up to 30–35% smaller than standard JPEGs while keeping sharp visual quality, making web pages load faster."
                },
                {
                    q: "Is there any watermark added after conversion?",
                    a: "No, all converted images are 100% clean and watermark-free."
                }
            ]
        },
        "video-compressor.html": {
            name: "PikaTools Video Compressor",
            category: "MultimediaApplication",
            heading: "How to Compress Videos Online (Video Ka Size Kam Kaise Kare)",
            summary:
                "Shrink large MP4 and WebM video files directly in your browser so you can easily share them on WhatsApp, email, or online portals.",
            steps: [
                "Select an MP4 or WebM video from your device.",
                "Choose your preferred compression balance between file size and video clarity.",
                "Start compression and save the smaller video file."
            ],
            faqs: [
                {
                    q: "WhatsApp ya email ke liye video ka size kam kaise kare?",
                    a: "Video Compressor me apna MP4 video select karein, compression level chunein, aur process complete hote hi chhoti file download kar lein."
                },
                {
                    q: "Are my videos uploaded to an external server?",
                    a: "No, PikaTools processes videos locally in your browser so private clips never leave your phone or PC."
                },
                {
                    q: "Which video formats work best?",
                    a: "Standard MP4 and WebM videos recorded on phones or cameras work smoothly."
                }
            ]
        },
        "video-editor.html": {
            name: "PikaTools Video Editor",
            category: "MultimediaApplication",
            heading: "How to Crop, Trim & Edit Videos Online (Video Edit Kaise Kare)",
            summary:
                "Crop unwanted edges from bottom, top or sides, trim clips, change playback speed, apply filters, and add text directly in your browser with zero watermark.",
            steps: [
                "Choose an MP4, WebM, or MOV video from your phone or computer.",
                "Drag the crop handles, trim start/end time, or pick speed, filters, and text.",
                "Tap Save Video and download your edited clip immediately."
            ],
            faqs: [
                {
                    q: "Video ko niche ya side se crop aur trim kaise kare?",
                    a: "Video Editor me video upload karein, Crop handles ko ungli ya mouse se drag karke frame set karein, aur Save Video dabakar download kar lein."
                },
                {
                    q: "Kya edited video par koi watermark aata hai?",
                    a: "Nahi, PikaTools Video Editor 100% free hai aur aapki video par koi watermark nahi lagata."
                },
                {
                    q: "Are my videos uploaded to any server during editing?",
                    a: "No, all video cropping, trimming, and rendering happen directly inside your browser on your device."
                }
            ]
        },
        "pdf-compressor.html": {
            name: "PikaTools PDF Compressor",
            category: "BusinessApplication",
            heading: "How to Compress PDF Files Online (PDF Ka Size Kam Kaise Kare)",
            summary:
                "Reduce heavy PDF document sizes to meet 100 KB, 200 KB, or 1 MB upload limits for government forms, resumes, and email attachments.",
            steps: [
                "Upload your PDF document into the box above.",
                "Pick a compression level (low, medium, or high compression).",
                "Click Compress PDF and download the smaller PDF immediately."
            ],
            faqs: [
                {
                    q: "PDF ka size 100KB ya 200KB tak kam kaise kare?",
                    a: "Apni PDF file upload karein, Medium ya High compression level select karein, aur Compress dabakar reduced PDF download karein."
                },
                {
                    q: "Will text remain readable after compressing a PDF?",
                    a: "Yes, PikaTools balances file size reduction with clear text and document legibility."
                },
                {
                    q: "Is PikaTools PDF Compressor free without signup?",
                    a: "Yes, you can compress PDFs free with no account registration required."
                }
            ]
        },
        "pdf-merger.html": {
            name: "PikaTools PDF Merger",
            category: "BusinessApplication",
            heading: "How to Merge PDF Files Online (Do PDF Ko Ek Kaise Banaye)",
            summary:
                "Combine two or more PDF documents, marksheets, ID proofs, or invoices into a single organized PDF file in seconds.",
            steps: [
                "Select two or more PDF files from your device.",
                "Arrange the files in the exact order you want them combined.",
                "Click Merge PDF and download your unified document."
            ],
            faqs: [
                {
                    q: "Multiple PDF files ko ek PDF me merge kaise kare?",
                    a: "PDF Merger me apni saari PDF files ek saath select karein, unka order set karein, aur Merge dabakar single PDF download karein."
                },
                {
                    q: "Is there any limit on how many PDFs I can combine?",
                    a: "You can combine multiple PDFs at once depending on your device browser memory, completely free."
                },
                {
                    q: "Are my merged documents stored online?",
                    a: "No, merging runs directly in your browser for complete document privacy."
                }
            ]
        },
        "pdf-organize.html": {
            name: "PikaTools PDF Organize",
            category: "BusinessApplication",
            heading: "How to Reorder & Organize PDF Pages Online",
            summary:
                "Rearrange pages, delete blank or unwanted pages, and rotate individual pages inside any PDF document cleanly.",
            steps: [
                "Upload the PDF file whose pages you want to organize.",
                "Drag pages into your preferred order, rotate them, or remove extra pages.",
                "Save and download your newly organized PDF."
            ],
            faqs: [
                {
                    q: "PDF ke pages ka order kaise badle ya extra page kaise hataye?",
                    a: "PDF Organize me file kholein, pages ko drag karke sahi sequence me lagayein ya delete icon se unwanted page hatakar save karein."
                },
                {
                    q: "Can I rotate just one upside-down page inside a PDF?",
                    a: "Yes, you can rotate individual pages without affecting the rest of the document."
                },
                {
                    q: "Does organizing change the original page quality?",
                    a: "No, your text and images remain crisp and unchanged."
                }
            ]
        },
        "pdf-splitter.html": {
            name: "PikaTools PDF Splitter",
            category: "BusinessApplication",
            heading: "How to Split PDF Pages Online (PDF Se Page Alag Kaise Kare)",
            summary:
                "Extract specific page ranges or split a multi-page PDF into separate single-page PDF files quickly.",
            steps: [
                "Upload the PDF document you want to split.",
                "Choose specific page numbers, a page range, or split every page individually.",
                "Click Split PDF and download your extracted files."
            ],
            faqs: [
                {
                    q: "Badi PDF me se sirf 1 ya 2 page alag kaise nikale?",
                    a: "PDF Splitter me apni PDF upload karein, jo page number chahiye wo select karein, aur Split dabakar nayi PDF download karein."
                },
                {
                    q: "Can I extract every page as its own separate PDF?",
                    a: "Yes, you can split all pages into individual PDF files in one go."
                },
                {
                    q: "Is the original PDF modified?",
                    a: "No, your original file stays untouched on your device."
                }
            ]
        },
        "pdf-rotate.html": {
            name: "PikaTools PDF Rotate",
            category: "BusinessApplication",
            heading: "How to Rotate PDF Pages Permanently Online",
            summary:
                "Fix sideways or upside-down scanned PDF documents by rotating pages 90, 180, or 270 degrees and saving permanently.",
            steps: [
                "Select the scanned or sideways PDF file.",
                "Rotate pages clockwise or counter-clockwise until oriented properly.",
                "Save and download the permanently rotated PDF."
            ],
            faqs: [
                {
                    q: "Ulte ya tedhe scan hue PDF page ko seedha kaise kare?",
                    a: "PDF Rotate me file upload karein, 90° ya 180° rotate button dabakar page ko seedha karein aur save kar lein."
                },
                {
                    q: "Will the rotation stay saved when I open the PDF later?",
                    a: "Yes, PikaTools saves the updated orientation permanently inside the PDF file."
                },
                {
                    q: "Does rotating a PDF work on mobile phones?",
                    a: "Yes, it works directly in mobile Chrome, Brave, and Safari."
                }
            ]
        },
        "pdf-page-numbers.html": {
            name: "PikaTools PDF Page Numbers",
            category: "BusinessApplication",
            heading: "How to Add Page Numbers to a PDF Online",
            summary:
                "Insert clean, customizable page numbers to reports, assignments, legal drafts, and study notes in seconds.",
            steps: [
                "Upload the PDF document you want to number.",
                "Pick the page number position (header or footer) and starting number.",
                "Apply page numbers and download your updated PDF."
            ],
            faqs: [
                {
                    q: "PDF file me page number kaise lagaye?",
                    a: "PDF Page Numbers tool me apni PDF upload karein, position (top ya bottom) chunein, aur Apply dabakar numbered PDF download karein."
                },
                {
                    q: "Can I choose where the numbers appear on the page?",
                    a: "Yes, you can place numbers at the bottom or top corners/center of your pages."
                },
                {
                    q: "Are my academic or office documents kept private?",
                    a: "Yes, numbering happens locally in your browser without uploading files to external storage."
                }
            ]
        },
        "pdf-password.html": {
            name: "PikaTools PDF Password Protect",
            category: "BusinessApplication",
            heading: "How to Add Password to PDF Online (PDF Me Password Kaise Lagaye)",
            summary:
                "Lock sensitive bank statements, certificates, and confidential PDF documents with strong password encryption.",
            steps: [
                "Upload the PDF document you want to lock.",
                "Enter a strong password and confirm it.",
                "Click Protect PDF and download your password-locked file."
            ],
            faqs: [
                {
                    q: "PDF file ko password se lock kaise kare?",
                    a: "PDF Password tool me apni file chunein, apna password type karein, aur Protect dabakar locked PDF download karein."
                },
                {
                    q: "Is my password sent to any server?",
                    a: "No, encryption happens right inside your browser so nobody else sees your password or document."
                },
                {
                    q: "Will the locked PDF ask for a password on all devices?",
                    a: "Yes, anyone opening the downloaded PDF on mobile or PC will need the password."
                }
            ]
        },
        "pdf-unlock.html": {
            name: "PikaTools PDF Unlock",
            category: "BusinessApplication",
            heading: "How to Unlock Password-Protected PDF Online",
            summary:
                "Remove password prompts from your own bank statements, e-Aadhaar, or bills (using your known password) for easy printing and sharing.",
            steps: [
                "Upload your password-protected PDF file.",
                "Enter the current password of the PDF to authorize unlocking.",
                "Download an unlocked copy that opens without asking for a password."
            ],
            faqs: [
                {
                    q: "Apni PDF ka password permanently kaise hataye?",
                    a: "PDF Unlock me file upload karein, uska sahi password ek baar daalein, aur bina password wali unlocked PDF download kar lein."
                },
                {
                    q: "Can this tool unlock a PDF if I know the password?",
                    a: "Yes, once you enter the valid password, it creates a clean unlocked version for convenient access."
                },
                {
                    q: "Is it safe to unlock bank statements here?",
                    a: "Yes, the unlocking process runs locally inside your browser."
                }
            ]
        },
        "pdf-watermark.html": {
            name: "PikaTools PDF Watermark",
            category: "BusinessApplication",
            heading: "How to Add Text or Logo Watermark to PDF Online",
            summary:
                "Protect your notes, sample documents, and brand PDFs by stamping custom text or image watermarks across pages.",
            steps: [
                "Upload the PDF document you want to brand or protect.",
                "Type your watermark text or upload a logo and adjust opacity/position.",
                "Apply the watermark and download your PDF."
            ],
            faqs: [
                {
                    q: "PDF notes ya document par apna naam ya watermark kaise lagaye?",
                    a: "PDF Watermark tool kholein, PDF select karein, apna text ya logo daalkar opacity set karein aur download kar lein."
                },
                {
                    q: "Can I adjust the transparency of the watermark?",
                    a: "Yes, you can customize opacity, size, and placement so the underlying text stays easy to read."
                },
                {
                    q: "Does PikaTools add its own branding watermark?",
                    a: "Never — only the watermark you create is applied."
                }
            ]
        },
        "pdf-signature.html": {
            name: "PikaTools PDF Signature",
            category: "BusinessApplication",
            heading: "How to Sign a PDF Online (PDF Me Signature Kaise Kare)",
            summary:
                "Draw your handwritten signature with finger or mouse, or upload a signature image and place it onto any PDF form or agreement.",
            steps: [
                "Upload the PDF document that needs your signature.",
                "Draw your signature on the pad or upload a transparent signature photo.",
                "Drag and resize the signature onto the right spot and download the signed PDF."
            ],
            faqs: [
                {
                    q: "Mobile se PDF document par signature kaise kare?",
                    a: "PDF Signature tool me PDF kholein, screen par apni ungli se sign draw karein ya photo upload karein, sahi jagah rakh kar save karein."
                },
                {
                    q: "Are my signatures saved on PikaTools servers?",
                    a: "No, your signature and PDF stay strictly inside your browser."
                },
                {
                    q: "Can I place signatures on multiple pages?",
                    a: "Yes, you can position your signature on any page of the document."
                }
            ]
        },
        "pdf-to-jpg.html": {
            name: "PikaTools PDF to JPG",
            category: "BusinessApplication",
            heading: "How to Convert PDF to JPG Images Online (PDF Ko JPG Me Kaise Badle)",
            summary:
                "Turn every page of a PDF document into high-resolution JPG images ready to share on WhatsApp or upload to image-only portals.",
            steps: [
                "Upload the PDF file you want to convert into photos.",
                "Preview the rendered pages and select your preferred image quality.",
                "Download individual JPG pages or all pages at once."
            ],
            faqs: [
                {
                    q: "PDF file ke pages ko JPG photo me kaise badle?",
                    a: "PDF to JPG tool me apni PDF upload karein — har page high-quality JPG image me badal jayega jise aap turant download kar sakte hain."
                },
                {
                    q: "Will text inside the converted JPG look sharp?",
                    a: "Yes, pages are rendered at crisp resolution so text and diagrams remain clear."
                },
                {
                    q: "Is PDF to JPG free without page limits?",
                    a: "Yes, you can convert multi-page PDFs directly in your browser for free."
                }
            ]
        },
        "jpg-to-pdf.html": {
            name: "PikaTools JPG to PDF",
            category: "BusinessApplication",
            heading: "How to Convert JPG Photos to PDF Online (Photo Se PDF Kaise Banaye)",
            summary:
                "Combine one or multiple JPG, PNG, or WebP photos into a clean, single PDF document for assignments, ID documents, and forms.",
            steps: [
                "Select one or multiple photos from your phone gallery or PC.",
                "Arrange the images in the exact order you want them in the PDF.",
                "Click Convert to PDF and download your finished PDF document."
            ],
            faqs: [
                {
                    q: "Gallery ki photos se ek PDF file kaise banaye?",
                    a: "JPG to PDF tool kholein, apni saari photos select karein, order set karein, aur Convert dabakar PDF download kar lein."
                },
                {
                    q: "Can I combine PNG and WebP photos along with JPGs?",
                    a: "Yes, JPG, JPEG, PNG, and WebP images can all be combined into one PDF."
                },
                {
                    q: "Are my photos uploaded online when creating a PDF?",
                    a: "No, PDF generation happens privately inside your browser."
                }
            ]
        }
    };

    function initGoogleAnalytics() {
        if (!GA_MEASUREMENT_ID || document.getElementById("pika-ga-script")) return;

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() {
            window.dataLayer.push(arguments);
        };
        window.gtag("js", new Date());
        window.gtag("config", GA_MEASUREMENT_ID);

        const script = document.createElement("script");
        script.id = "pika-ga-script";
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
        (document.head || document.documentElement).appendChild(script);
    }

    function getCurrentToolData() {
        const path = window.location.pathname || "";
        const fileName = path.split("/").pop();
        if (!fileName || !TOOL_SEO_DATA[fileName]) return null;
        return { fileName, data: TOOL_SEO_DATA[fileName] };
    }

    function injectToolJsonLd() {
        const current = getCurrentToolData();
        if (!current || document.getElementById("pika-tool-jsonld")) return;

        const { fileName, data } = current;
        const pageUrl = `https://pikatools.online/tools/${fileName}`;

        const schema = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "SoftwareApplication",
                    "name": data.name,
                    "applicationCategory": data.category,
                    "operatingSystem": "Web, Android, iOS, Windows, macOS",
                    "url": pageUrl,
                    "description": data.summary,
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "INR"
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "PikaTools",
                        "url": "https://pikatools.online/"
                    }
                },
                {
                    "@type": "FAQPage",
                    "mainEntity": data.faqs.map((item) => ({
                        "@type": "Question",
                        "name": item.q,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": item.a
                        }
                    }))
                }
            ]
        };

        const ldScript = document.createElement("script");
        ldScript.type = "application/ld+json";
        ldScript.id = "pika-tool-jsonld";
        ldScript.textContent = JSON.stringify(schema);
        (document.head || document.documentElement).appendChild(ldScript);
    }

    function mountToolSeoGuide() {
        const current = getCurrentToolData();
        if (!current || document.getElementById("pikaToolSeoGuide")) return;

        const { data } = current;

        const section = document.createElement("section");
        section.id = "pikaToolSeoGuide";
        section.className = "pika-seo-guide is-collapsed";
        section.setAttribute("aria-label", "Tool Guide and Frequently Asked Questions");

        const stepsHtml = data.steps
            .map((step) => `<li>${step}</li>`)
            .join("");

        const faqsHtml = data.faqs
            .map(
                (item) => `
            <details class="pika-seo-faq">
                <summary>
                    <span>${item.q}</span>
                    <span class="pika-seo-plus">+</span>
                </summary>
                <p>${item.a}</p>
            </details>`
            )
            .join("");

        section.innerHTML = `
            <div class="pika-seo-header">
                <div class="pika-seo-badge">✦ QUICK GUIDE &amp; FAQ</div>
                <button type="button" class="pika-seo-toggle" aria-expanded="false" aria-controls="pikaSeoBody" aria-label="Toggle Quick Guide and FAQ">
                    <span class="pika-seo-toggle-text">Show</span>
                    <span class="pika-seo-toggle-icon">▾</span>
                </button>
            </div>
            <div class="pika-seo-body" id="pikaSeoBody">
                <h2>${data.heading}</h2>
                <p class="pika-seo-summary">${data.summary}</p>
                <ol class="pika-seo-steps">${stepsHtml}</ol>
                <div class="pika-seo-faqs">${faqsHtml}</div>
            </div>
        `;

        const headerEl = section.querySelector(".pika-seo-header");
        const toggleBtn = section.querySelector(".pika-seo-toggle");
        const toggleText = section.querySelector(".pika-seo-toggle-text");

        headerEl.addEventListener("click", () => {
            const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
            const nextState = !isOpen;
            section.classList.toggle("is-collapsed", !nextState);
            toggleBtn.setAttribute("aria-expanded", String(nextState));
            if (toggleText) toggleText.textContent = nextState ? "Hide" : "Show";
        });

        const privacyBox = document.querySelector(".privacy");
        if (privacyBox && privacyBox.parentElement) {
            privacyBox.insertAdjacentElement("afterend", section);
            return;
        }

        const container = document.querySelector("main .container, main, .container, .wrap");
        const footer = document.querySelector("footer");
        if (container) {
            container.appendChild(section);
        } else if (footer && footer.parentElement) {
            footer.parentElement.insertBefore(section, footer);
        } else {
            document.body.appendChild(section);
        }
    }

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === DARK_THEME || saved === LIGHT_THEME) return saved;
        } catch (_) {}
        return window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
            ? DARK_THEME
            : LIGHT_THEME;
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (_) {}
    }

    function updateMetaThemeColor(isDark) {
        let meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }
        meta.setAttribute("content", isDark ? "#161210" : "#fffaf5");
    }

    function applyTheme(theme) {
        const isDark = theme === DARK_THEME;
        if (isDark) {
            document.documentElement.setAttribute("data-theme", DARK_THEME);
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        updateMetaThemeColor(isDark);
        syncToggleButtons(isDark);
    }

    function syncToggleButtons(isDark) {
        document.querySelectorAll(".pika-theme-btn").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute(
                "aria-label",
                isDark ? "Switch to Day Mode" : "Switch to Night Mode"
            );
            btn.setAttribute(
                "title",
                isDark ? "Switch to Day Mode" : "Switch to Night Mode"
            );
            const icon = btn.querySelector(".pika-theme-icon");
            const text = btn.querySelector(".pika-theme-text");
            if (icon) icon.textContent = isDark ? "☀️" : "🌙";
            if (text) text.textContent = isDark ? "Day" : "Night";
        });
    }

    function toggleTheme() {
        const currentIsDark =
            document.documentElement.getAttribute("data-theme") === DARK_THEME;
        const next = currentIsDark ? LIGHT_THEME : DARK_THEME;
        saveTheme(next);
        applyTheme(next);
    }

    function injectThemeStyles() {
        if (document.getElementById("pika-theme-styles")) return;

        const style = document.createElement("style");
        style.id = "pika-theme-styles";
        style.textContent = `
.pika-theme-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 38px;
    padding: 0 13px;
    border: 1px solid rgba(111, 77, 62, 0.18);
    border-radius: 999px;
    background: #fffaf4;
    color: #543b30;
    font-family: "Nunito", sans-serif;
    font-size: 12.5px;
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(74, 50, 35, 0.06);
    transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    flex-shrink: 0;
}

.pika-theme-btn:hover {
    background: #f5e6da;
    transform: translateY(-1px);
}

.pika-theme-btn:active {
    transform: scale(0.96);
}

.pika-theme-icon {
    font-size: 14px;
    line-height: 1;
}

.pika-header-controls {
    display: flex;
    align-items: center;
    gap: 12px;
}

.pika-topbar-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.pika-theme-floating {
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 9999;
}

.pika-seo-guide {
    max-width: 760px;
    width: calc(100% - 28px);
    margin: 18px auto 30px;
    padding: 20px;
    border-radius: 20px;
    background: #fffdf9;
    border: 1px solid rgba(111, 77, 62, 0.12);
    box-shadow: 0 10px 28px rgba(91, 62, 49, 0.06);
    font-family: "Nunito", sans-serif;
    text-align: left;
    transition: padding 0.2s ease;
}

.pika-seo-guide.is-collapsed {
    padding: 13px 18px;
}

.pika-seo-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
}

.pika-seo-guide:not(.is-collapsed) .pika-seo-header {
    margin-bottom: 12px;
}

.pika-seo-badge {
    display: inline-flex;
    align-items: center;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #bd7252;
    margin: 0;
}

.pika-seo-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 28px;
    padding: 0 11px;
    border-radius: 999px;
    border: 1px solid rgba(111, 77, 62, 0.16);
    background: #fbe4d6;
    color: #b85d3d;
    font-family: "Nunito", sans-serif;
    font-size: 11.5px;
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.18s ease, transform 0.18s ease;
}

.pika-seo-toggle:hover {
    background: #f6d5c1;
}

.pika-seo-toggle-icon {
    display: inline-block;
    font-size: 11px;
    transition: transform 0.2s ease;
}

.pika-seo-toggle[aria-expanded="true"] .pika-seo-toggle-icon {
    transform: rotate(180deg);
}

.pika-seo-guide.is-collapsed .pika-seo-body {
    display: none;
}

.pika-seo-guide h2 {
    margin: 0 0 8px;
    font-size: 1.14rem;
    line-height: 1.35;
    color: #3f302a;
}

.pika-seo-summary {
    margin: 0 0 14px;
    font-size: 0.94rem;
    line-height: 1.65;
    color: #6f5d54;
}

.pika-seo-steps {
    margin: 0 0 16px;
    padding-left: 20px;
    color: #5b4a42;
    font-size: 0.92rem;
    line-height: 1.65;
}

.pika-seo-steps li {
    margin-bottom: 5px;
}

.pika-seo-faqs {
    border-top: 1px solid rgba(111, 77, 62, 0.12);
    padding-top: 8px;
}

.pika-seo-faq {
    border-bottom: 1px solid rgba(111, 77, 62, 0.1);
}

.pika-seo-faq:last-child {
    border-bottom: 0;
}

.pika-seo-faq summary {
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 4px;
    cursor: pointer;
    font-size: 0.94rem;
    font-weight: 700;
    color: #3f302a;
}

.pika-seo-faq summary::-webkit-details-marker {
    display: none;
}

.pika-seo-plus {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fbe4d6;
    color: #c86f4e;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    transition: transform 0.2s ease;
}

.pika-seo-faq[open] .pika-seo-plus {
    transform: rotate(45deg);
    background: #ee8c5d;
    color: #fff;
}

.pika-seo-faq p {
    margin: 0 0 12px;
    padding: 11px 14px;
    border-radius: 14px;
    background: #fff4eb;
    color: #6f5d54;
    font-size: 0.9rem;
    line-height: 1.6;
}

@media (max-width: 600px) {
    .pika-theme-btn {
        height: 36px;
        padding: 0 11px;
        font-size: 12px;
    }
    .pika-header-controls {
        gap: 8px;
    }
    .pika-seo-guide {
        padding: 18px 16px;
        border-radius: 18px;
    }
    .pika-seo-guide.is-collapsed {
        padding: 12px 15px;
    }
}

html[data-theme="dark"] {
    color-scheme: dark;
    --bg: #161210;
    --card: #211b18;
    --soft: #2a221e;
    --surface: #211b18;
    --surface-soft: #2a221e;
    --text: #f5ebe4;
    --brown: #f5ebe4;
    --brown2: #d8c7bc;
    --muted: #b4a297;
    --accent: #c5825e;
    --accent-dark: #e29e79;
    --accent-soft: #332721;
    --border: #382d27;
    --line: #382d27;
    --dash: #52423a;
    --success: #639470;
    --danger: #d46a5d;
}

html[data-theme="dark"],
html[data-theme="dark"] body {
    background-color: #161210 !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .pika-theme-btn {
    background: #2a221e !important;
    border-color: #463831 !important;
    color: #f5ebe4 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .pika-theme-btn:hover {
    background: #362b26 !important;
}

html[data-theme="dark"] .pika-seo-guide {
    background: #211b18 !important;
    border-color: #382d27 !important;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3) !important;
}

html[data-theme="dark"] .pika-seo-badge {
    color: #e29e79 !important;
}

html[data-theme="dark"] .pika-seo-toggle {
    background: #332721 !important;
    border-color: #4a3930 !important;
    color: #e8b090 !important;
}

html[data-theme="dark"] .pika-seo-toggle:hover {
    background: #3e3029 !important;
}

html[data-theme="dark"] .pika-seo-guide h2,
html[data-theme="dark"] .pika-seo-faq summary {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .pika-seo-summary,
html[data-theme="dark"] .pika-seo-steps {
    color: #b4a297 !important;
}

html[data-theme="dark"] .pika-seo-faqs,
html[data-theme="dark"] .pika-seo-faq {
    border-color: #352b25 !important;
}

html[data-theme="dark"] .pika-seo-plus {
    background: #362922 !important;
    color: #e29e79 !important;
}

html[data-theme="dark"] .pika-seo-faq[open] .pika-seo-plus {
    background: #c5825e !important;
    color: #fff !important;
}

html[data-theme="dark"] .pika-seo-faq p {
    background: #2a221e !important;
    color: #cbbab0 !important;
}

html[data-theme="dark"] .site-header {
    background: rgba(22, 18, 16, 0.92) !important;
    border-bottom-color: #322823 !important;
}

html[data-theme="dark"] .brand,
html[data-theme="dark"] .brand-name,
html[data-theme="dark"] .footer-logo span:last-child {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .desktop-nav a {
    color: #cbbab0 !important;
}

html[data-theme="dark"] .desktop-nav a:hover {
    color: #f5ebe4 !important;
    background: #2a221e !important;
}

html[data-theme="dark"] .menu-btn {
    background: #2a221e !important;
    border-color: #42352e !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .mobile-menu {
    background: #211b18 !important;
    border-color: #382d27 !important;
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45) !important;
}

html[data-theme="dark"] .mobile-menu a {
    color: #e6d8cf !important;
    border-bottom-color: #312722 !important;
}

html[data-theme="dark"] .hero,
html[data-theme="dark"] .tools-section,
html[data-theme="dark"] .guide-section,
html[data-theme="dark"] .faq-section {
    background: transparent !important;
}

html[data-theme="dark"] .eyebrow,
html[data-theme="dark"] .section-kicker,
html[data-theme="dark"] .back-btn {
    color: #e29e79 !important;
}

html[data-theme="dark"] h1,
html[data-theme="dark"] h2,
html[data-theme="dark"] h3,
html[data-theme="dark"] .tool-title,
html[data-theme="dark"] .tool-name {
    color: #f6ece5 !important;
}

html[data-theme="dark"] .hero p,
html[data-theme="dark"] .intro p,
html[data-theme="dark"] .section-heading p,
html[data-theme="dark"] .section-note,
html[data-theme="dark"] .drop-zone p,
html[data-theme="dark"] .drop-zone small,
html[data-theme="dark"] .drop-hint,
html[data-theme="dark"] .status,
html[data-theme="dark"] .engine-status {
    color: #b4a297 !important;
}

html[data-theme="dark"] .search-box {
    background: #211b18 !important;
    border-color: #3d312b !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .search-box input {
    background: transparent !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .search-box input::placeholder {
    color: #938278 !important;
}

html[data-theme="dark"] .clear-search {
    background: #332721 !important;
    color: #e6d8cf !important;
}

html[data-theme="dark"] .search-results {
    background: #211b18 !important;
    border-color: #3d312b !important;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45) !important;
}

html[data-theme="dark"] .search-result-item {
    border-bottom-color: #312722 !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .search-result-item:hover {
    background: #2c231f !important;
}

html[data-theme="dark"] .result-name {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .result-desc {
    color: #b4a297 !important;
}

html[data-theme="dark"] .search-hints button {
    background: #241d1a !important;
    border-color: #3c302a !important;
    color: #dccbc0 !important;
}

html[data-theme="dark"] .search-hints button:hover {
    background: #342923 !important;
    color: #fff !important;
}

html[data-theme="dark"] .ad-placeholder {
    background: #1d1815 !important;
    border-color: #342a24 !important;
    color: #8b7b72 !important;
}

html[data-theme="dark"] .tool-card,
html[data-theme="dark"] .guide-card,
html[data-theme="dark"] .faq-accordion,
html[data-theme="dark"] .card,
html[data-theme="dark"] .compressor-card,
html[data-theme="dark"] .resizer-card,
html[data-theme="dark"] .cropper-card,
html[data-theme="dark"] .converter-card,
html[data-theme="dark"] .legal-card {
    background: #211b18 !important;
    border-color: #382d27 !important;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.32) !important;
}

html[data-theme="dark"] .tool-card:hover {
    background: #28211d !important;
    border-color: #4f3f36 !important;
}

html[data-theme="dark"] .tool-icon,
html[data-theme="dark"] .group-icon,
html[data-theme="dark"] .file-icon,
html[data-theme="dark"] .file-thumb-fallback,
html[data-theme="dark"] .result-icon {
    background: #322620 !important;
    color: #e8b090 !important;
}

html[data-theme="dark"] .tool-content p,
html[data-theme="dark"] .guide-card p,
html[data-theme="dark"] .legal-card p,
html[data-theme="dark"] .legal-card li {
    color: #b4a297 !important;
}

html[data-theme="dark"] .tool-arrow {
    color: #9e8c82 !important;
}

html[data-theme="dark"] .section-toggle-btn {
    background: #2a221e !important;
    border-color: #463831 !important;
    color: #f0dfd5 !important;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28) !important;
}

html[data-theme="dark"] .section-toggle-btn:hover {
    background: #362b26 !important;
}

html[data-theme="dark"] .faq-item {
    border-bottom-color: #352b25 !important;
}

html[data-theme="dark"] .faq-question {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .faq-question:hover {
    background: #2b221e !important;
}

html[data-theme="dark"] .faq-icon {
    background: #362922 !important;
    color: #e29e79 !important;
}

html[data-theme="dark"] .faq-answer p {
    background: #2a221e !important;
    color: #cbbab0 !important;
}

html[data-theme="dark"] .why-section {
    background: #1b1613 !important;
    border-top: 1px solid #302621 !important;
    border-bottom: 1px solid #302621 !important;
}

html[data-theme="dark"] .feature {
    background: #241d1a !important;
    border-color: #382d27 !important;
}

html[data-theme="dark"] .feature strong {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .feature small {
    color: #b4a297 !important;
}

html[data-theme="dark"] .site-footer {
    background: #14100e !important;
    border-top-color: #2d241f !important;
}

html[data-theme="dark"] .footer-brand p,
html[data-theme="dark"] .footer-links a,
html[data-theme="dark"] .footer-bottom,
html[data-theme="dark"] footer a {
    color: #a9978c !important;
}

html[data-theme="dark"] .footer-links strong {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .footer-links a:hover {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .back-btn[href="../index.html"] {
    background-color: #2a221e !important;
    border-color: #42352e !important;
}

html[data-theme="dark"] .drop-zone {
    background: #1c1714 !important;
    border-color: #4d3e36 !important;
}

html[data-theme="dark"] .drop-zone:hover,
html[data-theme="dark"] .drop-zone.dragging {
    background: #29211d !important;
    border-color: #c5825e !important;
}

html[data-theme="dark"] .upload-icon {
    background: #322620 !important;
    color: #e8b090 !important;
}

html[data-theme="dark"] .selection-topbar,
html[data-theme="dark"] .multi-list-box,
html[data-theme="dark"] .level-section,
html[data-theme="dark"] .progress-box,
html[data-theme="dark"] .setting-block,
html[data-theme="dark"] .pdf-note,
html[data-theme="dark"] .canvas-wrap,
html[data-theme="dark"] .preview-area,
html[data-theme="dark"] .toolbar {
    background: #28201c !important;
    border-color: #3b302a !important;
}

html[data-theme="dark"] .file-item,
html[data-theme="dark"] .result-item,
html[data-theme="dark"] .page-card,
html[data-theme="dark"] .pdf-item,
html[data-theme="dark"] .image-item {
    background: #2c231f !important;
    border-color: #41342e !important;
}

html[data-theme="dark"] .file-name,
html[data-theme="dark"] .file-meta strong,
html[data-theme="dark"] .result-item-info strong,
html[data-theme="dark"] .result-row strong,
html[data-theme="dark"] .selection-count,
html[data-theme="dark"] .settings label,
html[data-theme="dark"] .option-field label,
html[data-theme="dark"] .dimension-field label {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .file-meta,
html[data-theme="dark"] .file-meta span,
html[data-theme="dark"] .result-size,
html[data-theme="dark"] .result-item-info span,
html[data-theme="dark"] .result-row span,
html[data-theme="dark"] .image-info,
html[data-theme="dark"] .video-info {
    color: #b4a297 !important;
}

html[data-theme="dark"] .image-info,
html[data-theme="dark"] .video-info {
    background: #28201c !important;
}

html[data-theme="dark"] .result {
    background: #271f1b !important;
    border-color: #3d312b !important;
}

html[data-theme="dark"] .result-summary {
    border-bottom-color: #3d312b !important;
}

html[data-theme="dark"] .size-input,
html[data-theme="dark"] .input-wrap,
html[data-theme="dark"] input[type="text"],
html[data-theme="dark"] input[type="number"],
html[data-theme="dark"] input[type="password"],
html[data-theme="dark"] textarea,
html[data-theme="dark"] select {
    background: #1a1512 !important;
    border-color: #43362f !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .size-input input,
html[data-theme="dark"] .input-wrap input {
    background: transparent !important;
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .quick-sizes button,
html[data-theme="dark"] .format-btn,
html[data-theme="dark"] .ratio-btn,
html[data-theme="dark"] .mode-btn,
html[data-theme="dark"] .mini-btn,
html[data-theme="dark"] .reset-btn,
html[data-theme="dark"] .secondary-btn,
html[data-theme="dark"] .cancel-btn,
html[data-theme="dark"] .tool-btn {
    background: #2b221e !important;
    border-color: #43362f !important;
    color: #eadbd2 !important;
}

html[data-theme="dark"] .quick-sizes button:hover,
html[data-theme="dark"] .format-btn:hover,
html[data-theme="dark"] .ratio-btn:hover,
html[data-theme="dark"] .mini-btn:hover,
html[data-theme="dark"] .reset-btn:hover,
html[data-theme="dark"] .secondary-btn:hover {
    background: #382c26 !important;
}

html[data-theme="dark"] .format-btn.active,
html[data-theme="dark"] .ratio-btn.active,
html[data-theme="dark"] .mode-btn.active {
    background: #3d2c23 !important;
    border-color: #c5825e !important;
    color: #fff !important;
}

html[data-theme="dark"] .remove-item-btn,
html[data-theme="dark"] .result-one-btn {
    background: #3a2c25 !important;
    color: #f0cfc0 !important;
}

html[data-theme="dark"] .progress-circle::before {
    background: #2c231f !important;
}

html[data-theme="dark"] .progress-circle span {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .privacy {
    background: #241d19 !important;
    border: 1px solid #382d27 !important;
    color: #e6d8cf !important;
}

html[data-theme="dark"] .privacy strong,
html[data-theme="dark"] .privacy b {
    color: #f5ebe4 !important;
}

html[data-theme="dark"] .privacy p {
    color: #b4a297 !important;
}
`;
        document.head.appendChild(style);
    }

    function createToggleButton() {
        const isDark =
            document.documentElement.getAttribute("data-theme") === DARK_THEME;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "pikaThemeToggle";
        btn.className = "pika-theme-btn";
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute(
            "aria-label",
            isDark ? "Switch to Day Mode" : "Switch to Night Mode"
        );
        btn.setAttribute(
            "title",
            isDark ? "Switch to Day Mode" : "Switch to Night Mode"
        );
        btn.innerHTML = `<span class="pika-theme-icon">${isDark ? "☀️" : "🌙"}</span><span class="pika-theme-text">${isDark ? "Day" : "Night"}</span>`;
        btn.addEventListener("click", toggleTheme);
        return btn;
    }

    function mountToggleButton() {
        if (document.getElementById("pikaThemeToggle")) return;

        const btn = createToggleButton();

        const headerInner = document.querySelector(".site-header .header-inner");
        if (headerInner) {
            const controls = document.createElement("div");
            controls.className = "pika-header-controls";
            const nav = headerInner.querySelector(".desktop-nav");
            const menuBtn = headerInner.querySelector(".menu-btn");
            if (nav) controls.appendChild(nav);
            controls.appendChild(btn);
            if (menuBtn) controls.appendChild(menuBtn);
            headerInner.appendChild(controls);
            return;
        }

        const topbar = document.querySelector(".topbar");
        if (topbar) {
            const children = Array.from(topbar.children);
            if (
                children.length === 2 &&
                children[0].classList.contains("brand") &&
                children[1].classList.contains("back-btn")
            ) {
                const actions = document.createElement("div");
                actions.className = "pika-topbar-actions";
                actions.appendChild(btn);
                actions.appendChild(children[1]);
                topbar.appendChild(actions);
            } else {
                btn.style.marginLeft = "auto";
                topbar.appendChild(btn);
            }
            return;
        }

        const toolHeader = document.querySelector(".tool-header");
        if (toolHeader) {
            btn.style.marginLeft = "auto";
            toolHeader.appendChild(btn);
            return;
        }

        const genericHeader = document.querySelector("header");
        if (genericHeader) {
            btn.style.marginLeft = "auto";
            genericHeader.appendChild(btn);
            return;
        }

        btn.classList.add("pika-theme-floating");
        document.body.appendChild(btn);
    }

    function onDomReady() {
        mountToggleButton();
        mountToolSeoGuide();
    }

    initGoogleAnalytics();
    injectToolJsonLd();
    injectThemeStyles();
    applyTheme(getSavedTheme());

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onDomReady);
    } else {
        onDomReady();
    }
})();
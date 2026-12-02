const fileInput = document.getElementById("fileInput");
if (fileInput) {
    fileInput.multiple = true;
    fileInput.setAttribute("multiple", "multiple");
}

const dropZone = document.getElementById("dropZone");
const workspace = document.getElementById("workspace");
const selectionCount = document.getElementById("selectionCount");
const addMoreBtn = document.getElementById("addMoreBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const singlePreviewBox = document.getElementById("singlePreviewBox");
const previewVideo = document.getElementById("previewVideo");
const originalName = document.getElementById("originalName");
const originalMeta = document.getElementById("originalMeta");

const multiListBox = document.getElementById("multiListBox");
const fileList = document.getElementById("fileList");

const targetSize = document.getElementById("targetSize");
const resolution = document.getElementById("resolution");
const audioMode = document.getElementById("audioMode");
const compressBtn = document.getElementById("compressBtn");

const progressBox = document.getElementById("progressBox");
const progressLabel = document.getElementById("progressLabel");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const cancelBtn = document.getElementById("cancelBtn");

const result = document.getElementById("result");
const resultOriginal = document.getElementById("resultOriginal");
const resultCompressed = document.getElementById("resultCompressed");
const resultReduction = document.getElementById("resultReduction");
const resultList = document.getElementById("resultList");

const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");
const statusText = document.getElementById("status");

let selectedItems = [];
let compressedOutputs = [];
let objectURLs = [];
let isCompressing = false;
let cancelRequested = false;
let activeCleanup = null;

function trackURL(fileOrBlob) {
    const url = URL.createObjectURL(fileOrBlob);
    objectURLs.push(url);
    return url;
}

function revokeAllURLs() {
    objectURLs.forEach(url => URL.revokeObjectURL(url));
    objectURLs = [];
}

function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "0:00";
    const total = Math.round(sec);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setStatus(message) {
    statusText.textContent = message || "";
}

function updateProgressUI(label, pct) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    progressLabel.textContent = label;
    progressPercent.textContent = clamped + "%";
    progressFill.style.width = clamped + "%";
}

function unloadPreviewDecoder() {
    try {
        previewVideo.pause();
        previewVideo.removeAttribute("src");
        previewVideo.load();
    } catch (_) {}
}

function restorePreviewDecoder() {
    if (selectedItems.length === 1) {
        revokeAllURLs();
        previewVideo.src = trackURL(selectedItems[0].file);
    }
}

function readVideoMetadata(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;

        const finish = (meta) => {
            URL.revokeObjectURL(url);
            video.removeAttribute("src");
            video.load();
            resolve(meta);
        };

        video.onloadedmetadata = () => {
            const duration = video.duration || 1;
            const width = video.videoWidth || 1280;
            const height = video.videoHeight || 720;

            const seekTarget = Math.min(0.4, duration * 0.1);
            let settled = false;

            const captureThumb = () => {
                if (settled) return;
                settled = true;
                try {
                    const canvas = document.createElement("canvas");
                    canvas.width = 96;
                    canvas.height = 84;
                    const ctx = canvas.getContext("2d", { colorSpace: "srgb" });
                    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                    const thumbDataUrl = canvas.toDataURL("image/jpeg", 0.75);
                    canvas.width = 0;
                    canvas.height = 0;
                    finish({ file, duration, width, height, thumbDataUrl });
                } catch (_) {
                    finish({ file, duration, width, height, thumbDataUrl: null });
                }
            };

            video.onseeked = captureThumb;
            setTimeout(captureThumb, 600);
            try {
                video.currentTime = seekTarget;
            } catch (_) {
                captureThumb();
            }
        };

        video.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error(`Could not read video: ${file.name}`));
        };

        video.src = url;
    });
}

async function addFiles(fileCollection) {
    const incoming = Array.from(fileCollection || []);
    if (!incoming.length) return;

    const valid = incoming.filter(file => {
        const isVid = file.type.startsWith("video/") || /\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(file.name);
        return isVid && file.size > 0;
    });

    if (!valid.length) {
        setStatus("Please choose valid MP4, WebM or MOV video files.");
        return;
    }

    setStatus("Loading video info...");
    try {
        const loaded = await Promise.all(valid.map(readVideoMetadata));
        selectedItems = selectedItems.concat(loaded);
        compressedOutputs = [];
        result.classList.add("hidden");
        renderSelectionUI();
        setStatus("");
    } catch (error) {
        console.error(error);
        setStatus(error.message || "Could not read selected video.");
    }
}

function renderSelectionUI() {
    revokeAllURLs();
    fileList.innerHTML = "";
    unloadPreviewDecoder();

    if (!selectedItems.length) {
        workspace.classList.add("hidden");
        dropZone.classList.remove("hidden");
        result.classList.add("hidden");
        progressBox.classList.add("hidden");
        return;
    }

    dropZone.classList.add("hidden");
    workspace.classList.remove("hidden");

    const count = selectedItems.length;
    selectionCount.textContent = `${count} video${count === 1 ? "" : "s"} selected`;
    compressBtn.textContent = count === 1 ? "Compress Video" : `Compress ${count} Videos`;

    if (count === 1) {
        const item = selectedItems[0];
        singlePreviewBox.classList.remove("hidden");
        multiListBox.classList.add("hidden");
        previewVideo.src = trackURL(item.file);
        originalName.textContent = item.file.name;
        originalMeta.textContent = `${formatDuration(item.duration)} • ${item.width}×${item.height} • ${formatSize(item.file.size)}`;
    } else {
        singlePreviewBox.classList.add("hidden");
        multiListBox.classList.remove("hidden");

        selectedItems.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "file-item";

            if (item.thumbDataUrl) {
                const thumb = document.createElement("img");
                thumb.className = "file-thumb";
                thumb.src = item.thumbDataUrl;
                thumb.alt = item.file.name;
                row.appendChild(thumb);
            } else {
                const badge = document.createElement("div");
                badge.className = "file-thumb-fallback";
                badge.textContent = "🎬";
                row.appendChild(badge);
            }

            const meta = document.createElement("div");
            meta.className = "file-meta";

            const name = document.createElement("strong");
            name.textContent = item.file.name;

            const details = document.createElement("span");
            details.textContent = `${formatDuration(item.duration)} • ${item.width}×${item.height} • ${formatSize(item.file.size)}`;

            meta.appendChild(name);
            meta.appendChild(details);

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-item-btn";
            removeBtn.textContent = "×";
            removeBtn.setAttribute("aria-label", `Remove ${item.file.name}`);
            removeBtn.addEventListener("click", () => {
                selectedItems.splice(index, 1);
                compressedOutputs = [];
                result.classList.add("hidden");
                renderSelectionUI();
            });

            row.appendChild(meta);
            row.appendChild(removeBtn);
            fileList.appendChild(row);
        });
    }
}

dropZone.addEventListener("click", (e) => {
    if (e.target.closest("label") || e.target === fileInput) return;
    fileInput.click();
});

clearAllBtn.addEventListener("click", () => {
    if (isCompressing) return;
    selectedItems = [];
    compressedOutputs = [];
    fileInput.value = "";
    renderSelectionUI();
    setStatus("");
});

fileInput.addEventListener("change", () => {
    addFiles(fileInput.files);
    fileInput.value = "";
});

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragging");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragging");
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragging");
    addFiles(e.dataTransfer.files);
});

document.querySelectorAll(".quick-sizes button").forEach(button => {
    button.addEventListener("click", () => {
        targetSize.value = button.dataset.size;
    });
});

/*
 * Prioritize VP9 inside WebM first: VP9 preserves true BT.709 color gamut & smooth
 * gradients without VP8's washed-out / blotchy color shift, and avoids Android's
 * unstable MediaRecorder MP4 muxer.
 */
function getSupportedVideoMime(keepAudio) {
    if (typeof MediaRecorder === "undefined") {
        throw new Error("Video compression is not supported in this browser.");
    }
    const candidates = keepAudio
        ? [
            { mime: "video/webm;codecs=vp9,opus", ext: "webm" },
            { mime: "video/webm;codecs=vp9", ext: "webm" },
            { mime: "video/webm;codecs=vp8,opus", ext: "webm" },
            { mime: "video/webm", ext: "webm" }
        ]
        : [
            { mime: "video/webm;codecs=vp9", ext: "webm" },
            { mime: "video/webm;codecs=vp8", ext: "webm" },
            { mime: "video/webm", ext: "webm" }
        ];

    for (const c of candidates) {
        if (MediaRecorder.isTypeSupported(c.mime)) {
            return c;
        }
    }
    return { mime: "", ext: "webm" };
}

function scaleToMaxShortSide(origW, origH, maxShortSide) {
    const shortSide = Math.min(origW, origH);
    if (shortSide <= maxShortSide) {
        return {
            width: Math.max(2, Math.round(origW / 2) * 2),
            height: Math.max(2, Math.round(origH / 2) * 2)
        };
    }
    const scale = maxShortSide / shortSide;
    return {
        width: Math.max(2, Math.round((origW * scale) / 2) * 2),
        height: Math.max(2, Math.round((origH * scale) / 2) * 2)
    };
}

/*
 * Smart dimension + bitrate planner:
 * If user picks a small target size (e.g., 25 MB for a 200 MB 1080p clip) with
 * "Original" resolution, automatically step down to 720p/540p so bits-per-pixel
 * stays high enough to keep colors rich, smooth, and free of flat color blotches.
 */
function planEncodingSettings(origW, origH, resValue, duration, origFileSize, targetBytes, keepAudio) {
    const audioBps = keepAudio ? 96000 : 0;
    const effectiveTargetBytes =
        origFileSize <= targetBytes && resValue === "original"
            ? Math.floor(origFileSize * 0.65)
            : targetBytes;

    const targetFps = 25;
    const totalBitsBudget = effectiveTargetBytes * 8 * 0.90;
    let videoBitsPerSecond = Math.max(300000, Math.floor(totalBitsBudget / duration) - audioBps);

    let maxShortSide = resValue === "original" ? 1080 : (Number(resValue) || 720);
    let dims = scaleToMaxShortSide(origW, origH, maxShortSide);

    if (resValue === "original") {
        const minHealthyBpp = 0.065;
        let bpp = videoBitsPerSecond / (dims.width * dims.height * targetFps);

        if (bpp < minHealthyBpp && Math.min(dims.width, dims.height) > 720) {
            dims = scaleToMaxShortSide(origW, origH, 720);
            bpp = videoBitsPerSecond / (dims.width * dims.height * targetFps);
        }
        if (bpp < minHealthyBpp * 0.85 && Math.min(dims.width, dims.height) > 540) {
            dims = scaleToMaxShortSide(origW, origH, 540);
        }
    }

    /* Guarantee a healthy minimum color-preserving bitrate floor for chosen dimensions */
    const colorSafeMinBps = Math.round(dims.width * dims.height * targetFps * 0.048);
    videoBitsPerSecond = Math.max(colorSafeMinBps, Math.min(10000000, videoBitsPerSecond));

    return {
        width: dims.width,
        height: dims.height,
        videoBitsPerSecond,
        audioBps,
        targetFps
    };
}

function compressSingleVideo(item, targetBytes, resValue, keepAudio, onProgress) {
    return new Promise((resolve, reject) => {
        const formatInfo = getSupportedVideoMime(keepAudio);
        const videoUrl = URL.createObjectURL(item.file);
        const video = document.createElement("video");
        video.src = videoUrl;
        video.playsInline = true;
        video.preload = "auto";

        let canvas = document.createElement("canvas");
        let audioCtx = null;
        let recorder = null;
        let animId = null;
        let finished = false;
        let chunks = [];

        const cleanup = () => {
            if (animId) cancelAnimationFrame(animId);
            try { video.pause(); } catch (_) {}
            video.removeAttribute("src");
            video.load();
            URL.revokeObjectURL(videoUrl);
            if (canvas) {
                canvas.width = 0;
                canvas.height = 0;
                canvas = null;
            }
            if (audioCtx && audioCtx.state !== "closed") {
                audioCtx.close().catch(() => {});
            }
            activeCleanup = null;
        };

        activeCleanup = () => {
            if (finished) return;
            finished = true;
            chunks = [];
            try {
                if (recorder && recorder.state !== "inactive") recorder.stop();
            } catch (_) {}
            cleanup();
            reject(new Error("Compression cancelled."));
        };

        video.onerror = () => {
            if (finished) return;
            finished = true;
            chunks = [];
            cleanup();
            reject(new Error(`Could not decode ${item.file.name}.`));
        };

        video.onloadedmetadata = async () => {
            try {
                const duration = Math.max(0.5, video.duration || item.duration || 1);
                const plan = planEncodingSettings(
                    video.videoWidth || item.width,
                    video.videoHeight || item.height,
                    resValue,
                    duration,
                    item.file.size,
                    targetBytes,
                    keepAudio
                );

                canvas.width = plan.width;
                canvas.height = plan.height;

                /* Explicit sRGB colorSpace preserves original video colors accurately */
                const ctx = canvas.getContext("2d", {
                    alpha: false,
                    colorSpace: "srgb"
                });
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";

                const canvasStream = canvas.captureStream(plan.targetFps);
                const combinedStream = new MediaStream();
                canvasStream.getVideoTracks().forEach(t => combinedStream.addTrack(t));

                if (keepAudio) {
                    let capturedDirectAudio = false;
                    try {
                        const rawStream = typeof video.captureStream === "function"
                            ? video.captureStream()
                            : (typeof video.mozCaptureStream === "function" ? video.mozCaptureStream() : null);

                        if (rawStream) {
                            const audioTracks = rawStream.getAudioTracks();
                            if (audioTracks && audioTracks.length > 0) {
                                audioTracks.forEach(t => combinedStream.addTrack(t));
                                video.muted = false;
                                video.volume = 0.001;
                                capturedDirectAudio = true;
                            }
                        }
                    } catch (_) {}

                    if (!capturedDirectAudio) {
                        try {
                            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                            if (AudioContextClass) {
                                audioCtx = new AudioContextClass();
                                if (audioCtx.state === "suspended") {
                                    await audioCtx.resume();
                                }
                                const source = audioCtx.createMediaElementSource(video);
                                const dest = audioCtx.createMediaStreamDestination();
                                source.connect(dest);
                                dest.stream.getAudioTracks().forEach(t => combinedStream.addTrack(t));
                                video.muted = false;
                                video.volume = 1.0;
                            }
                        } catch (audioErr) {
                            console.warn("Audio capture fallback:", audioErr);
                            video.muted = true;
                        }
                    }
                } else {
                    video.muted = true;
                }

                const recorderOptions = { videoBitsPerSecond: plan.videoBitsPerSecond };
                if (keepAudio) recorderOptions.audioBitsPerSecond = plan.audioBps;
                if (formatInfo.mime) recorderOptions.mimeType = formatInfo.mime;

                recorder = new MediaRecorder(combinedStream, recorderOptions);

                recorder.ondataavailable = (e) => {
                    if (e.data && e.data.size > 0 && !finished) {
                        chunks.push(e.data);
                    }
                };

                recorder.onstop = () => {
                    if (finished) return;
                    finished = true;

                    combinedStream.getTracks().forEach(t => {
                        try { t.stop(); } catch (_) {}
                    });

                    const outBlob = new Blob(chunks, {
                        type: formatInfo.mime || "video/webm"
                    });
                    chunks.length = 0;
                    cleanup();

                    const baseName = item.file.name.replace(/\.[^/.]+$/, "");
                    resolve({
                        blob: outBlob,
                        name: `${baseName}-compressed.${formatInfo.ext}`,
                        originalSize: item.file.size,
                        compressedSize: outBlob.size,
                        duration,
                        dims: { width: plan.width, height: plan.height }
                    });
                };

                recorder.onerror = (ev) => {
                    if (finished) return;
                    finished = true;
                    chunks = [];
                    cleanup();
                    reject(ev.error || new Error("Video recording failed."));
                };

                let lastDrawTime = 0;
                const frameInterval = 1000 / plan.targetFps;

                const drawFrame = (now) => {
                    if (finished || cancelRequested) return;
                    if (!video.paused && !video.ended && canvas) {
                        if (now - lastDrawTime >= frameInterval) {
                            lastDrawTime = now;
                            ctx.drawImage(video, 0, 0, plan.width, plan.height);
                            const pct = Math.min(99, (video.currentTime / duration) * 100);
                            onProgress(pct);
                        }
                    }
                    animId = requestAnimationFrame(drawFrame);
                };

                video.onended = () => {
                    onProgress(100);
                    if (canvas) {
                        ctx.drawImage(video, 0, 0, plan.width, plan.height);
                    }
                    setTimeout(() => {
                        if (recorder && recorder.state !== "inactive") {
                            try {
                                recorder.requestData();
                            } catch (_) {}
                            recorder.stop();
                        }
                    }, 180);
                };

                video.playbackRate = keepAudio ? 1.0 : 2.0;

                recorder.start(1000);
                await video.play();
                animId = requestAnimationFrame(drawFrame);

            } catch (err) {
                if (finished) return;
                finished = true;
                chunks = [];
                cleanup();
                reject(err);
            }
        };
    });
}

async function compressAllVideos() {
    if (!selectedItems.length || isCompressing) return;

    const wantedMB = Number(targetSize.value);
    if (!wantedMB || wantedMB < 0.5) {
        setStatus("Target size must be at least 1 MB.");
        return;
    }

    isCompressing = true;
    cancelRequested = false;

    unloadPreviewDecoder();
    revokeAllURLs();

    compressBtn.disabled = true;
    addMoreBtn.disabled = true;
    clearAllBtn.disabled = true;
    compressBtn.textContent = "Compressing...";

    result.classList.add("hidden");
    resultList.innerHTML = "";
    compressedOutputs = [];

    progressBox.classList.remove("hidden");
    updateProgressUI("Preparing...", 0);
    setStatus("Keep this screen open while compressing...");

    const targetBytes = wantedMB * 1024 * 1024;
    const resValue = resolution.value;
    const keepAudio = audioMode.value === "keep";
    const totalCount = selectedItems.length;

    try {
        for (let i = 0; i < totalCount; i++) {
            if (cancelRequested) break;
            const item = selectedItems[i];
            const baseLabel = totalCount === 1
                ? "Compressing video..."
                : `Compressing video ${i + 1} of ${totalCount}...`;

            const output = await compressSingleVideo(
                item,
                targetBytes,
                resValue,
                keepAudio,
                (pct) => {
                    const overall = ((i + pct / 100) / totalCount) * 100;
                    updateProgressUI(baseLabel, overall);
                }
            );
            compressedOutputs.push(output);
        }

        if (!cancelRequested && compressedOutputs.length) {
            progressBox.classList.add("hidden");
            renderResults();
            setStatus(
                compressedOutputs.length === 1
                    ? "✓ Video compressed successfully!"
                    : `✓ ${compressedOutputs.length} videos compressed successfully!`
            );
        }
    } catch (error) {
        progressBox.classList.add("hidden");
        if (!cancelRequested) {
            console.error(error);
            setStatus(error.message || "Video compression failed. Try 720p or 480p resolution.");
        }
    } finally {
        isCompressing = false;
        compressBtn.disabled = false;
        addMoreBtn.disabled = false;
        clearAllBtn.disabled = false;
        restorePreviewDecoder();
        const count = selectedItems.length;
        compressBtn.textContent = count === 1 ? "Compress Video" : `Compress ${count} Videos`;
    }
}

cancelBtn.addEventListener("click", () => {
    if (!isCompressing) return;
    cancelRequested = true;
    if (activeCleanup) activeCleanup();
    progressBox.classList.add("hidden");
    restorePreviewDecoder();
    setStatus("Compression cancelled.");
});

function renderResults() {
    let totalOrig = 0;
    let totalComp = 0;
    resultList.innerHTML = "";

    compressedOutputs.forEach((item) => {
        totalOrig += item.originalSize;
        totalComp += item.compressedSize;

        const row = document.createElement("div");
        row.className = "result-item";

        const badge = document.createElement("div");
        badge.className = "file-thumb-fallback";
        badge.textContent = "🎞️";

        const info = document.createElement("div");
        info.className = "result-item-info";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const reduction = ((item.originalSize - item.compressedSize) / item.originalSize) * 100;
        const savedText = reduction > 0 ? ` (${reduction.toFixed(1)}% smaller)` : "";

        const sizeText = document.createElement("span");
        sizeText.textContent = `${formatSize(item.originalSize)} → ${formatSize(item.compressedSize)}${savedText}`;

        info.appendChild(name);
        info.appendChild(sizeText);

        const oneBtn = document.createElement("button");
        oneBtn.type = "button";
        oneBtn.className = "result-one-btn";
        oneBtn.textContent = "↓ Download";
        oneBtn.addEventListener("click", () => triggerDownload(item.blob, item.name));

        row.appendChild(badge);
        row.appendChild(info);
        row.appendChild(oneBtn);
        resultList.appendChild(row);
    });

    const totalReduction = ((totalOrig - totalComp) / totalOrig) * 100;
    resultOriginal.textContent = formatSize(totalOrig);
    resultCompressed.textContent = formatSize(totalComp);
    resultReduction.textContent = totalReduction > 0 ? `${totalReduction.toFixed(1)}% smaller` : "Done";

    downloadBtn.textContent = compressedOutputs.length === 1
        ? "↓ Download Compressed Video"
        : `↓ Download All (${compressedOutputs.length} Videos ZIP)`;

    result.classList.remove("hidden");
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function triggerDownload(blob, filename) {
    const downloadURL = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadURL;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(downloadURL), 8000);
}

compressBtn.addEventListener("click", compressAllVideos);

downloadBtn.addEventListener("click", async () => {
    if (!compressedOutputs.length) {
        setStatus("Please compress the videos first.");
        return;
    }

    if (compressedOutputs.length === 1) {
        const single = compressedOutputs[0];
        triggerDownload(single.blob, single.name);
        setStatus("✓ Downloaded successfully!");
        return;
    }

    downloadBtn.disabled = true;
    downloadBtn.textContent = "Preparing ZIP...";
    setStatus("↓ Creating ZIP archive...");

    try {
        const mod = await import("https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm");
        const JSZip = mod.default;
        const zip = new JSZip();

        const usedNames = new Set();
        compressedOutputs.forEach((item) => {
            let finalName = item.name;
            let counter = 1;
            while (usedNames.has(finalName)) {
                const dot = item.name.lastIndexOf(".");
                finalName = `${item.name.slice(0, dot)}-${counter}${item.name.slice(dot)}`;
                counter++;
            }
            usedNames.add(finalName);
            zip.file(finalName, item.blob);
        });

        const zipBlob = await zip.generateAsync({
            type: "blob",
            compression: "STORE"
        });

        triggerDownload(zipBlob, "PikaTools-Compressed-Videos.zip");
        setStatus("✓ ZIP downloaded successfully!");
    } catch (error) {
        console.error(error);
        setStatus("ZIP failed. Please download videos individually above.");
    } finally {
        downloadBtn.disabled = false;
        downloadBtn.textContent = `↓ Download All (${compressedOutputs.length} Videos ZIP)`;
    }
});

resetBtn.addEventListener("click", () => {
    if (isCompressing) return;
    revokeAllURLs();
    selectedItems = [];
    compressedOutputs = [];
    fileInput.value = "";
    unloadPreviewDecoder();
    fileList.innerHTML = "";
    resultList.innerHTML = "";
    workspace.classList.add("hidden");
    dropZone.classList.remove("hidden");
    result.classList.add("hidden");
    progressBox.classList.add("hidden");
    downloadBtn.disabled = false;
    setStatus("");
});

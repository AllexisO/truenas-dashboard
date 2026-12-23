/**
 * gpu-widget.js - GPU Widget
 *
 * Shows load, temperature, VRAM, and power of a GPU passed through to a VM.
 * The data comes from nvidia_gpu_exporter inside that VM (see poller.py),
 * so the panel stays hidden until the first GPU message and collapses to a
 * single line while the exporter is unreachable.
 */

const gpuBuffers = { load: [], temp: [], vram: [], power: [] };
let lastGpuMessage = null;

function formatGpuStat(value, formatter) {
    return typeof value === "number" ? formatter(value) : "–";
}

function updateGpuMetric(name, value, progress) {
    if (!Number.isFinite(value)) return;

    updateRingProgress(`gpu-${name}-ring`, progress);
    // A zero-length arc with round caps would still paint a dot
    document.getElementById(`gpu-${name}-ring`).style.visibility = progress > 0 ? "" : "hidden";
    animateRingValue(document.getElementById(`gpu-${name}-value`), value);

    pushSample(gpuBuffers[name], value);
    renderSparkline(
        document.getElementById(`gpu-${name}-sparkline`).closest(".sparkline"),
        gpuBuffers[name].map(sample => sample.value)
    );
}

function updateGpu(data) {
    // latestData keeps the previous gpu object between GPU polls, while this
    // runs on every message — only a new object is a new sample.
    if (!data.gpu || data.gpu === lastGpuMessage) return;

    const panel = document.getElementById("gpu-overview-panel");
    if (!panel) return;

    lastGpuMessage = data.gpu;
    const gpu = data.gpu.cards[0];

    panel.hidden = false;
    panel.classList.toggle("offline", !gpu);

    if (!gpu) {
        // Start the sparklines over instead of drawing a line across the gap
        Object.values(gpuBuffers).forEach(buffer => { buffer.length = 0; });
        return;
    }

    const formatClock = hertz => `${Math.round(hertz / 1e6)} MHz`;
    const stats = {
        "gpu-model": gpu.name || "",
        "gpu-clock-core": formatGpuStat(gpu.clock_core, formatClock),
        "gpu-clock-memory": formatGpuStat(gpu.clock_memory, formatClock),
        "gpu-fan": formatGpuStat(gpu.fan, ratio => `${Math.round(ratio * 100)}%`),
        "gpu-throttle": formatGpuStat(gpu.temp_slowdown, degrees => `${degrees}°C`),
        "gpu-vram-used": formatGpuStat(gpu.memory_used, formatBytes),
        "gpu-vram-total": formatGpuStat(gpu.memory_total, formatBytes),
        "gpu-power-limit": formatGpuStat(gpu.power_limit, watts => `${Math.round(watts)} W`),
        "gpu-state": formatGpuStat(gpu.pstate, state => `P${state}`)
    };
    Object.entries(stats).forEach(([id, text]) => {
        document.getElementById(id).textContent = text;
    });

    const vramRatio = gpu.memory_total ? gpu.memory_used / gpu.memory_total : undefined;

    updateGpuMetric("load", gpu.usage * 100, gpu.usage);
    updateGpuMetric("temp", gpu.temp, gpu.temp / 100);
    updateGpuMetric("vram", vramRatio * 100, vramRatio);
    updateGpuMetric("power", gpu.power, gpu.power_limit ? gpu.power / gpu.power_limit : 0);
}

initSparklineTooltip("gpu-load-sparkline", "gpu-load-cursor", "gpu-load-dot", gpuBuffers.load, "%");
initSparklineTooltip("gpu-temp-sparkline", "gpu-temp-cursor", "gpu-temp-dot", gpuBuffers.temp, "°C");
initSparklineTooltip("gpu-vram-sparkline", "gpu-vram-cursor", "gpu-vram-dot", gpuBuffers.vram, "%");
initSparklineTooltip("gpu-power-sparkline", "gpu-power-cursor", "gpu-power-dot", gpuBuffers.power, " W");

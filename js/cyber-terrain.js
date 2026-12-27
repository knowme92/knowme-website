/*
 * KNOWME Cyber Terrain
 * Three.js r188 (0.188.0), pinned to an exact CDN version.
 * MIT license: https://github.com/mrdoob/three.js/blob/dev/LICENSE
 *
 * Features:
 * - GPU vertex displacement with a local pointer depression and ripple.
 * - Perspective depth with a lightweight wireframe terrain.
 * - A batched node/edge network with moving data pulses.
 * - Adaptive pixel ratio, visibility pausing, and reduced-motion support.
 */

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js";

(() => {
    "use strict";

    const hero = document.querySelector("#home");
    const stage = document.querySelector(".knowme-cyber-stage");
    const canvas = document.querySelector("[data-cyber-terrain]");

    if (!hero || !stage || !canvas) {
        return;
    }

    const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia(
        "(pointer: coarse)"
    );
    const mobileQuery = window.matchMedia(
        "(max-width: 820px)"
    );

    const isMobile = mobileQuery.matches || coarsePointerQuery.matches;
    const hardwareThreads = navigator.hardwareConcurrency || 8;
    const deviceMemory = navigator.deviceMemory || 8;
    const isLowPower = hardwareThreads <= 4 || deviceMemory <= 4;
    const reducedMotion = reducedMotionQuery.matches;

    const profile = {
        maxDpr: isMobile ? 1.2 : 1.5,
        minDpr: isMobile ? 0.78 : 0.95,
        targetFps: 60,
        segmentsX: isMobile
            ? (isLowPower ? 38 : 48)
            : (isLowPower ? 64 : 84),
        opacity: isMobile ? 0.58 : 0.82
    };

    let currentDpr = Math.min(
        window.devicePixelRatio || 1,
        profile.maxDpr
    );

    if (isLowPower) {
        currentDpr = Math.min(currentDpr, isMobile ? 1 : 1.2);
    }

    let renderer;

    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            depth: true,
            stencil: false,
            powerPreference: "high-performance",
            preserveDrawingBuffer: false
        });
    } catch (error) {
        stage.classList.add("cyber-terrain-fallback");
        console.warn("KNOWME 3D scene unavailable; CSS fallback is active.", error);
        return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(currentDpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        43,
        Math.max(stage.clientWidth, 1) / Math.max(stage.clientHeight, 1),
        0.1,
        80
    );

    camera.position.set(0, -10.4, 9.2);
    camera.lookAt(0, 0, 0);

    const segmentsX = profile.segmentsX;
    const segmentsY = Math.max(24, Math.round(segmentsX * 0.68));
    const terrainGeometry = new THREE.PlaneGeometry(
        28,
        19,
        segmentsX,
        segmentsY
    );

    const terrainUniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPointerStrength: { value: 0 },
        uGrid: { value: new THREE.Vector2(segmentsX, segmentsY) },
        uOpacity: { value: profile.opacity }
    };

    const terrainMaterial = new THREE.ShaderMaterial({
        uniforms: terrainUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
        vertexShader: `
            uniform float uTime;
            uniform vec2 uPointer;
            uniform float uPointerStrength;
            varying vec2 vUv;
            varying float vHeight;
            varying float vDepth;

            void main() {
                vUv = uv;

                vec3 displaced = position;
                float distanceToPointer = distance(position.xy, uPointer);
                float influence = exp(-distanceToPointer * distanceToPointer * 0.105);

                float broadWave =
                    sin(position.x * 0.38 + uTime * 0.24) * 0.13 +
                    cos(position.y * 0.46 - uTime * 0.19) * 0.11;

                float localDepression = -influence * uPointerStrength * 0.92;
                float localRipple =
                    sin(distanceToPointer * 2.7 - uTime * 2.0) *
                    exp(-distanceToPointer * 0.30) *
                    uPointerStrength * 0.19;

                displaced.z += broadWave + localDepression + localRipple;
                vHeight = displaced.z;

                vec4 viewPosition = modelViewMatrix * vec4(displaced, 1.0);
                vDepth = -viewPosition.z;
                gl_Position = projectionMatrix * viewPosition;
            }
        `,
        fragmentShader: `
            uniform vec2 uGrid;
            uniform float uOpacity;
            varying vec2 vUv;
            varying float vHeight;
            varying float vDepth;

            void main() {
                vec2 gridPosition = vUv * uGrid;
                vec2 gridDistance = min(
                    fract(gridPosition),
                    1.0 - fract(gridPosition)
                );
                float lineDistance = min(gridDistance.x, gridDistance.y);
                float gridLine = 1.0 - smoothstep(0.012, 0.055, lineDistance);

                float heightMix = smoothstep(-0.65, 0.65, vHeight);
                vec3 lowColor = vec3(0.025, 0.16, 0.27);
                vec3 highColor = vec3(0.025, 0.42, 0.66);
                vec3 terrainColor = mix(lowColor, highColor, heightMix);

                float redAccent = smoothstep(0.52, 1.0, vHeight) * 0.18;
                terrainColor = mix(
                    terrainColor,
                    vec3(0.92, 0.12, 0.22),
                    redAccent
                );

                float depthFade = 1.0 - smoothstep(9.0, 26.0, vDepth) * 0.82;
                float lineGlow = 0.18 + gridLine * 0.72;
                float alpha = lineGlow * depthFade * uOpacity;

                gl_FragColor = vec4(terrainColor * lineGlow, alpha);
            }
        `
    });

    const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
    terrain.position.z = -0.12;
    scene.add(terrain);
    terrain.updateMatrixWorld(true);

    // A single batched LineSegments object keeps network connections inexpensive.
    const nodeColumns = 7;
    const nodeRows = 4;
    const nodePositions = [];
    const edgePositions = [];
    const edges = [];

    for (let row = 0; row < nodeRows; row += 1) {
        for (let column = 0; column < nodeColumns; column += 1) {
            const x = (column - (nodeColumns - 1) / 2) * 2.15;
            const y = (row - (nodeRows - 1) / 2) * 2.05;
            nodePositions.push(x, y, 0.42);
        }
    }

    const nodeIndex = (row, column) => row * nodeColumns + column;

    for (let row = 0; row < nodeRows; row += 1) {
        for (let column = 0; column < nodeColumns; column += 1) {
            const from = nodeIndex(row, column);
            const x1 = nodePositions[from * 3];
            const y1 = nodePositions[from * 3 + 1];

            const neighbors = [];

            if (column + 1 < nodeColumns) {
                neighbors.push(nodeIndex(row, column + 1));
            }
            if (row + 1 < nodeRows) {
                neighbors.push(nodeIndex(row + 1, column));
            }
            if (row + 1 < nodeRows && column + 1 < nodeColumns && (row + column) % 2 === 0) {
                neighbors.push(nodeIndex(row + 1, column + 1));
            }

            neighbors.forEach((to) => {
                const x2 = nodePositions[to * 3];
                const y2 = nodePositions[to * 3 + 1];
                edgePositions.push(x1, y1, 0.36, x2, y2, 0.36);
                edges.push({
                    start: new THREE.Vector3(x1, y1, 0.52),
                    end: new THREE.Vector3(x2, y2, 0.52),
                    phase: edges.length * 0.173
                });
            });
        }
    }

    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(edgePositions, 3)
    );

    const edgeMaterial = new THREE.LineBasicMaterial({
        color: 0x168ac0,
        transparent: true,
        opacity: isMobile ? 0.16 : 0.25,
        depthWrite: false
    });

    const networkLines = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    scene.add(networkLines);

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(nodePositions, 3)
    );

    const nodeMaterial = new THREE.PointsMaterial({
        color: 0x56d9ff,
        size: isMobile ? 0.075 : 0.09,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        depthWrite: false
    });

    const networkNodes = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(networkNodes);

    // Moving packets share one Points draw call instead of creating many meshes.
    const packetCount = isMobile ? 8 : 14;
    const packetPositions = new Float32Array(packetCount * 3);
    const packetGeometry = new THREE.BufferGeometry();
    const packetAttribute = new THREE.BufferAttribute(packetPositions, 3);
    packetAttribute.setUsage(THREE.DynamicDrawUsage);
    packetGeometry.setAttribute("position", packetAttribute);

    const packetMaterial = new THREE.PointsMaterial({
        color: 0x9beaff,
        size: isMobile ? 0.105 : 0.13,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true,
        depthWrite: false
    });

    const networkPackets = new THREE.Points(packetGeometry, packetMaterial);
    scene.add(networkPackets);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(2, 2);
    const pointerWorld = new THREE.Vector3();
    const interactionPlane = new THREE.Plane(
        new THREE.Vector3(0, 0, 1),
        0.12
    );

    let targetPointerStrength = 0;
    let currentPointerStrength = 0;
    let isInView = false;
    let frameHandle = 0;
    let lastRenderTime = 0;
    let sampleStartTime = 0;
    let sampleFrames = 0;
    let currentFps = profile.targetFps;
    let hasDisposed = false;

    const frameInterval = 1000 / profile.targetFps;

    function resizeRenderer() {
        if (hasDisposed) {
            return;
        }

        const width = Math.max(stage.clientWidth, 1);
        const height = Math.max(stage.clientHeight, 1);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setPixelRatio(currentDpr);
        renderer.setSize(width, height, false);

        if (reducedMotion) {
            renderStaticFrame();
        }
    }

    function renderStaticFrame() {
        terrainUniforms.uTime.value = 0;
        terrainUniforms.uPointerStrength.value = 0;
        renderer.render(scene, camera);
    }

    function updatePackets(timeSeconds) {
        for (let index = 0; index < packetCount; index += 1) {
            const edge = edges[(index * 5) % edges.length];
            const progress = (timeSeconds * 0.16 + edge.phase + index * 0.071) % 1;
            const easedProgress = progress * progress * (3 - 2 * progress);

            const offset = index * 3;
            packetPositions[offset] = THREE.MathUtils.lerp(
                edge.start.x,
                edge.end.x,
                easedProgress
            );
            packetPositions[offset + 1] = THREE.MathUtils.lerp(
                edge.start.y,
                edge.end.y,
                easedProgress
            );
            packetPositions[offset + 2] = 0.58;
        }

        packetAttribute.needsUpdate = true;
    }

    function updateAdaptiveQuality(now) {
        sampleFrames += 1;

        if (!sampleStartTime) {
            sampleStartTime = now;
            return;
        }

        const elapsed = now - sampleStartTime;
        if (elapsed < 2000) {
            return;
        }

        currentFps = (sampleFrames * 1000) / elapsed;
        sampleFrames = 0;
        sampleStartTime = now;

        let nextDpr = currentDpr;

        if (currentFps < profile.targetFps * 0.72) {
            nextDpr = Math.max(profile.minDpr, currentDpr - 0.12);
        } else if (currentFps < profile.targetFps * 0.86) {
            nextDpr = Math.max(profile.minDpr, currentDpr - 0.06);
        } else if (currentFps > profile.targetFps * 0.94) {
            nextDpr = Math.min(profile.maxDpr, currentDpr + 0.025);
        }

        if (Math.abs(nextDpr - currentDpr) >= 0.02) {
            currentDpr = nextDpr;
            renderer.setPixelRatio(currentDpr);
            renderer.setSize(
                Math.max(stage.clientWidth, 1),
                Math.max(stage.clientHeight, 1),
                false
            );
        }
    }

    function renderLoop(now) {
        frameHandle = 0;

        if (
            hasDisposed ||
            !isInView ||
            document.hidden ||
            reducedMotion
        ) {
            return;
        }

        if (now - lastRenderTime < frameInterval - 1) {
            frameHandle = window.requestAnimationFrame(renderLoop);
            return;
        }

        lastRenderTime = now;
        const timeSeconds = now * 0.001;

        currentPointerStrength +=
            (targetPointerStrength - currentPointerStrength) * 0.12;

        terrainUniforms.uTime.value = timeSeconds;
        terrainUniforms.uPointerStrength.value = currentPointerStrength;

        networkNodes.material.opacity =
            0.64 + Math.sin(timeSeconds * 1.4) * 0.12;
        networkPackets.material.opacity =
            0.72 + Math.sin(timeSeconds * 2.1) * 0.20;

        updatePackets(timeSeconds);
        renderer.render(scene, camera);
        updateAdaptiveQuality(now);

        frameHandle = window.requestAnimationFrame(renderLoop);
    }

    function startRendering() {
        if (reducedMotion) {
            renderStaticFrame();
            return;
        }

        if (!frameHandle && isInView && !document.hidden) {
            lastRenderTime = 0;
            sampleStartTime = 0;
            sampleFrames = 0;
            frameHandle = window.requestAnimationFrame(renderLoop);
        }
    }

    function stopRendering() {
        if (frameHandle) {
            window.cancelAnimationFrame(frameHandle);
            frameHandle = 0;
        }
    }

    function updatePointer(event) {
        if (reducedMotion || !isInView) {
            return;
        }

        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) {
            return;
        }

        pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(pointerNdc, camera);

        const hit = raycaster.ray.intersectPlane(
            interactionPlane,
            pointerWorld
        );

        if (!hit) {
            targetPointerStrength = 0;
            return;
        }

        terrain.worldToLocal(pointerWorld);
        terrainUniforms.uPointer.value.set(
            THREE.MathUtils.clamp(pointerWorld.x, -13.5, 13.5),
            THREE.MathUtils.clamp(pointerWorld.y, -9, 9)
        );

        targetPointerStrength = event.pointerType === "touch" ? 0.68 : 0.92;
    }

    function clearPointer() {
        targetPointerStrength = 0;
    }

    hero.addEventListener("pointermove", updatePointer, { passive: true });
    hero.addEventListener("pointerleave", clearPointer, { passive: true });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopRendering();
        } else {
            startRendering();
        }
    });

    if ("IntersectionObserver" in window) {
        const visibilityObserver = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                isInView = Boolean(entry && entry.isIntersecting);

                if (isInView) {
                    startRendering();
                } else {
                    stopRendering();
                }
            },
            { threshold: 0.01 }
        );

        visibilityObserver.observe(hero);
    } else {
        isInView = true;
        startRendering();
    }

    if ("ResizeObserver" in window) {
        const resizeObserver = new ResizeObserver(resizeRenderer);
        resizeObserver.observe(stage);
    } else {
        window.addEventListener("resize", resizeRenderer, { passive: true });
    }

    if (typeof reducedMotionQuery.addEventListener === "function") {
        reducedMotionQuery.addEventListener("change", (event) => {
            if (event.matches) {
                stopRendering();
                targetPointerStrength = 0;
                renderStaticFrame();
            } else {
                startRendering();
            }
        });
    }

    function disposeScene() {
        if (hasDisposed) {
            return;
        }

        hasDisposed = true;
        stopRendering();
        terrainGeometry.dispose();
        terrainMaterial.dispose();
        edgeGeometry.dispose();
        edgeMaterial.dispose();
        nodeGeometry.dispose();
        nodeMaterial.dispose();
        packetGeometry.dispose();
        packetMaterial.dispose();
        renderer.dispose();
    }

    window.addEventListener("pagehide", disposeScene, { once: true });

    stage.classList.add("cyber-terrain-ready");
    resizeRenderer();
})();

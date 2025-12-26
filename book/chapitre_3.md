# Chapitre 3 — Le triangle

Objectif : afficher un triangle à l’écran
Ce chapitre introduit le pipeline graphique WebGPU, les shaders WGSL, et le cycle de rendu.

## 3.1 — Pourquoi commencer par un triangle ?

Le triangle est la primitive minimale du rendu 3D :

- 3 sommets
- 1 appel de dessin
- aucun buffer complexe
- aucun concept superflu

Si tu sais afficher un triangle, tout le reste n’est qu’une extension.

## 3.2 — Les shaders en WebGPU (WGSL)

WebGPU utilise WGSL (WebGPU Shading Language).

Contrairement à GLSL :

- typage strict
- pas de macros
- pas d’états implicites
- pensé pour la validation statique

### 3.2.1 — Vertex shader minimal

Nous allons générer les sommets dans le shader pour éviter les buffers au départ.

```wgsl
// triangle.wgsl

@vertex
fn vs_main(@builtin(vertex_index) index: u32)
    -> @builtin(position) vec4<f32> {

    // Hard-coded triangle positions in clip space
    var positions = array<vec2<f32>, 3>(
        vec2<f32>( 0.0,  0.5),
        vec2<f32>(-0.5, -0.5),
        vec2<f32>( 0.5, -0.5)
    );

    let pos = positions[index];
    return vec4<f32>(pos, 0.0, 1.0);
}
```

Clip space :

- X, Y ∈ [-1, 1]
- Z ∈ [0, 1]
- (0,0) = centre de l’écran

### 3.2.2 — Fragment shader minimal

```wgsl
@fragment
fn fs_main() -> @location(0) vec4<f32> {
    // Solid red color
    return vec4<f32>(1.0, 0.0, 0.0, 1.0);
}
```

## 3.3 — Création du pipeline de rendu

Le pipeline décrit comment le GPU doit dessiner :

- quels shaders
- quel format de sortie
- quelle primitive

Il est immuable après création.

### 3.3.1 — Charger le shader

```ts
// pipeline.ts

export function createTrianglePipeline(
    device: GPUDevice,
    format: GPUTextureFormat,
    shaderCode: string
): GPURenderPipeline {

    const shaderModule: GPUShaderModule =
        device.createShaderModule({ code: shaderCode });

    const pipeline: GPURenderPipeline =
        device.createRenderPipeline({
            layout: "auto",
            vertex: {
                module: shaderModule,
                entryPoint: "vs_main"
            },
            fragment: {
                module: shaderModule,
                entryPoint: "fs_main",
                targets: [{ format }]
            },
            primitive: {
                topology: "triangle-list",
                cullMode: "none"
            }
        });

    return pipeline;
}
```

## 3.4 — Première frame de rendu

Nous allons maintenant :

- Encoder des commandes
- Démarrer un render pass
- Dessiner
- Soumettre au GPU

## 3.4.1 — Dessiner une frame

```ts
// render.ts

export function drawTriangle(
    device: GPUDevice,
    context: GPUCanvasContext,
    pipeline: GPURenderPipeline
): void {

    const encoder: GPUCommandEncoder =
        device.createCommandEncoder();

    const renderPass: GPURenderPassEncoder =
        encoder.beginRenderPass({
            colorAttachments: [{
                view: context.getCurrentTexture().createView(),
                loadOp: "clear",
                storeOp: "store",
                clearValue: {
                    r: 0.1,
                    g: 0.1,
                    b: 0.1,
                    a: 1.0
                }
            }]
        });

    renderPass.setPipeline(pipeline);

    // Draw 3 vertices → 1 triangle
    renderPass.draw(3);

    renderPass.end();

    device.queue.submit([encoder.finish()]);
}
```

## 3.5 — Intégration finale

```ts
// main.ts
import { createDevice, configureCanvas } from "./gpu";
import { createTrianglePipeline } from "./pipeline";
import { drawTriangle } from "./render";

import shaderCode from "./triangle.wgsl?raw";

async function main(): Promise<void> {
    const canvas = document.getElementById("gfx") as HTMLCanvasElement;

    const device: GPUDevice = await createDevice();
    const context: GPUCanvasContext = configureCanvas(canvas, device);

    const format: GPUTextureFormat =
        navigator.gpu.getPreferredCanvasFormat();

    const pipeline: GPURenderPipeline =
        createTrianglePipeline(device, format, shaderCode);

    drawTriangle(device, context, pipeline);
}

main().catch(console.error);
```

## 3.6 — Ce qui se passe réellement

À ce stade :

- Aucun vertex buffer
- Aucun uniform
- Aucun état global

Le GPU :

- Appelle `vs_main` 3 fois
- Génère un triangle
- Rasterise
- Exécute `fs_main` pour chaque pixel
- Écrit dans le framebuffer

## 3.7 — Erreurs courantes

❌ Oublier `device.queue.submit`
❌ Utiliser un format de canvas différent du pipeline
❌ Modifier le pipeline à chaque frame
❌ Croire que `draw()` dessine immédiatement

## 3.8 — Résumé

À la fin du chapitre 3 :

- Tu sais écrire un shader WGSL
- Tu comprends le rôle du pipeline
- Tu sais encoder et soumettre des commandes
- Tu as affiché ton premier triangle WebGPU

# Chapitre 2 — Mise en place de WebGPU

## 2.1 — Support navigateur
Navigateurs compatibles (2025)

- ✅ Chrome / Edge (stable)
- ⚠️ Firefox (derrière flag)
- ❌ Safari (partiel / expérimental)

Vérification du support

```ts
if (!navigator.gpu) {
    throw new Error("WebGPU is not supported in this browser.");
}
```

## 2.2 — Structure minimale du projet

```
learn-webgpu/
├── index.html
├── src/
│   ├── main.ts
│   └── gpu.ts
├── tsconfig.json
└── vite.config.ts (ou équivalent)
```


Le découpage CPU / GPU est volontaire.

## 2.3 — Canvas HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <title>LearnWebGPU</title>
</head>
<body>
    <canvas id="gfx" width="800" height="600"></canvas>
    <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

## 2.4 — Obtenir l’adapter et le device

Rôle des objets
- GPUAdapter : GPU physique / backend
- GPUDevice : interface logique pour créer ressources et commandes

Code d’initialisation

```ts
// gpu.ts

export async function createDevice(): Promise<GPUDevice> {
    const adapter: GPUAdapter | null = await navigator.gpu.requestAdapter();

    if (!adapter) {
        throw new Error("Failed to get GPU adapter.");
    }

    const device: GPUDevice = await adapter.requestDevice();
    return device;
}
```

## 2.5 — Création du contexte WebGPU

```ts
// gpu.ts

export function configureCanvas(
    canvas: HTMLCanvasElement,
    device: GPUDevice
): GPUCanvasContext {

    const context = canvas.getContext("webgpu") as GPUCanvasContext;

    const format: GPUTextureFormat =
        navigator.gpu.getPreferredCanvasFormat();

    context.configure({
        device,
        format,
        alphaMode: "opaque"
    });

    return context;
}
```

## 2.6 — Point d’entrée principal

```ts
// main.ts

import { createDevice, configureCanvas } from "./gpu";

async function main(): Promise<void> {
    const canvas = document.getElementById("gfx") as HTMLCanvasElement;

    const device: GPUDevice = await createDevice();
    const context: GPUCanvasContext = configureCanvas(canvas, device);

    console.log("WebGPU initialized", { device, context });
}

main().catch(console.error);
```


À ce stade :
- ✅ WebGPU est initialisé
- ✅ Le canvas est prêt
- ❌ Aucun rendu encore

## 2.7 — Cycle de vie d’une frame (conceptuel)

Dès maintenant, chaque frame suivra ce schéma :
- Créer un CommandEncoder
- Ouvrir un RenderPass
- Enregistrer les commandes
- Fermer le pass
- Soumettre au GPU

Le GPU ne dessine rien tant que tu n’as rien soumis.

## 2.8 — Ce que nous avons accompli

À la fin du chapitre 2 :
- Le GPU est accessible
- Le canvas est configuré
- Le socle CPU ↔ GPU est prêt
- Le projet est propre et extensible

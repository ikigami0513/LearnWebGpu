# Table des matières

## Chapitre 1 — Introduction

1. Qu’est-ce que WebGPU ?
2. Pourquoi WebGPU existe ?
3. WebGPU vs WebGL vs Vulkan/Metal/DX12
4. Architecture générale du pipeline graphique
5. Ce que WebGPU ne fait pas pour toi
6. Philosophie de ce tutoriel

## Chapitre 2 — Mise en place

1. Support navigateur
2. Structure minimale du projet
3. Canvas HTML
4. Obtenir l'adapter et le device
5. Création du contexte WebGPU
6. Point d'entrée principal
7. Cycle de vie d'une frame (conceptuel)
8. Ce que nous avons accompli

## Chapitre 3 — Le triangle

1. Les shaders WGSL
2. Créer un pipeline de rendu
3. Vertex buffer
4. Command encoder & render pass
5. Présenter à l’écran

## Chapitre 4 — Buffers & attributs

1. Layout mémoire des vertex
2. Position, couleur, normales
3. Index buffer
4. Draw vs DrawIndexed

## Chapitre 5 — Coordonnées & transformations

1. Espaces de coordonnées (Model / View / Projection)
2. Matrices en WebGPU
3. Uniform buffers
4. Camera basique

## Chapitre 6 — Textures

1. Charger une image
2. Créer une texture GPU
3. Sampler
4. UV mapping

## Chapitre 7 — Depth & Stencil

1. Depth buffer
2. Z-fighting
3. Test de profondeur

## Chapitre 8 — Lighting

1. Normales
2. Lambert
3. Phong / Blinn-Phong
4. Directional / Point light

## Chapitre 9 — Materials & Uniforms avancés

1. Structs WGSL
2. Bind groups
3. Layouts explicites
4. Partage CPU ↔ GPU

## Chapitre 10 — Instancing

1. Draw indirect
2. Instance buffers
3. Performances

## Chapitre 11 — Compute shaders

1. Différence render / compute
2. Compute pipeline
3. Cas d’usage (particles, culling)

## Chapitre 12 — Architecture moteur

1. Abstraction du device
2. Resource lifetime
3. Frame graph simplifié
4. Debug & validation

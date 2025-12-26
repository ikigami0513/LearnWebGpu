# Chapitre 1 — Introduction à WebGPU

## 1.1 — Qu’est-ce que WebGPU ?

WebGPU est une API graphique et de calcul bas niveau destinée au Web.
Elle expose directement un modèle proche de Vulkan / Metal / DirectX 12, contrairement à WebGL qui est basé sur OpenGL ES.

WebGPU ne cherche pas à être simple.
Il cherche à être prévisible, explicite et performant.

## 1.2 — Pourquoi WebGPU existe ?

WebGL souffre de limitations structurelles :
- API stateful (état global implicite)
- Difficulté à exploiter le multi-threading
- Peu de contrôle sur la mémoire GPU
- Écarts de performance importants selon les drivers

WebGPU corrige cela en imposant :
- Des pipelines immuables
- Une gestion explicite des ressources
- Une séparation claire CPU ↔ GPU
- Une API conçue pour le parallélisme moderne

## 1.3 — WebGPU vs WebGL vs APIs natives
| Concept | WebGL | WebGPU |
|--- |--- |--- |
| Modèle | State machine | Command-based |
| Shaders | GLSL | WGSL |
| Buffers | Implicites | Explicites |
| Synchronisation | Cachée | Contrôlée |
| Compute shaders | ❌ | ✅ |
| Performances | Moyennes | Élevées |

Si tu comprends WebGPU, Vulkan/Metal/DX12 deviennent lisibles.

## 1.4 — Le pipeline graphique (vue d’ensemble)

WebGPU repose sur un pipeline figé et explicite :

```
CPU (TypeScript)
 └── CommandEncoder
      └── RenderPass
           ├── Vertex Shader
           ├── Rasterizer
           └── Fragment Shader
                ↓
             Framebuffer
```


Points clés :
- Le CPU prépare les commandes
- Le GPU exécute sans interaction
- Aucun état global mutable
- Tout est créé à l’avance

## 1.5 — Ce que WebGPU ne fait PAS pour toi

WebGPU ne fournit aucun :
- système de caméra
- math vectorielle
- chargement de modèles
- gestion de scène
- abstraction moteur

WebGPU est une fondation, pas un moteur.

## 1.6 — Philosophie de ce tutoriel

- ❌ pas de framework
- ❌ pas de wrapper
- ❌ pas de “magic helper”
- ✅ une API brute
- ✅ des explications avant chaque concept
- ✅ une progression logique

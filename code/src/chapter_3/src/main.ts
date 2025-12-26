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

import { createDevice, configureCanvas } from "./gpu";

async function main(): Promise<void> {
    const canvas = document.getElementById("gfx") as HTMLCanvasElement;

    const device: GPUDevice = await createDevice();
    const context: GPUCanvasContext = configureCanvas(canvas, device);

    console.log("WebGPU initialized", { device, context });
}

main().catch(console.error);

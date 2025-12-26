export async function createDevice(): Promise<GPUDevice> {
    const adapter: GPUAdapter | null = await navigator.gpu.requestAdapter();

    if (!adapter) {
        throw new Error("Failed to get GPU adapter.");
    }

    const device: GPUDevice = await adapter.requestDevice();
    return device;
}

export function configureCanvas(
    canvas: HTMLCanvasElement,
    device: GPUDevice
): GPUCanvasContext {
    const context = canvas.getContext("webgpu") as GPUCanvasContext;

    const format: GPUTextureFormat = navigator.gpu.getPreferredCanvasFormat();

    context.configure({
        device,
        format,
        alphaMode: "opaque"
    });

    return context;
}

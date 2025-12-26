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

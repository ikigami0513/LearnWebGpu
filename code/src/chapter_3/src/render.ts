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

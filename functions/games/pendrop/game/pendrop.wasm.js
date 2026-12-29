
export async function onRequestGet(context) {
    const assetUrl = new URL(
        "/games/pendrop/game/pendrop.wasm.gz",
        context.request.url
    );

    const response = await context.env.ASSETS.fetch(assetUrl);

    if (!response.ok) {
        return new Response(
            "Compressed WASM not found: " + response.status,
            { status: 404 }
        );
    }

    try {
        const stream = response.body.pipeThrough(
            new DecompressionStream("gzip")
        );

        return new Response(stream, {
            headers: {
                "Content-Type": "application/wasm",
                "Cache-Control": "no-cache"
            }
        });
    } catch (error) {
        return new Response(
            "Decompression setup failed: " + error.message,
            { status: 500 }
        );
    }
}

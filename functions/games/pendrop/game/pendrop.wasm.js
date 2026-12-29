
export async function onRequestGet(context) {
    // 圧縮されたWASMファイルを取得
    const assetUrl = new URL(
        "/games/pendrop/game/pendrop.wasm.gz",
        context.request.url
    );

    const response = await context.env.ASSETS.fetch(assetUrl);

    if (!response.ok) {
        return new Response("WASM file not found", {
            status: response.status
        });
    }

    try {
        // gzipを解凍
        const decompressedStream = response.body.pipeThrough(
            new DecompressionStream("gzip")
        );

        return new Response(decompressedStream, {
            headers: {
                "Content-Type": "application/wasm",
                "Cache-Control": "public, max-age=3600"
            }
        });
    } catch (error) {
        return new Response("WASM decompression failed", {
            status: 500
        });
    }
}

'use strict';
// Photos and world textures in a PRIVATE Vercel Blob store (@vercel/blob >= 2.3). On Vercel the SDK authenticates with the project's OIDC token
// once the store is connected (BLOB_STORE_ID is injected). Blob URLs are never sent to browsers: assets are streamed by
// the function through app routes. NOT yet run against a real Blob store.
class VercelBlobs {
  constructor(sdk, token) { this.sdk = sdk || require('@vercel/blob'); this.token = token || null; }
  options(options) { return this.token ? { ...options, token: this.token } : options; }
  blobName(key) {
    if (/^[a-f0-9]{64}\.(webp|jpg|png)$/.test(key)) return 'bays/' + key;
    if (/^textures\/[a-f0-9]{64}\.webp$/.test(key)) return key;
    throw new Error('bad blob key');
  }
  async put(key, buffer, type) { await this.sdk.put(this.blobName(key), buffer, this.options({ access: 'private', contentType: type, addRandomSuffix: false, allowOverwrite: true })); }
  async get(key) {
    const r = await this.sdk.get(this.blobName(key), this.options({ access: 'private' }));
    if (!r || r.statusCode !== 200) return null;
    return { buffer: Buffer.from(await new Response(r.stream).arrayBuffer()), type: r.blob.contentType || 'image/webp' };
  }
  async del(key) { await this.sdk.del(this.blobName(key), this.options({})); }
}
module.exports = { VercelBlobs };

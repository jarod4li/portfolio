// Serves the Vite build from static assets. Only /media/* runs through this code, to add
// HTTP Range support: Safari/iOS won't play an <video> whose server ignores byte ranges.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const range = request.headers.get("range");
    if (!range || res.status !== 200) return withAcceptRanges(res);

    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    const body = await res.arrayBuffer();
    const size = body.byteLength;
    let start, end;
    if (match && match[1] !== "") {
      start = Number(match[1]);
      end = match[2] !== "" ? Math.min(Number(match[2]), size - 1) : size - 1;
    } else if (match && match[2] !== "") {
      start = Math.max(size - Number(match[2]), 0); // suffix range: last N bytes
      end = size - 1;
    }
    if (start === undefined || start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    }

    const headers = new Headers(res.headers);
    headers.set("accept-ranges", "bytes");
    headers.set("content-range", `bytes ${start}-${end}/${size}`);
    headers.set("content-length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers });
  },
};

function withAcceptRanges(res) {
  const out = new Response(res.body, res);
  out.headers.set("accept-ranges", "bytes");
  return out;
}

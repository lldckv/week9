export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,OPTIONS,DELETE",
      "Access-Control-Allow-Headers": "*"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname !== "/" && !pathname.endsWith("/")) {
      return Response.redirect(url.origin + pathname + "/" + (url.search || ""), 308);
    }

    const dateMatch = pathname.match(/^\/(\d{2})(\d{2})(\d{2})\/?$/);
    if (dateMatch) {
      return new Response("lldckv", {
        headers: { "Content-Type": "text/plain; charset=UTF-8", ...corsHeaders }
      });
    }

    const addMatch = pathname.match(/^\/add\/([^\/]+)\/([^\/]+)\/?$/);
    if (addMatch) {
      const result = parseFloat(addMatch[1]) + parseFloat(addMatch[2]);
      return new Response(String(result), {
        headers: { "Content-Type": "text/plain; charset=UTF-8", ...corsHeaders }
      });
    }

    const mpyMatch = pathname.match(/^\/mpy\/([^\/]+)\/([^\/]+)\/?$/);
    if (mpyMatch) {
      const result = parseFloat(mpyMatch[1]) * parseFloat(mpyMatch[2]);
      return new Response(String(result), {
        headers: { "Content-Type": "text/plain; charset=UTF-8", ...corsHeaders }
      });
    }

    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=UTF-8", ...corsHeaders }
    });
  }
};
import { XMLParser } from "fast-xml-parser";

export type Topic = "Sécurité" | "Réseaux" | "Systèmes" | "IA & LLM";

export type Article = {
  id: string;
  title: string;
  url: string;
  source: string;
  topic: Topic;
  date: string; // ISO
  excerpt: string;
};

type Source = { name: string; url: string; topic: Topic; site: string };

// Uniquement des sources officielles (éditeurs, agences, constructeurs).
export const SOURCES: Source[] = [
  // Sécurité
  { name: "CERT-FR", topic: "Sécurité", url: "https://www.cert.ssi.gouv.fr/alerte/feed/", site: "cert.ssi.gouv.fr" },
  { name: "CERT-FR", topic: "Sécurité", url: "https://www.cert.ssi.gouv.fr/actualite/feed/", site: "cert.ssi.gouv.fr" },
  { name: "Cisco Talos", topic: "Sécurité", url: "https://blog.talosintelligence.com/rss/", site: "talosintelligence.com" },
  { name: "Microsoft Security", topic: "Sécurité", url: "https://www.microsoft.com/en-us/security/blog/feed/", site: "microsoft.com" },
  { name: "Google Security", topic: "Sécurité", url: "https://security.googleblog.com/feeds/posts/default", site: "googleblog.com" },
  // Réseaux
  { name: "Cloudflare", topic: "Réseaux", url: "https://blog.cloudflare.com/rss/", site: "cloudflare.com" },
  { name: "Cisco", topic: "Réseaux", url: "https://blogs.cisco.com/feed", site: "cisco.com" },
  { name: "APNIC", topic: "Réseaux", url: "https://blog.apnic.net/feed/", site: "apnic.net" },
  // Systèmes
  { name: "Kubernetes", topic: "Systèmes", url: "https://kubernetes.io/feed.xml", site: "kubernetes.io" },
  { name: "Docker", topic: "Systèmes", url: "https://www.docker.com/blog/feed/", site: "docker.com" },
  { name: "Ubuntu", topic: "Systèmes", url: "https://ubuntu.com/blog/feed", site: "ubuntu.com" },
  { name: "Red Hat", topic: "Systèmes", url: "https://www.redhat.com/en/rss/blog", site: "redhat.com" },
  // IA & LLM
  { name: "OpenAI", topic: "IA & LLM", url: "https://openai.com/news/rss.xml", site: "openai.com" },
  { name: "Google DeepMind", topic: "IA & LLM", url: "https://deepmind.google/blog/rss.xml", site: "deepmind.google" },
  { name: "Google AI", topic: "IA & LLM", url: "https://blog.google/technology/ai/rss/", site: "blog.google" },
  { name: "Hugging Face", topic: "IA & LLM", url: "https://huggingface.co/blog/feed.xml", site: "huggingface.co" },
  { name: "NVIDIA", topic: "IA & LLM", url: "https://blogs.nvidia.com/feed/", site: "nvidia.com" },
];

const PER_SOURCE = 4;
const MAX_AGE_DAYS = 21;
const PER_TOPIC = 2;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  processEntities: true,
  htmlEntities: true,
  // Garde le HTML brut des résumés pour le nettoyer nous-mêmes
  stopNodes: ["*.description", "*.summary", "*.content", "*.content:encoded", "*.title"],
});

function text(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (Array.isArray(v)) return text(v[0]);
  if (typeof v === "object") return text((v as Record<string, unknown>)["#text"]);
  return "";
}

function linkOf(v: unknown): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  const list = Array.isArray(v) ? v : [v];
  const alt =
    list.find((l) => typeof l === "object" && l && (l as any)["@_rel"] === "alternate") ??
    list.find((l) => typeof l === "object" && l && !(l as any)["@_rel"]) ??
    list[0];
  if (typeof alt === "string") return alt;
  return (alt as any)?.["@_href"] ?? text(alt);
}

function clean(html: string, max = 180): string {
  const t = html
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#0?39;|&#x27;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z]+;/gi, (m) => ({ "&rsquo;": "’", "&lsquo;": "‘", "&ldquo;": "“", "&rdquo;": "”", "&hellip;": "…", "&mdash;": "—", "&ndash;": "–" } as Record<string, string>)[m] ?? m)
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/\s+/g, " ")
    .trim();
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(" ", max)) + "…";
}

async function readSource(src: Source): Promise<Article[]> {
  try {
    const res = await fetch(src.url, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio veille; +https://github.com/SoulaymanTaoufiqui)" },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 604800 },
    });
    if (!res.ok) return [];
    const xml = parser.parse(await res.text());
    const raw: any[] = xml?.rss?.channel?.item ?? xml?.feed?.entry ?? xml?.["rdf:RDF"]?.item ?? [];
    const items = Array.isArray(raw) ? raw : [raw];
    const limit = Date.now() - MAX_AGE_DAYS * 864e5;

    return items
      .map((it): Article | null => {
        const title = clean(text(it.title), 160);
        const url = linkOf(it.link) || text(it.guid);
        const d = new Date(text(it.pubDate) || text(it.published) || text(it.updated) || text(it["dc:date"]));
        if (!title || !url.startsWith("http") || isNaN(d.getTime()) || d.getTime() < limit) return null;
        return {
          id: url,
          title,
          url,
          source: src.name,
          topic: src.topic,
          date: d.toISOString(),
          excerpt: clean(text(it.description) || text(it.summary) || text(it["content:encoded"]) || text(it.content)),
        };
      })
      .filter((a): a is Article => a !== null)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, PER_SOURCE);
  } catch {
    return [];
  }
}

export async function getVeille(): Promise<{ articles: Article[]; updatedAt: string }> {
  const all = (await Promise.all(SOURCES.map(readSource))).flat().sort((a, b) => b.date.localeCompare(a.date));
  // Sélection de la semaine : les 2 articles les plus récents par domaine, de deux sources différentes
  const topics: Topic[] = ["Sécurité", "Réseaux", "Systèmes", "IA & LLM"];
  const articles = topics.flatMap((t) => {
    const picked: Article[] = [];
    for (const a of all) {
      if (a.topic !== t || picked.some((p) => p.source === a.source || p.id === a.id)) continue;
      picked.push(a);
      if (picked.length === PER_TOPIC) break;
    }
    return picked;
  });
  return { articles, updatedAt: new Date().toISOString() };
}

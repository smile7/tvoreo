import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_DISPLAY } from "@/lib/contact";
import { getDictionary, type Dictionary } from "@/lib/i18n";
import { pageUrl, SITE_URL } from "@/lib/seo";

/* /llms.txt и /llms-full.txt се сглобяват от речниците, за да не остаряват спрямо сайта. */

const en = getDictionary("en");
const bg = getDictionary("bg");

function services(dict: Dictionary): string[] {
  return dict.services.tiles.map((tile) => `- ${tile.title}: ${tile.text}`);
}

function projects(dict: Dictionary): string[] {
  const { work } = dict;
  return [
    `- [${work.featuredTitle}](https://all4ruse.com): ${work.featuredText}`,
    ...work.others.map((project) => `- ${project.title} (${project.sector}): ${project.text}`),
  ];
}

function faq(dict: Dictionary): string[] {
  return dict.faq.items.flatMap((item) => [`### ${item.q}`, "", item.a, ""]);
}

function fullContent(dict: Dictionary): string[] {
  const { services: s, work, whyCode, process, team, faq: f } = dict;
  return [
    `# ${dict.meta.title}`,
    "",
    `> ${dict.jsonLd.description}`,
    "",
    `URL: ${pageUrl("home", dict.locale)}`,
    "",
    `## ${s.title} ${s.titleMuted}`,
    "",
    ...services(dict),
    "",
    `## ${work.title} ${work.titleAccent}`,
    "",
    ...projects(dict),
    "",
    `## ${whyCode.title} ${whyCode.titleMuted}`,
    "",
    whyCode.lede,
    "",
    ...whyCode.rows.map((row) => `- ${row.k}: ${row.tv}`),
    "",
    `## ${process.title} ${process.titleMuted}`,
    "",
    ...process.steps.map((step, i) => `${i + 1}. ${step.t} ${step.d}`),
    "",
    `## ${team.name}`,
    "",
    team.role,
    "",
    ...team.paragraphs.flatMap((text) => [text, ""]),
    `## ${f.title} ${f.titleMuted}`,
    "",
    ...faq(dict),
    `## ${dict.footer.contactTitle}`,
    "",
    `- ${dict.cta.email}: ${EMAIL}`,
    `- ${dict.cta.phone}: ${PHONE_DISPLAY}`,
    `- ${dict.footer.cityLine}`,
  ];
}

export function llmsTxt(): string {
  return [
    "# Tvoreo",
    "",
    `> ${en.jsonLd.description}`,
    "",
    bg.jsonLd.description,
    "",
    "- Name: Tvoreo, in Bulgarian also written Творео",
    `- Founder: ${en.team.name} (${bg.team.name}), [LinkedIn](${LINKEDIN_URL}), [GitHub](${GITHUB_URL})`,
    `- Location: ${en.footer.cityLine}`,
    "- Languages: Bulgarian, English",
    `- Email: ${EMAIL}`,
    `- Phone: ${PHONE_DISPLAY}`,
    "",
    "## Services",
    "",
    ...services(en),
    "",
    "## Selected work",
    "",
    ...projects(en),
    "",
    "## FAQ",
    "",
    ...faq(en),
    "## Pages",
    "",
    `- [Homepage in English](${pageUrl("home", "en")}): ${en.meta.description}`,
    `- [Начална страница на български](${pageUrl("home", "bg")}): ${bg.meta.description}`,
    `- [Request an estimate](${pageUrl("home", "en")}#ocenka): ${en.estimator.lede}`,
    `- [Full site content in English and Bulgarian](${SITE_URL}/llms-full.txt)`,
    "",
    "## Optional",
    "",
    `- [Terms of Use](${pageUrl("terms", "en")})`,
    `- [Privacy Policy](${pageUrl("privacy", "en")})`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  return [...fullContent(en), "", "---", "", ...fullContent(bg), ""].join("\n");
}

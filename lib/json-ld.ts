import { PERSON } from "@/content/person";
import { CONTACT_EMAIL, CONTACT_LINKS } from "@/content/contact";
import { QUICK_INFO_COPY } from "@/content/quick-info";
import { SITE_META, type SiteSurface } from "@/content/site-meta";
import { WORK_ITEMS, type WorkItem } from "@/content/work";
import type { Locale } from "@/lib/locale";
import { NAV_LABELS } from "@/lib/nav";
import {
  CONTACT_PATH,
  getSiteUrl,
  localePath,
  projectCaseHref,
  PROJECTS_PATH,
  WORKFLOW_PATH,
} from "@/lib/site-url";

export type JsonLdSurface = SiteSurface;

export type JsonLdNode = {
  "@type": string | readonly string[];
  "@id"?: string;
  [key: string]: unknown;
};

export type JsonLdDocument = {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
};

function personId(): string {
  return `${getSiteUrl()}/#person`;
}

function websiteId(): string {
  return `${getSiteUrl()}/#website`;
}

function pageUrl(locale: Locale, path: string): string {
  return `${getSiteUrl()}${localePath(locale, path)}`;
}

function dateCreatedFromYear(year: string): string {
  const match = year.match(/^(\d{4})/);
  return match ? match[1] : year;
}

function personNode(locale: Locale): JsonLdNode {
  return {
    "@type": "Person",
    "@id": personId(),
    name: PERSON.fullName,
    alternateName: PERSON.alternateName,
    jobTitle: PERSON.jobTitle,
    worksFor: {
      "@type": "Organization",
      name: PERSON.worksFor.name,
      url: PERSON.worksFor.url,
    },
    description: QUICK_INFO_COPY[locale].bio,
    email: CONTACT_EMAIL,
    url: pageUrl(locale, ""),
    sameAs: CONTACT_LINKS.map((link) => link.href),
    knowsAbout: [...QUICK_INFO_COPY[locale].services],
  };
}

function websiteNode(locale: Locale): JsonLdNode {
  const id = { "@id": personId() };
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: PERSON.alternateName,
    url: getSiteUrl(),
    inLanguage: locale,
    publisher: id,
    author: id,
  };
}

function webPageNode(locale: Locale): JsonLdNode {
  const url = pageUrl(locale, "");
  const meta = SITE_META[locale].home;
  return {
    "@type": "WebPage",
    "@id": url,
    name: meta.title,
    description: meta.description,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
  };
}

function collectionPageNode(locale: Locale): JsonLdNode {
  const url = pageUrl(locale, PROJECTS_PATH);
  const meta = SITE_META[locale].work;
  return {
    "@type": "CollectionPage",
    "@id": url,
    name: meta.title,
    description: meta.description,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
    mainEntity: { "@id": `${url}#itemlist` },
  };
}

function workflowPageNode(locale: Locale): JsonLdNode {
  const url = pageUrl(locale, WORKFLOW_PATH);
  const meta = SITE_META[locale].workflow;
  return {
    "@type": "WebPage",
    "@id": url,
    name: meta.title,
    description: meta.description,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
  };
}

function contactPageNode(locale: Locale): JsonLdNode {
  const url = pageUrl(locale, CONTACT_PATH);
  const meta = SITE_META[locale].contact;
  return {
    "@type": "ContactPage",
    "@id": url,
    name: meta.title,
    description: meta.description,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
  };
}

const BREADCRUMB_LEAF_PATH = {
  work: PROJECTS_PATH,
  workflow: WORKFLOW_PATH,
  contact: CONTACT_PATH,
} as const;

function breadcrumbNode(
  locale: Locale,
  leaf: keyof typeof BREADCRUMB_LEAF_PATH,
): JsonLdNode {
  const homeUrl = pageUrl(locale, "");
  const leafPath = BREADCRUMB_LEAF_PATH[leaf];
  const leafUrl = pageUrl(locale, leafPath);
  return {
    "@type": "BreadcrumbList",
    "@id": `${leafUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: NAV_LABELS[locale].home,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: NAV_LABELS[locale][leaf],
        item: leafUrl,
      },
    ],
  };
}

function casePageUrl(locale: Locale, slug: string): string {
  return `${getSiteUrl()}${projectCaseHref(locale, slug)}`;
}

function creativeWorkId(locale: Locale, slug: string): string {
  return `${casePageUrl(locale, slug)}#work`;
}

function creativeWorkNode(locale: Locale, item: WorkItem): JsonLdNode {
  const node: JsonLdNode = {
    "@type": "CreativeWork",
    "@id": creativeWorkId(locale, item.slug),
    name: item.name,
    description: item.outcome,
    dateCreated: dateCreatedFromYear(item.year),
    inLanguage: locale,
    author: { "@id": personId() },
    url: casePageUrl(locale, item.slug),
    image: item.imageSrc.startsWith("http")
      ? item.imageSrc
      : `${getSiteUrl()}${item.imageSrc}`,
  };
  if (item.liveHrefs.length > 0) {
    node.sameAs = [...item.liveHrefs];
  }
  return node;
}

function itemListNode(locale: Locale): JsonLdNode {
  const workIndexUrl = pageUrl(locale, PROJECTS_PATH);
  const items = WORK_ITEMS[locale];
  return {
    "@type": "ItemList",
    "@id": `${workIndexUrl}#itemlist`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: creativeWorkNode(locale, item),
    })),
  };
}

function caseWebPageNode(locale: Locale, item: WorkItem): JsonLdNode {
  const url = casePageUrl(locale, item.slug);
  return {
    "@type": "WebPage",
    "@id": url,
    name: `${PERSON.fullName} — ${item.name}`,
    description: item.outcome,
    url,
    inLanguage: locale,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
    mainEntity: { "@id": creativeWorkId(locale, item.slug) },
  };
}

function caseBreadcrumbNode(locale: Locale, item: WorkItem): JsonLdNode {
  const homeUrl = pageUrl(locale, "");
  const workUrl = pageUrl(locale, PROJECTS_PATH);
  const url = casePageUrl(locale, item.slug);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: NAV_LABELS[locale].home,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: NAV_LABELS[locale].work,
        item: workUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: url,
      },
    ],
  };
}

export function buildJsonLd(
  locale: Locale,
  surface: JsonLdSurface,
): JsonLdDocument {
  const graph: JsonLdNode[] = [personNode(locale), websiteNode(locale)];

  if (surface === "home") {
    graph.push(webPageNode(locale));
  } else if (surface === "workflow") {
    graph.push(workflowPageNode(locale), breadcrumbNode(locale, "workflow"));
  } else if (surface === "contact") {
    graph.push(contactPageNode(locale), breadcrumbNode(locale, "contact"));
  } else {
    graph.push(
      collectionPageNode(locale),
      breadcrumbNode(locale, "work"),
      itemListNode(locale),
    );
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildCaseJsonLd(
  locale: Locale,
  item: WorkItem,
): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(locale),
      websiteNode(locale),
      caseWebPageNode(locale, item),
      caseBreadcrumbNode(locale, item),
      creativeWorkNode(locale, item),
    ],
  };
}

export function findNode(
  document: JsonLdDocument,
  type: string,
): JsonLdNode | undefined {
  return document["@graph"].find((node) => node["@type"] === type);
}

export function findAllNodes(
  document: JsonLdDocument,
  type: string,
): JsonLdNode[] {
  return document["@graph"].flatMap((node) => collectNodesOfType(node, type));
}

function collectNodesOfType(node: unknown, type: string): JsonLdNode[] {
  if (!node || typeof node !== "object") {
    return [];
  }
  const record = node as JsonLdNode;
  const found: JsonLdNode[] = [];
  if (record["@type"] === type) {
    found.push(record);
  }
  for (const value of Object.values(record)) {
    if (Array.isArray(value)) {
      for (const child of value) {
        found.push(...collectNodesOfType(child, type));
      }
    } else {
      found.push(...collectNodesOfType(value, type));
    }
  }
  return found;
}

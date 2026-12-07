const STORAGE_KEY = 'business_blogs_data_v3';
const BOOKMARKS_KEY = 'folio_bookmarks_v1';
const NOTES_KEY = 'folio_notes_v1';
const DRAFT_KEY = 'folio_draft_v1';

export const BLOG_CATEGORIES = [
  'Architecture',
  'Strategy',
  'AI & Data',
  'Security',
  'Operations',
  'Design'
];

export const COVER_PRESETS = [
  {
    label: 'Minimal Architecture',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop'
  },
  {
    label: 'Studio Desk',
    url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop'
  },
  {
    label: 'Systems Network',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'
  },
  {
    label: 'Editorial Print',
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1000&auto=format&fit=crop'
  }
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const inferCategory = (blog) => {
  const hay = `${blog.title || ''} ${blog.content || ''}`.toLowerCase();
  if (hay.includes('security') || hay.includes('zero-trust') || hay.includes('cyber')) return 'Security';
  if (hay.includes('ai') || hay.includes('data') || hay.includes('quantum') || hay.includes('analytics')) return 'AI & Data';
  if (hay.includes('architecture') || hay.includes('cloud') || hay.includes('edge') || hay.includes('fintech')) return 'Architecture';
  if (hay.includes('design') || hay.includes('packaging') || hay.includes('customer experience')) return 'Design';
  if (hay.includes('supply chain') || hay.includes('remote') || hay.includes('workspace')) return 'Operations';
  return 'Strategy';
};

const normalizeBlog = (blog) => ({
  ...blog,
  category: blog.category || inferCategory(blog),
  tags: Array.isArray(blog.tags) ? blog.tags : [],
  likes: typeof blog.likes === 'number' ? blog.likes : 0,
  featured: Boolean(blog.featured),
  subtitle: blog.subtitle || ''
});

const initialData = [
  {
    id: '1',
    title: 'The Future of Enterprise Architecture',
    subtitle: 'Why modular boundaries and edge locality matter more than chasing every cloud trend.',
    author: 'Jane Doe',
    category: 'Architecture',
    tags: ['Cloud-Native', 'Edge', 'Systems'],
    featured: true,
    likes: 42,
    content: `Enterprise architecture is rapidly evolving with the advent of cloud-native technologies and microservices. Businesses must adapt their technological foundations to remain competitive in an increasingly digital landscape.

## Moving Beyond Monoliths Without Chaos

The integration of machine learning into core business processes is no longer a luxury, but an operational baseline. Yet teams that rush into distributed systems without clear domain boundaries often trade a single manageable monolith for a tangled web of network dependencies.

> Clarity of service boundaries beats cleverness in infrastructure every single time.

## The Edge Locality Shift

Furthermore, the rise of edge computing is pushing processing power closer to the source of data generation, minimizing latency and enabling real-time decision-making on an unprecedented scale.

- **Lower tail latency** for geographically distributed teams and sensors
- **Reduced egress costs** by filtering raw telemetry before central storage
- **Graceful offline resilience** when upstream connectivity degrades`,
    date: new Date(Date.now() - 100000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Strategies for Sustainable Business Growth',
    subtitle: 'Balancing capital discipline, durable margins, and long-horizon operational resilience.',
    author: 'John Smith',
    category: 'Strategy',
    tags: ['Growth', 'ESG', 'Capital'],
    featured: false,
    likes: 31,
    content: `Sustainable growth requires a delicate balance between deliberate expansion and disciplined risk management. Focusing on core competencies while exploring tangential markets allows for diversified revenue streams without overextending scarce engineering and leadership bandwidth.

## Competing on Time Horizon

Leadership must cultivate a culture of measured experimentation and resilience to navigate macroeconomic shifts. It is imperative to construct operating models that prioritize durable unit economics over short-term quarterly vanity metrics.

> Durable companies are built when teams optimize for the fifth year rather than the fifth week.

By integrating environmental and governance accountability directly into procurement and product design, organizations attract principled talent and build lasting trust with discerning customers.`,
    date: new Date(Date.now() - 200000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Data-Driven Decision Making in Modern Teams',
    subtitle: 'How operational telemetry turns hindsight dashboards into reliable forward decisions.',
    author: 'Alice Johnson',
    category: 'AI & Data',
    tags: ['Analytics', 'Telemetry', 'Culture'],
    featured: false,
    likes: 27,
    content: `In today's fast-paced operating environment, relying purely on intuition is no longer sufficient. Organizations must pair domain judgment with clean, well-governed operational data.

## From Reporting to Prescriptive Insight

By implementing observable data pipelines, teams uncover subtle friction points, anticipate demand shifts, and refine execution across every department.

- Define **one source of truth** for core revenue and retention metrics
- Pair quantitative anomaly alerts with qualitative customer interviews
- Invest in data literacy so front-line operators can interrogate metrics directly

Leaders must champion clear definitions so every team speaks the same analytical language.`,
    date: new Date(Date.now() - 300000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Navigating Global Supply Chain Disruptions',
    subtitle: 'Why dual-sourcing and regional buffers replaced fragile just-in-time orthodoxy.',
    author: 'Robert Chen',
    category: 'Operations',
    tags: ['Logistics', 'Resilience', 'Procurement'],
    featured: false,
    likes: 19,
    content: `The global supply chain has faced unprecedented volatility over the past several years. To build lasting resilience, enterprises are shifting from brittle just-in-time inventory models to selective just-in-case buffers.

## Regionalization and Visibility

Diversifying supplier networks, auditing tier-two component dependencies, and forecasting port bottlenecks are critical steps in mitigating disruption risk. Nearshoring initiatives continue gaining traction as manufacturers shorten lead times and reduce single-corridor exposure.`,
    date: new Date(Date.now() - 400000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '5',
    title: 'The Rise of Practical AI Governance',
    subtitle: 'Turning experimental models into audited, accountable production workflows.',
    author: 'Sarah Williams',
    category: 'AI & Data',
    tags: ['Governance', 'Automation', 'Leadership'],
    featured: false,
    likes: 36,
    content: `As machine intelligence transitions from isolated prototypes to everyday operational workflows, the need for clear executive ownership has sharpened.

## Bridging Technical Rigor and Accountability

Practical governance aligns model deployment with measurable customer outcomes, transparent evaluation benchmarks, and clear human escalation paths. This discipline bridges the gap between research teams and operating units, translating technical capabilities into dependable value.`,
    date: new Date(Date.now() - 500000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '6',
    title: 'Reimagining the Asynchronous Workspace',
    subtitle: 'Designing calm writing cultures and purposeful in-person collaboration.',
    author: 'David Lee',
    category: 'Operations',
    tags: ['Remote', 'Writing', 'Culture'],
    featured: false,
    likes: 24,
    content: `Distributed work permanently reshaped how knowledge organizations operate. While individual deep work often improves outside open-plan offices, maintaining shared context requires deliberate craft.

## Writing as Infrastructure

Forward-thinking teams replace reactive status meetings with crisp written memos, clear decision logs, and scheduled synchronous blocks reserved specifically for high-bandwidth design critiques.`,
    date: new Date(Date.now() - 600000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '7',
    title: 'Cybersecurity in a Zero-Trust World',
    subtitle: 'Replacing perimeter assumptions with identity-verified micro-segmentation.',
    author: 'Emily Davis',
    category: 'Security',
    tags: ['Zero-Trust', 'Identity', 'Defense'],
    featured: false,
    likes: 29,
    content: `With the proliferation of cloud infrastructure and distributed teams, traditional perimeter-based security is obsolete. The Zero-Trust model—operating on the principle of never trust, always verify—has become the foundational standard.

## Core Pillars of Verification

1. Continuous short-lived cryptographic identity checks
2. Strict micro-segmentation between internal services
3. Least-privilege access audited automatically on every session`,
    date: new Date(Date.now() - 700000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '8',
    title: 'Tactile Interfaces & Calm Digital Products',
    subtitle: 'Why physical metaphors, restraint, and legible hierarchy outlast visual noise.',
    author: 'Michael Brown',
    category: 'Design',
    tags: ['UI Craft', 'Typography', 'Systems'],
    featured: false,
    likes: 38,
    content: `Readers spend hours inside software tools every day, yet most interfaces treat attention carelessly. Thoughtful product design borrows from physical bookmaking and industrial hardware: clear tactile affordances, calm tonal contrast, and disciplined spacing.

> Good interface craft disappears behind the reader's thought, leaving only clarity and ease.`,
    date: new Date(Date.now() - 800000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '9',
    title: 'Quantum-Safe Cryptography Readiness',
    subtitle: 'Preparing long-lived enterprise data archives for post-quantum standards.',
    author: 'Elena Rodriguez',
    category: 'Security',
    tags: ['Cryptography', 'Post-Quantum', 'Compliance'],
    featured: false,
    likes: 21,
    content: `While general-purpose fault-tolerant quantum computers remain an active research frontier, security architects are already planning for "harvest now, decrypt later" risk.

## Inventorying Cryptographic Agility

Migrating key exchange mechanisms and certificate chains to standardized post-quantum algorithms requires clean cryptographic agility across APIs, databases, and hardware security modules.`,
    date: new Date(Date.now() - 900000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '10',
    title: 'Building Resilient Engineering Cultures',
    subtitle: 'Blameless post-mortems, psychological safety, and steady technical stewardship.',
    author: 'William Taylor',
    category: 'Strategy',
    tags: ['Leadership', 'Culture', 'Reliability'],
    featured: false,
    likes: 25,
    content: `A resilient organization adapts to unexpected failures without sliding into defensive bureaucracy. This requires psychological safety paired with high engineering standards—where incidents are treated as system design feedback rather than personal blame.`,
    date: new Date(Date.now() - 1000000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '11',
    title: 'Modern Ledger Architecture in Fintech',
    subtitle: 'Designing idempotent, double-entry financial systems at scale.',
    author: 'Sophia Martinez',
    category: 'Architecture',
    tags: ['Fintech', 'Ledgers', 'Consistency'],
    featured: false,
    likes: 33,
    content: `Financial infrastructure depends on immutable auditability. Whether settling instant payments or reconciling multi-currency accounts, immutable double-entry ledgers and strict idempotency keys remain the bedrock of trustworthy fintech engineering.`,
    date: new Date(Date.now() - 1100000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '12',
    title: 'Circular Packaging & Industrial Design',
    subtitle: 'Material innovation that cuts waste while elevating physical unboxing.',
    author: 'Thomas Anderson',
    category: 'Design',
    tags: ['Sustainability', 'Materials', 'Industrial'],
    featured: false,
    likes: 18,
    content: `Material science and industrial design are converging around circular packaging. Replacing laminated plastics with molded fiber and mono-material closures lowers freight weight while delivering an unmistakably refined tactile feel.`,
    date: new Date(Date.now() - 1200000000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1000&auto=format&fit=crop'
  }
];

const getStoredBlogs = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
      return initialData;
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return initialData;
    return parsed.map(normalizeBlog);
  } catch {
    return initialData;
  }
};

export const getBlogs = async () => {
  await delay(260);
  return getStoredBlogs();
};

export const getBlogById = async (id) => {
  await delay(180);
  const blogs = getStoredBlogs();
  const blog = blogs.find((b) => b.id === String(id));
  if (!blog) throw new Error('Blog not found');
  return normalizeBlog(blog);
};

export const createBlog = async (blog) => {
  await delay(300);
  const blogs = getStoredBlogs();
  const newBlog = normalizeBlog({
    ...blog,
    id: Date.now().toString(),
    date: new Date().toISOString(),
    likes: 0
  });
  blogs.unshift(newBlog);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return newBlog;
};

export const updateBlog = async (id, updatedBlog) => {
  await delay(300);
  const blogs = getStoredBlogs();
  const index = blogs.findIndex((b) => b.id === String(id));
  if (index === -1) throw new Error('Blog not found');

  blogs[index] = normalizeBlog({
    ...blogs[index],
    ...updatedBlog,
    updatedAt: new Date().toISOString()
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return blogs[index];
};

export const deleteBlog = async (id) => {
  await delay(250);
  const blogs = getStoredBlogs().filter((b) => b.id !== String(id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return { success: true };
};

export const toggleBlogLike = (id) => {
  const blogs = getStoredBlogs();
  const likedIds = getLikedIds();
  const isLiked = likedIds.includes(String(id));
  const nextLiked = isLiked
    ? likedIds.filter((item) => item !== String(id))
    : [...likedIds, String(id)];

  localStorage.setItem('folio_liked_ids_v1', JSON.stringify(nextLiked));

  const updatedBlogs = blogs.map((b) => {
    if (b.id !== String(id)) return b;
    const current = typeof b.likes === 'number' ? b.likes : 0;
    return { ...b, likes: Math.max(0, current + (isLiked ? -1 : 1)) };
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBlogs));
  const updatedBlog = updatedBlogs.find((b) => b.id === String(id));
  return { likes: updatedBlog?.likes ?? 0, liked: !isLiked };
};

export const getLikedIds = () => {
  try {
    const raw = localStorage.getItem('folio_liked_ids_v1');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const getBookmarks = () => {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const toggleBookmark = (id) => {
  const bookmarks = getBookmarks();
  const strId = String(id);
  const exists = bookmarks.includes(strId);
  const next = exists ? bookmarks.filter((b) => b !== strId) : [strId, ...bookmarks];
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  return { bookmarks: next, bookmarked: !exists };
};

export const getNotesByBlogId = (blogId) => {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    const all = raw ? JSON.parse(raw) : {};
    return Array.isArray(all[String(blogId)]) ? all[String(blogId)] : [];
  } catch {
    return [];
  }
};

export const addNoteToBlog = (blogId, { author, body }) => {
  const raw = localStorage.getItem(NOTES_KEY);
  const all = raw ? JSON.parse(raw) : {};
  const key = String(blogId);
  const existing = Array.isArray(all[key]) ? all[key] : [];
  const note = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: author.trim(),
    body: body.trim(),
    createdAt: new Date().toISOString()
  };
  all[key] = [note, ...existing];
  localStorage.setItem(NOTES_KEY, JSON.stringify(all));
  return all[key];
};

export const deleteNoteFromBlog = (blogId, noteId) => {
  const raw = localStorage.getItem(NOTES_KEY);
  const all = raw ? JSON.parse(raw) : {};
  const key = String(blogId);
  const existing = Array.isArray(all[key]) ? all[key] : [];
  all[key] = existing.filter((n) => n.id !== noteId);
  localStorage.setItem(NOTES_KEY, JSON.stringify(all));
  return all[key];
};

export const getSavedDraft = () => {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveDraft = (draft) => {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...draft, savedAt: new Date().toISOString() }));
  } catch {
    // Ignore storage errors
  }
};

export const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore storage errors
  }
};

export const resetDemoArchive = async () => {
  await delay(200);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData.map(normalizeBlog);
};

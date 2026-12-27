// Every post on the site, newest last. The homepage, the posts page and the
// article page all read this list, so a new post is added here once:
// 1. put the text in /medium and its images in /medium/images/{id}/
// 2. make the card picture: cwebp -q 78 -resize 960 0 img-01.png -o medium/thumbs/{id}.webp
// 3. add the entry below, and the article to sitemap.xml
window.FUNABLE_POSTS = [
  {
    id: "01",
    title: "Running N8N Locally with Ngrok",
    category: "tech",
    published: "2025-10-27",
    description: "Run N8N locally and expose it via Ngrok tunnel for webhook callbacks.",
    mediumUrl: "https://medium.com/@mister.funable/running-n8n-locally-with-ngrok-734af69e1530",
    file: "/medium/01 - Running N8N Locally with Ngrok.md"
  },
  {
    id: "02",
    title: "How (Not) to Work with Local Files in N8N",
    category: "tech",
    published: "2025-11-10",
    description: "Lessons learned automating video uploads and working with local files in n8n.",
    mediumUrl: "https://medium.com/@mister.funable/how-not-to-work-with-local-files-in-n8n-8c4545a3f2b2",
    file: "/medium/02 - How (Not) to Work with Local Files in N8N.md"
  },
  {
    id: "03",
    title: "Getting Started with Meshtastic on Heltec V3 and LILYGO T-Beam",
    category: "tech",
    published: "2025-11-14",
    description: "Introduction to Meshtastic mesh networking with Heltec V3 and LILYGO T-Beam devices.",
    mediumUrl: "https://radiohackers.com/getting-started-with-meshtastic-on-heltec-v3-and-lilygo-t-beam-e287f44df7b8",
    file: "/medium/03 - Getting Started with Meshtastic on Heltec V3 and LILYGO T-Beam.md"
  },
  {
    id: "04",
    title: "Meshtastic Questions I Had After Getting Started",
    category: "tech",
    published: "2025-11-14",
    description: "Q&A covering common Meshtastic questions from beginner to intermediate level.",
    mediumUrl: "https://medium.com/@mister.funable/meshtastic-questions-i-had-after-getting-started-b0a634a39bae",
    file: "/medium/04 - Meshtastic Questions I Had After Getting Started.md"
  },
  {
    id: "05",
    title: "Setting Up a Local Meshtastic Message Forwarder",
    category: "tech",
    published: "2025-11-14",
    description: "Set up a local forwarder that listens to Meshtastic channels and exports messages via Python.",
    mediumUrl: "https://medium.com/@mister.funable/setting-up-a-local-meshtastic-message-forwarder-c527bca2eb0e",
    file: "/medium/05 - Setting Up a Local Meshtastic Message Forwarder.md"
  },
  {
    id: "06",
    title: "N8N Nodes You Should Know (But Probably Don't)",
    category: "tech",
    published: "2025-11-16",
    description: "Overlooked N8N nodes that simplify projects and reduce maintenance.",
    mediumUrl: "https://medium.com/@mister.funable/n8n-nodes-you-should-know-but-probably-dont-06d61b77c457",
    file: "/medium/06 - N8N Nodes You Should Know (But Probably Don't).md"
  },
  {
    id: "07",
    title: "Sony A6700 Settings for Unboxing and Figure Videos",
    category: "anime-dolls",
    published: "2025-11-17",
    description: "Camera settings guide for the Sony A6700 for recording unboxing and collectible videos.",
    mediumUrl: "https://medium.com/@mister.funable/sony-a6700-settings-for-unboxing-and-figure-videos-4ca3ddd4ecac",
    file: "/medium/07 - Sony A6700 Settings for Unboxing and Figure Videos.md"
  },
  {
    id: "08",
    title: "Fixing N8N Docker Error: The X-Forwarded-For Issue + Bonus",
    category: "tech",
    published: "2025-11-18",
    description: "Troubleshooting X-Forwarded-For header and trust proxy issues in N8N Docker with Ngrok.",
    mediumUrl: "https://medium.com/@mister.funable/fixing-n8n-docker-error-the-x-forwarded-for-issue-bonus-d6924694b09a",
    file: "/medium/08 - Fixing N8N Docker Error The X-Forwarded-For Issue + Bonus.md"
  },
  {
    id: "09",
    title: "Getting Instagram Posts with N8N (The Simple Way Part 1)",
    category: "tech",
    published: "2025-11-18",
    description: "Streamlined guide for automating Instagram post sharing through N8N.",
    mediumUrl: "https://medium.com/@mister.funable/getting-instagram-posts-with-n8n-the-simple-way-part-1-c66cb5217054",
    file: "/medium/09 - Getting Instagram Posts with N8N (The Simple Way Part 1).md"
  },
  {
    id: "10",
    title: "Figma Body Alternatives: From Archetypes to… Art",
    category: "anime-dolls",
    published: "2025-11-19",
    description: "Exploring alternative body options for Figma figures beyond the standard Archetype She.",
    mediumUrl: "https://medium.com/@mister.funable/figma-body-alternatives-from-archetypes-to-art-b02c4a78390b",
    file: "/medium/10 - Figma Body Alternatives From Archetypes to… Art.md"
  },
  {
    id: "11",
    title: "How to Publish Your n8n Template",
    category: "tech",
    published: "2025-11-21",
    description: "Guide to sharing custom n8n workflow templates with the community.",
    mediumUrl: "https://medium.com/@mister.funable/how-to-publish-your-n8n-template-375832d8efd7",
    file: "/medium/11 - How to Publish Your n8n Template.md"
  },
  {
    id: "12",
    title: "About Prompts, AI and Playing with Nanobana Pro",
    category: "anime-dolls",
    published: "2025-11-21",
    description: "AI image generation and prompt engineering using character design as a case study.",
    mediumUrl: "https://medium.com/@mister.funable/about-prompts-ai-and-playing-with-nanobana-pro-3737479e6f53",
    file: "/medium/12 - About Prompts, AI and Playing with Nanobana Pro.md"
  },
  {
    id: "13",
    title: "My Favorite Figmas — 2025",
    category: "anime-dolls",
    published: "2025-11-26",
    description: "A personal showcase of 160+ Figma collectibles with commentary on favorites.",
    mediumUrl: "https://medium.com/@mister.funable/my-favorite-figmas-2025-a4dd70db6be4",
    file: "/medium/13 - My Favorite Figmas — 2025.md"
  },
  {
    id: "14",
    title: "Backing Up N8N When the Data Lives in a Docker Volume",
    category: "tech",
    published: "2025-12-06",
    description: "How to back up and migrate n8n workflows and credentials stored in a Docker volume.",
    mediumUrl: "https://funable.medium.com/backing-up-n8n-when-the-data-lives-in-a-docker-volume-62e200d79172",
    file: "/medium/14 - Backing Up N8N When the Data Lives in a Docker Volume.md"
  },
  {
    id: "15",
    title: "BoardGameGeek Player Resources / Aids",
    category: "tech",
    published: "2025-12-21",
    description: "Finding community-made player aids and quick-reference sheets on BoardGameGeek.",
    mediumUrl: "https://funable.medium.com/boardgamegeek-player-resources-aids-b0a37d238455",
    file: "/medium/15 - BoardGameGeek Player Resources Aids.md"
  },
  {
    id: "16",
    title: "Marvel Champions Resources",
    category: "tech",
    published: "2025-12-21",
    description: "Curated Marvel Champions LCG resources including guides, deck builders, and reference materials.",
    mediumUrl: "https://funable.medium.com/marvel-champions-resources-7f6cef0bffe7",
    file: "/medium/16 - Marvel Champions Resources.md"
  },
  {
    id: "17",
    title: "Sony A6700 Updated Settings for Turntables with a Green Background",
    category: "anime-dolls",
    published: "2025-12-27",
    description: "Updated camera settings for shooting figure turntable videos with a green background.",
    mediumUrl: "https://funable.medium.com/sony-a6700-updated-settings-for-turntables-with-a-green-background-657dcd66d160",
    file: "/medium/17 - Sony A6700 Updated Settings for Turntables with a Green Background.md"
  },
  {
    id: "18",
    title: "A Silly Little osascript Utility That Types Notes For You",
    category: "tech",
    published: "2025-12-29",
    description: "A small AppleScript utility that picks a random line and types it into TextEdit on macOS.",
    mediumUrl: "https://funable.medium.com/a-silly-little-osascript-utility-that-types-notes-for-you-dc5948a523d2",
    file: "/medium/18 - A Silly Little osascript Utility That Types Notes For You.md"
  },
  {
    id: "19",
    title: "How to Design Your Medium Profile",
    category: "tech",
    published: "2025-12-29",
    description: "Customizing your Medium profile to match your branding across platforms.",
    mediumUrl: "https://funable.medium.com/how-to-design-your-medium-profile-47d93edd7e9d",
    file: "/medium/19 - How to Design Your Medium Profile.md"
  },
  {
    id: "20",
    title: "Getting Instagram Posts with N8N (The Simple Way Part 2: The Final Part)",
    category: "tech",
    published: "2025-12-31",
    description: "Building an n8n workflow that auto-fetches Instagram posts and cross-posts them to Twitter/X.",
    mediumUrl: "https://funable.medium.com/getting-instagram-posts-with-n8n-the-simple-way-part-2-the-final-part-fdad1e999d74",
    file: "/medium/20 - Getting Instagram Posts with N8N (The Simple Way Part 2 The Final Part).md"
  },
  {
    id: "21",
    title: "Adding Multiple Instagram Accounts to Your n8n Automation",
    category: "tech",
    published: "2026-01-01",
    description: "Extending an n8n Instagram workflow to support multiple accounts via the Meta Developer Portal.",
    mediumUrl: "https://funable.medium.com/adding-multiple-instagram-accounts-to-your-n8n-automation-772fd26af4a1",
    file: "/medium/21 - Adding Multiple Instagram Accounts to Your n8n Automation.md"
  },
  {
    id: "22",
    title: "From Zero — YouTube Lessons Part 0",
    category: "tech",
    published: "2026-01-03",
    description: "Reflections on losing a YouTube channel and lessons learned about starting over.",
    mediumUrl: "https://funable.medium.com/from-zero-youtube-lessons-part-0-822bb8a9c883",
    file: "/medium/22 - From Zero — YouTube Lessons Part 0.md"
  },
  {
    id: "23",
    title: "From Zero — YouTube Lessons Part 1",
    category: "tech",
    published: "2026-01-03",
    description: "Practical advice on growing a YouTube channel from personal experience reaching 1,000+ subs.",
    mediumUrl: "https://funable.medium.com/from-zero-youtube-lessons-part-1-efd9a93f2d1b",
    file: "/medium/23 - From Zero — YouTube Lessons Part 1.md"
  },
  {
    id: "24",
    title: "Part 3— Designing a Mascot/Logo: A Fresh Start",
    category: "tech",
    published: "2026-01-05",
    description: "Redesigning a channel mascot using AI image generation for a simplified recognizable design.",
    mediumUrl: "https://funable.medium.com/part-3-designing-a-mascot-logo-a-fresh-start-45f17906c0d2",
    file: "/medium/24 - Part 3— Designing a MascotLogo A Fresh Start.md"
  },
  {
    id: "25",
    title: "Why Your AI Images Look Worse After Each Iteration",
    category: "tech",
    published: "2026-01-12",
    description: "Why repeatedly iterating over AI-generated images degrades quality and what to do about it.",
    mediumUrl: "https://funable.medium.com/why-your-ai-images-look-worse-after-each-iteration-b66abc24fced",
    file: "/medium/25 - Why Your AI Images Look Worse After Each Iteration.md"
  },
  {
    id: "26",
    title: "Uploading Instagram Videos to YouTube with n8n",
    category: "tech",
    published: "2026-01-17",
    description: "An n8n workflow that pulls videos from Instagram and uploads them to YouTube on a schedule.",
    mediumUrl: "https://funable.medium.com/uploading-instagram-videos-to-youtube-with-n8n-6df5ad3c2523",
    file: "/medium/26 - Uploading Instagram Videos to YouTube with n8n.md"
  },
  {
    id: "27",
    title: "Side Notes #1: What Yu-Gi-Oh Taught Me About Leadership",
    category: "tech",
    published: "2026-01-23",
    description: "Connecting lessons from playing Yu-Gi-Oh to the leadership skill of helping people shine.",
    mediumUrl: "https://funable.medium.com/side-notes-1-what-yu-gi-oh-taught-me-about-leadership-cd13634fbde7",
    file: "/medium/27 - Side Notes #1 What Yu-Gi-Oh Taught Me About Leadership.md"
  },
  {
    id: "28",
    title: "Claude Code (Part 1): Do You Actually Need This If You Have Cursor?",
    category: "tech",
    published: "2026-01-23",
    description: "Overview of Claude Code as a terminal AI coding assistant and how it complements Cursor.",
    mediumUrl: "https://funable.medium.com/claude-code-part-1-do-you-actually-need-this-if-you-have-cursor-30b902668de4",
    file: "/medium/28 - Claude Code (Part 1) Do You Actually Need This If You Have Cursor.md"
  },
  {
    id: "29",
    title: "Backing Up My Medium Posts",
    category: "tech",
    published: "2026-02-15",
    description: "A script that backs up my Medium posts to Markdown and hosts them on my own static site.",
    mediumUrl: "https://funable.medium.com/backing-up-my-medium-posts-4fa884d9c138",
    file: "/medium/29 - Backing Up My Medium Posts.md"
  },
  {
    id: "30",
    title: "Substack as a Medium Alternative",
    category: "tech",
    published: "2026-02-16",
    description: "Substack and a self-hosted blog as ways to read my posts without a Medium account.",
    mediumUrl: "https://funable.medium.com/substack-as-a-medium-alternative-96480741598e",
    file: "/medium/30 - Substack as a Medium Alternative.md"
  },
  {
    id: "31",
    title: "N8N Instagram Backups with Metadata to Google Drive",
    category: "tech",
    published: "2026-02-17",
    description: "An n8n workflow that backs up Instagram videos to Google Drive with their captions and tags.",
    mediumUrl: "https://funable.medium.com/n8n-instagram-backups-with-metadata-to-google-drive-f0167bf0af28",
    file: "/medium/31 - N8N Instagram Backups with Metadata to Google Drive.md"
  },
  {
    id: "32",
    title: "Is It Worth Buying a $4,000–8,000 Machine to Run AI Locally?",
    category: "tech",
    published: "2026-06-09",
    description: "The limits and caveats of buying an expensive machine to run AI models at home.",
    mediumUrl: "https://funable.medium.com/is-it-worth-buying-a-4-000-8-000-machine-to-run-ai-locally-0ab68088a6e0",
    file: "/medium/32 - Is It Worth Buying a $4,000–8,000 Machine to Run AI Locally.md"
  },
  {
    id: "33",
    title: "Sekilist: An Index for Adult Dolls",
    category: "anime-dolls",
    published: "2026-08-10",
    description: "An index of 1/1 scale doll companies, and the questions to answer before buying one.",
    mediumUrl: "https://funable.medium.com/sekilist-an-index-for-adult-dolls-15ee45261566",
    file: "/medium/33 - Sekilist An Index for Adult Dolls.md"
  },
  {
    id: "34",
    title: "Nanobanana Pro won't use your free Google Cloud credits",
    category: "tech",
    published: "2026-08-21",
    description: "Google Cloud promotional credits no longer pay for Nanobanana Pro in AI Studio.",
    mediumUrl: "https://funable.medium.com/nanobanana-pro-wont-use-your-free-google-cloud-credits-67a60c1b9bba",
    file: "/medium/34 - Nanobanana Pro won't use your free Google Cloud credits.md"
  }
];

window.FunablePosts = {
  all: window.FUNABLE_POSTS,

  newestFirst() {
    return this.all.slice().sort((a, b) =>
      b.published.localeCompare(a.published) || b.id.localeCompare(a.id));
  },

  byId(id) {
    return this.all.find((post) => post.id === String(id).padStart(2, '0')) || null;
  },

  url(post) {
    return `/posts/article.html?id=${post.id}`;
  },

  // The picture on the cards. The article itself shows the full-size images.
  thumb(post) {
    return `/medium/thumbs/${post.id}.webp`;
  },

  categoryLabel(post) {
    return post.category === 'anime-dolls' ? 'Anime & Dolls' : 'Tech';
  },

  formatDate(post, month) {
    return new Date(`${post.published}T00:00:00`)
      .toLocaleDateString('en-US', { year: 'numeric', month: month || 'short', day: 'numeric' });
  },

  escape(text) {
    const span = document.createElement('span');
    span.textContent = text;
    return span.innerHTML.replace(/"/g, '&quot;');
  }
};

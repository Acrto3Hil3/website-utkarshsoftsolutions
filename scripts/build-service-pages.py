"""Generates the static service landing pages in public/<slug>/index.html.

Plain HTML (no JavaScript) so search engines and AI assistants can read them.
Edit PAGES below and run:  python3 scripts/build-service-pages.py
"""
import json
import os

BASE = "https://utkarshsoftsolutions.vercel.app"
WA = "https://wa.me/916283844258"
PHONE = "+91 62838 44258"

PAGES = [
    {
        "slug": "website-development-ludhiana",
        "title": "Website Development Company in Ludhiana | Utkarsh Soft Solutions",
        "desc": "Business websites for shops, manufacturers, clinics and service businesses in Ludhiana and Punjab. Mobile-first, fast, Google-ready, with a WhatsApp enquiry button. Free consultation on WhatsApp.",
        "service": "Website development",
        "h1": "Website development for small and medium businesses in Ludhiana",
        "intro": "Most customers now check a business online before they call or visit. If your business has no website, or the website does not open properly on a phone, many of them simply move on to the next result. We build websites for Ludhiana and Punjab businesses that open quickly on mobile, explain what you sell, and send enquiries straight to your WhatsApp.",
        "get_title": "What your website includes",
        "get": [
            "Mobile-first design that reads well on a phone, where most of your visitors are",
            "Pages for your products or services, photos, location map and contact details",
            "A WhatsApp button and click-to-call on every page, so enquiries reach you directly",
            "Basic SEO setup: page titles, descriptions, sitemap and Google Search Console",
            "Connection to your Google Business Profile, Instagram and Facebook",
            "Hosting and SSL (https) set up, and a handover so you know how it works",
        ],
        "who_title": "Who it is for",
        "who": "Shops and showrooms, wholesalers and distributors, manufacturers who want buyers from other states or countries, clinics, coaching centres, restaurants and cafes, and any service business that gets most of its enquiries on WhatsApp.",
        "steps": [
            ("Free call or WhatsApp chat", "We understand your business, your customers and what the website must do."),
            ("Design and content", "We plan the pages, write or polish the text with you, and show you the design before building."),
            ("Build and launch", "We build the site, connect your domain, WhatsApp and Google, and test it on phones."),
            ("Support", "After launch we help with changes, updates and maintenance when you need them."),
        ],
        "faq": [
            ("How long does a business website take?", "A simple business website usually takes one to three weeks, depending on how many pages it has and how quickly the content and photos are ready."),
            ("Can I update the website myself?", "Yes. If you want to edit text, photos or products yourself, we build it on a system you can manage and show you how to use it."),
            ("Do I need a website if I already have Instagram?", "Instagram helps people who already follow you. A website and Google listing help new customers who search for what you sell, and they look more trustworthy to bulk buyers and companies."),
            ("Do you build e-commerce websites?", "Yes. We build online stores with product catalogues, payments and order notifications on WhatsApp."),
        ],
    },
    {
        "slug": "seo-services-ludhiana",
        "title": "SEO Services & Google Business Profile Setup in Ludhiana | Utkarsh Soft Solutions",
        "desc": "Local SEO for Ludhiana and Punjab businesses: Google Business Profile setup and optimisation, website SEO, reviews and local listings so customers find you on Google and Maps.",
        "service": "SEO and Google Business Profile",
        "h1": "SEO and Google Business Profile for local businesses in Ludhiana",
        "intro": "When someone searches for a product or service in Ludhiana, Google shows a map with a few businesses and a list of websites. The businesses in those spots get most of the calls. Local SEO is the work that helps your business appear there: a complete Google Business Profile, a website Google can understand, consistent details across the web, and genuine reviews from real customers.",
        "get_title": "What we do",
        "get": [
            "Google Business Profile setup or clean-up: categories, services, photos, hours, posts and WhatsApp/call buttons",
            "Website SEO: page titles, descriptions, headings, speed, mobile check and structured data",
            "Keyword research for what your customers actually search, in English, Hindi and Punjabi spellings",
            "Google Search Console setup, sitemap and indexing checks",
            "Consistent business name, phone and location across directories and social profiles",
            "A simple routine to ask happy customers for reviews (we never buy or fake reviews)",
        ],
        "who_title": "Who it is for",
        "who": "Any business that wants more customers from Google and Google Maps: shops, wholesalers, manufacturers, clinics, schools and coaching centres, hotels, cafes, real estate and local service providers.",
        "steps": [
            ("Free Google check", "Send your business name on WhatsApp. We look at how you appear on Google and Maps today."),
            ("Fix the basics", "We complete and correct your Google Business Profile and website foundations."),
            ("Grow", "Monthly posts, new pages for the services you want to rank for, and review requests."),
            ("Report", "A short monthly update on searches, calls and what changed, in plain language."),
        ],
        "faq": [
            ("How long does SEO take to show results?", "Google Business Profile fixes can show results within weeks. Website rankings usually take a few months, because Google needs time to find and trust new pages. Nobody can honestly guarantee a number one position."),
            ("Do I need a website for local SEO?", "A Google Business Profile alone can bring calls, but a website gives Google much more information about your services and helps you appear for more searches."),
            ("Can you get my business on Google Maps?", "Yes. We create or claim your Google Business Profile, complete the verification steps with you, and set up the details so customers can call, chat or get directions."),
            ("Do you write content in Hindi or Punjabi?", "Yes, we can add Hindi or Punjabi content where your customers search in those languages."),
        ],
    },
    {
        "slug": "mobile-app-development-ludhiana",
        "title": "Mobile App Development Company in Ludhiana (Android & iOS) | Utkarsh Soft Solutions",
        "desc": "Android and iOS apps for Ludhiana and Punjab businesses: ordering and booking apps, dealer and distributor apps, staff and field-sales apps, connected to WhatsApp and your billing.",
        "service": "Mobile app development",
        "h1": "Mobile app development for businesses in Ludhiana and Punjab",
        "intro": "An app makes sense when customers, dealers or staff need to do something again and again: place repeat orders, book appointments, check stock, mark attendance or record a sale in the field. We build Android and iOS apps for small and medium businesses that are simple for your people to use and connect to the systems you already have.",
        "get_title": "Apps we build",
        "get": [
            "Ordering and catalogue apps for wholesalers, distributors and their dealers",
            "Booking apps for clinics, salons, coaching centres and service businesses",
            "Field staff apps: attendance with location, visit reports and order taking",
            "Customer apps with loyalty points, offers and order history",
            "Admin dashboards and web apps that work alongside the mobile app",
            "Connections to WhatsApp, payment gateways, billing and stock software",
        ],
        "who_title": "Who it is for",
        "who": "Businesses with repeat customers or many dealers, teams working in the field, and owners who want orders and reports in one place instead of scattered across calls, diaries and chats.",
        "steps": [
            ("Understand the workflow", "We map how orders, bookings or reports happen today and where time is lost."),
            ("Prototype", "You see clickable screens before development starts, so changes are cheap."),
            ("Build and test", "We build the app, test it with your real users and fix what they find."),
            ("Publish and support", "We publish on Google Play and the App Store and keep it updated."),
        ],
        "faq": [
            ("Should I build an app or a website first?", "Most businesses should start with a website and Google listing. An app is worth it when the same people use it often, such as dealers ordering every week or staff reporting every day."),
            ("Do you build for both Android and iPhone?", "Yes. We usually build one app that runs on both, which keeps cost and maintenance lower."),
            ("Can the app work with my billing or stock software?", "In many cases yes. We connect to existing systems where they allow it, or build the billing and stock module as part of the project."),
            ("Who owns the app and the code?", "You do. The app is published under your business name and the code is handed over to you."),
        ],
    },
    {
        "slug": "website-redesign-maintenance-cloud",
        "title": "Website Redesign, Maintenance, Hosting & Cloud Deployment | Utkarsh Soft Solutions, Ludhiana",
        "desc": "Old, slow or broken website? We redesign, speed up, secure and maintain business websites, and handle hosting, domains, SSL, backups and cloud deployment on AWS, Vercel and more.",
        "service": "Website redesign, maintenance, hosting and cloud deployment",
        "h1": "Website redesign, maintenance, hosting and cloud deployment",
        "intro": "Many business websites were built years ago and then left alone. They load slowly, break on phones, show old prices or stop working when a domain or hosting plan expires. We take over existing websites, redesign them where needed, and keep them fast, secure and up to date, so you do not have to think about the technical side.",
        "get_title": "What we take care of",
        "get": [
            "Redesign of old websites into a modern, mobile-first layout, keeping your content and Google rankings",
            "Speed and security fixes: images, caching, SSL (https), updates and malware clean-up",
            "Monthly maintenance: content changes, plugin and software updates, uptime checks and backups",
            "Domain, email and hosting setup or migration, without losing your existing email",
            "Cloud deployment and DevOps on AWS, Vercel, Hostinger and other providers",
            "Fixes for broken forms, WhatsApp buttons, payment pages and contact details",
        ],
        "who_title": "Who it is for",
        "who": "Businesses whose website looks outdated, is slow on mobile, was built by someone who is no longer available, or has stopped working after a hosting or domain problem.",
        "steps": [
            ("Free website check", "Send your website link on WhatsApp. We check speed, mobile layout, security and Google basics."),
            ("Plan", "We tell you what needs fixing now, what can wait, and what a redesign would change."),
            ("Fix or redesign", "We make the changes on a copy first, then switch over without downtime."),
            ("Maintain", "Optional monthly plan for updates, backups, monitoring and small changes."),
        ],
        "faq": [
            ("Will a redesign hurt my Google rankings?", "Not if it is done carefully. We keep the pages and addresses that already rank, redirect anything that moves, and check Search Console after launch."),
            ("Can you work on a website someone else built?", "Yes. We regularly take over WordPress, custom and hosted websites. You will need to share access to the hosting and domain."),
            ("Do you offer monthly maintenance?", "Yes. We offer maintenance plans that cover updates, backups, monitoring and small content changes."),
            ("Can you move my website to faster or cheaper hosting?", "Yes. We migrate websites and email to a suitable host and set up SSL and backups as part of the move."),
        ],
    },
]

CSS = """
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#0c1324;color:#dfe5f2;line-height:1.65}
a{color:#7fb2ff}header,main,footer{max-width:880px;margin:0 auto;padding:0 20px}
header{display:flex;justify-content:space-between;align-items:center;padding-top:22px;padding-bottom:22px}
header a.brand{color:#fff;font-weight:800;text-decoration:none;letter-spacing:.5px}
.wa{display:inline-block;background:#25D366;color:#062e16;font-weight:800;text-decoration:none;padding:12px 18px;border-radius:12px}
h1{font-size:2.1rem;line-height:1.2;color:#fff;margin:24px 0 12px}h2{color:#fff;margin-top:36px}
.lead{font-size:1.1rem;color:#c5cde0}.box{background:#131c33;border:1px solid #24304f;border-radius:16px;padding:20px 24px;margin:24px 0}
ol li,ul li{margin:6px 0}dt{font-weight:700;color:#fff;margin-top:16px}dd{margin:4px 0 0}
nav.more a{display:inline-block;margin:4px 10px 4px 0}footer{padding-top:30px;padding-bottom:40px;color:#9aa6c2;font-size:.9rem}
"""


def page(p):
    url = f"{BASE}/{p['slug']}/"
    others = [o for o in PAGES if o["slug"] != p["slug"]]
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "name": p["service"],
                "serviceType": p["service"],
                "url": url,
                "description": p["desc"],
                "provider": {"@id": f"{BASE}/#business", "@type": "ProfessionalService", "name": "Utkarsh Soft Solutions", "url": f"{BASE}/", "telephone": "+91-62838-44258"},
                "areaServed": [{"@type": "City", "name": "Ludhiana"}, {"@type": "State", "name": "Punjab"}, {"@type": "Country", "name": "India"}],
            },
            {
                "@type": "FAQPage",
                "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]],
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE}/"},
                    {"@type": "ListItem", "position": 2, "name": p["service"], "item": url},
                ],
            },
        ],
    }
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")
    get = "\n".join(f"<li>{esc(x)}</li>" for x in p["get"])
    steps = "\n".join(f"<li><strong>{esc(t)}.</strong> {esc(d)}</li>" for t, d in p["steps"])
    faq = "\n".join(f"<dt>{esc(q)}</dt><dd>{esc(a)}</dd>" for q, a in p["faq"])
    more = "\n".join(f'<a href="/{o["slug"]}/">{esc(o["service"])}</a>' for o in others)
    return f"""<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(p['title'])}</title>
<meta name="description" content="{esc(p['desc'])}">
<link rel="canonical" href="{url}">
<link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(p['title'])}">
<meta property="og:description" content="{esc(p['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a class="brand" href="/">UTKARSH SOFT SOLUTIONS</a><a class="wa" href="{WA}">WhatsApp us</a></header>
<main>
<h1>{esc(p['h1'])}</h1>
<p class="lead">{esc(p['intro'])}</p>
<div class="box"><strong>Free check:</strong> send your business name or website link on WhatsApp to <a href="{WA}">{PHONE}</a>. We will tell you what to fix, free of charge.</div>
<h2>{esc(p['get_title'])}</h2>
<ul>
{get}
</ul>
<h2>{esc(p['who_title'])}</h2>
<p>{esc(p['who'])}</p>
<h2>How we work</h2>
<ol>
{steps}
</ol>
<h2>Frequently asked questions</h2>
<dl>
{faq}
</dl>
<div class="box"><strong>Talk to us:</strong> WhatsApp or call <a href="{WA}">{PHONE}</a> · Email <a href="mailto:utkarshsoftsolutions@gmail.com">utkarshsoftsolutions@gmail.com</a> · Based in Ludhiana, Punjab, working with businesses across India and abroad.</div>
<h2>Other services</h2>
<nav class="more">{more}</nav>
</main>
<footer>&copy; Utkarsh Soft Solutions, Ludhiana, Punjab, India · <a href="/">Home</a></footer>
</body>
</html>
"""


root = os.path.join(os.path.dirname(__file__), "..", "public")
for p in PAGES:
    d = os.path.join(root, p["slug"])
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
        f.write(page(p))
    print("wrote", p["slug"])

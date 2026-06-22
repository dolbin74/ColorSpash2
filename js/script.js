// ======================================================
// COLOR SPLASH – FULL SCRIPT
// ======================================================

// ARTIST DATA
const artists = [
    // Original core artists
    {
        name: "Lena Marquez",
        company: "Marquez Glass Studio",
        type: "Glass Blowing",
        state: "WA",
        lastPosted: 5,
        image: "https://images.unsplash.com/photo-1520975918318-3a6c8c9f1f5b?auto=format&fit=crop&w=800&q=60",
        bio: "Master glass blower creating vibrant, hand‑crafted sculptures.",
        comments: []
    },
    {
        name: "Devon Hart",
        company: "Hart Ink",
        type: "Illustration",
        state: "CA",
        lastPosted: 12,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
        bio: "Freelance illustrator specializing in fantasy and character art.",
        comments: []
    },
    {
        name: "Aiko Tanaka",
        company: "Tanaka Motion",
        type: "Animation",
        state: "NY",
        lastPosted: 40,
        image: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=800&q=60",
        bio: "2D/3D animator blending traditional and digital techniques.",
        comments: []
    },
    {
        name: "Marcus Vance",
        company: "Vance Metalworks",
        type: "Metal Sculpture",
        state: "TX",
        lastPosted: 2,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=60",
        bio: "Metal sculptor forging bold, industrial‑inspired pieces.",
        comments: []
    },

    // Expanded artists
    {
        name: "Sofia Delgado",
        company: "Delgado Lensworks",
        type: "Photography",
        state: "OR",
        lastPosted: 3,
        image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=800&q=60",
        bio: "Fine‑art photographer capturing surreal landscapes and emotional portraiture.",
        comments: []
    },
    {
        name: "Ravi Kapoor",
        company: "Kapoor Digital Studio",
        type: "Digital Painting",
        state: "CA",
        lastPosted: 14,
        image: "https://images.unsplash.com/photo-1526318472351-bc6c2f1b1c8d?auto=format&fit=crop&w=800&q=60",
        bio: "Digital painter blending traditional Indian motifs with futuristic cyber‑aesthetics.",
        comments: []
    },
    {
        name: "Maya Chen",
        company: "Chen Ceramics",
        type: "Ceramics",
        state: "WA",
        lastPosted: 1,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
        bio: "Ceramic artist crafting minimalist pottery inspired by Pacific Northwest nature.",
        comments: []
    },
    {
        name: "Jamal Rivers",
        company: "Rivers Street Collective",
        type: "Street Art",
        state: "NY",
        lastPosted: 9,
        image: "https://images.unsplash.com/photo-1508182311256-e3f7d57a5f4c?auto=format&fit=crop&w=800&q=60",
        bio: "Street artist known for bold murals exploring identity, culture, and movement.",
        comments: []
    },
    {
        name: "Elena Rossi",
        company: "Rossi Couture",
        type: "Fashion Design",
        state: "IL",
        lastPosted: 22,
        image: "https://images.unsplash.com/photo-1520975918318-3a6c8c9f1f5b?auto=format&fit=crop&w=800&q=60",
        bio: "Fashion designer blending Italian elegance with modern streetwear silhouettes.",
        comments: []
    },
    {
        name: "Kai Nakamura",
        company: "Nakamura VR Studio",
        type: "VR Art",
        state: "CA",
        lastPosted: 6,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60",
        bio: "VR artist creating immersive 3D worlds that merge architecture and fantasy.",
        comments: []
    },
    {
        name: "Harper Quinn",
        company: "Quinn Woodworks",
        type: "Woodworking",
        state: "CO",
        lastPosted: 18,
        image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=60",
        bio: "Woodworker crafting custom furniture with a focus on sustainability and form.",
        comments: []
    },
    {
        name: "Zara Malik",
        company: "Ink & Soul",
        type: "Calligraphy",
        state: "TX",
        lastPosted: 4,
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60",
        bio: "Calligrapher specializing in modern scripts and gold‑leaf lettering.",
        comments: []
    },
    {
        name: "Theo Martinez",
        company: "Martinez Mixed Media",
        type: "Mixed Media",
        state: "AZ",
        lastPosted: 11,
        image: "https://images.unsplash.com/photo-1500336624523-d727130c3328?auto=format&fit=crop&w=800&q=60",
        bio: "Mixed‑media artist blending acrylics, collage, and found objects.",
        comments: []
    },
    {
        name: "Nina Alvarez",
        company: "Alvarez Ink",
        type: "Tattoo Art",
        state: "FL",
        lastPosted: 2,
        image: "https://images.unsplash.com/photo-1520975918318-3a6c8c9f1f5b?auto=format&fit=crop&w=800&q=60",
        bio: "Tattoo artist known for bold linework and vibrant color realism.",
        comments: []
    },
    {
        name: "Darius Cole",
        company: "Cole Sound Lab",
        type: "Music Production",
        state: "GA",
        lastPosted: 7,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=60",
        bio: "Producer crafting atmospheric beats and cinematic soundscapes.",
        comments: []
    },
    {
        name: "Lila Bennett",
        company: "Bennett Films",
        type: "Film & Cinematography",
        state: "CA",
        lastPosted: 15,
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60",
        bio: "Cinematographer capturing human stories through rich visual storytelling.",
        comments: []
    },
    {
        name: "Omar Hassan",
        company: "Hassan Graphics",
        type: "Graphic Design",
        state: "NJ",
        lastPosted: 5,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
        bio: "Graphic designer specializing in bold branding and modern typography.",
        comments: []
    },
    {
        name: "Ruby Sterling",
        company: "Sterling Jewels",
        type: "Jewelry Making",
        state: "NM",
        lastPosted: 20,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
        bio: "Jewelry designer crafting handcrafted pieces with gemstones and silver.",
        comments: []
    },
    {
        name: "Elias Novak",
        company: "Novak Sculpture Studio",
        type: "Sculpture",
        state: "UT",
        lastPosted: 8,
        image: "https://images.unsplash.com/photo-1526318472351-bc6c2f1b1c8d?auto=format&fit=crop&w=800&q=60",
        bio: "Sculptor working with stone and metal to create abstract forms.",
        comments: []
    },
    {
        name: "Tara Bloom",
        company: "Bloom Prints",
        type: "Printmaking",
        state: "PA",
        lastPosted: 13,
        image: "https://images.unsplash.com/photo-1500336624523-d727130c3328?auto=format&fit=crop&w=800&q=60",
        bio: "Printmaker specializing in botanical linocuts and hand‑pressed prints.",
        comments: []
    },
    {
        name: "Jonah Reed",
        company: "Reed Textiles",
        type: "Textile Art",
        state: "VT",
        lastPosted: 16,
        image: "https://images.unsplash.com/photo-1520975918318-3a6c8c9f1f5b?auto=format&fit=crop&w=800&q=60",
        bio: "Textile artist weaving colorful tapestries inspired by nature.",
        comments: []
    },
    {
        name: "Mira Patel",
        company: "Patel Animation",
        type: "Animation",
        state: "WA",
        lastPosted: 3,
        image: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=800&q=60",
        bio: "Animator blending hand‑drawn techniques with digital motion.",
        comments: []
    },
    {
        name: "Leo Grant",
        company: "Grant Concepts",
        type: "Concept Art",
        state: "NV",
        lastPosted: 10,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
        bio: "Concept artist designing characters and worlds for games and film.",
        comments: []
    },
    {
        name: "Sienna Brooks",
        company: "Brooks Game Studio",
        type: "Game Design",
        state: "TX",
        lastPosted: 12,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60",
        bio: "Indie game designer creating narrative‑driven interactive experiences.",
        comments: []
    }
];

// DOM ELEMENTS
const artistGrid = document.getElementById("artistGrid");
const searchInput = document.getElementById("searchInput");
const artTypeList = document.getElementById("artTypeList");
const filterType = document.getElementById("filterType");
const filterState = document.getElementById("filterState");
const filterPosted = document.getElementById("filterPosted");

// RENDER ARTISTS + COMMENT SECTIONS
function renderArtists(list) {
    artistGrid.innerHTML = "";

    list.forEach(artist => {
        const card = document.createElement("div");
        card.className = "artist-card";

        const commentHTML = artist.comments
            .map(c => `<li>${c}</li>`)
            .join("");

        card.innerHTML = `
            <img src="${artist.image}" alt="${artist.name}">
            <div class="artist-info">
                <h3>${artist.name}</h3>
                <p><strong>Company:</strong> ${artist.company}</p>
                <p><strong>Art Type:</strong> ${artist.type}</p>
                <p><strong>State:</strong> ${artist.state}</p>
                <p>${artist.bio}</p>
            </div>

            <div class="comment-section">
                <h4>Comments</h4>
                <ul class="comment-list">${commentHTML}</ul>

                <textarea class="comment-box" placeholder="Write a comment..."></textarea>
                <button class="comment-btn">Post Comment</button>
            </div>
        `;

        const commentBtn = card.querySelector(".comment-btn");
        const commentBox = card.querySelector(".comment-box");
        const commentList = card.querySelector(".comment-list");

        commentBtn.addEventListener("click", () => {
            const text = commentBox.value.trim();
            if (text === "") return;

            artist.comments.push(text);

            const li = document.createElement("li");
            li.textContent = text;
            commentList.appendChild(li);

            commentBox.value = "";
        });

        artistGrid.appendChild(card);
    });
}

// BUILD SIDEBAR ART TYPE LIST + TYPE FILTER OPTIONS
function buildArtTypeList() {
    const types = [...new Set(artists.map(a => a.type))].sort();

    types.forEach(type => {
        const li = document.createElement("li");
        li.textContent = type;
        li.onclick = () => {
            filterType.value = type;
            applyFilters();
        };
        artTypeList.appendChild(li);

        const opt = document.createElement("option");
        opt.value = type;
        opt.textContent = type;
        filterType.appendChild(opt);
    });
}

// APPLY SEARCH + FILTERS
function applyFilters() {
    const query = searchInput.value.toLowerCase();
    const typeFilter = filterType.value;
    const stateFilter = filterState.value;
    const postedFilter = filterPosted.value;

    const filtered = artists.filter(a => {
        const matchesSearch =
            a.name.toLowerCase().includes(query) ||
            a.company.toLowerCase().includes(query) ||
            a.type.toLowerCase().includes(query);

        const matchesType = typeFilter === "" || a.type === typeFilter;
        const matchesState = stateFilter === "" || a.state === stateFilter;
        const matchesPosted =
            postedFilter === "" || a.lastPosted <= parseInt(postedFilter);

        return matchesSearch && matchesType && matchesState && matchesPosted;
    });

    renderArtists(filtered);
}

// EVENT LISTENERS
searchInput.addEventListener("input", applyFilters);
filterType.addEventListener("change", applyFilters);
filterState.addEventListener("change", applyFilters);
filterPosted.addEventListener("change", applyFilters);

// INIT
buildArtTypeList();
renderArtists(artists);

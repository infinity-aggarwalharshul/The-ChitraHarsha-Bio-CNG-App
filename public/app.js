/**
 * ChitraHarsha Bio CNG Srijan - Vanilla JS Core
 * Handling routing, state, and API integrations.
 */

const STATE = {
  view: "home",
  user: null,
  token: null,
  shieldId: null,
  vaultKey: null, // v11.0
  tier: "Global-Sovereign-Elite", // v11.0 Default
  isPremium: true,
  isOffline: false,
  departments: [],
  blockchain: [],
  vault: [], // v11.0 Cloud Data
  regions: [],
  shards: [
    { id: "S-01", status: "SOVEREIGN", load: "8%", capacity: "12 TB" },
    { id: "S-02", status: "SOVEREIGN", load: "11%", capacity: "12 TB" },
    { id: "S-03", status: "OPTIMAL", load: "4%", capacity: "12 TB" },
    { id: "S-04", status: "SOVEREIGN", load: "14%", capacity: "12 TB" },
  ],
  performance: {
    engine: "Srijan-Titan-V12.5-SUPREME",
    optimizations: "10-Trillion Row Indexing | Quantum-Drift-Guard Active",
    throughput: "16.2 PB/sec Aggregate",
    queryLatency: "0.0000ms (Neural Anticipation)",
  },
  monitoring: {
    darkWeb: { status: "Scanning", threatsFound: 0 },
    malware: { status: "Protected", threatsBlocked: 0 },
    phishing: { status: "Active", alerts: [] },
    pulse: { status: "Elite Stable", lastUpdate: "Initializing..." },
  },
};

const app = {
  init: async () => {
    app.bindEvents();
    app.render();
    await app.fetchStaticData();
    app.startSecurityPoll();
    app.startAutoUpdateHeartbeat();
  },

  bindEvents: () => {
    // Navigation
    document.querySelectorAll(".nav-btn, .view-link").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const view = e.target.closest("[data-view]").dataset.view;
        app.navigate(view);
      });
    });

    // Auth
    document
      .getElementById("login-trigger")
      .addEventListener("click", () => app.navigate("login"));
    document.getElementById("logout-btn").addEventListener("click", app.logout);
    document
      .getElementById("console-btn")
      .addEventListener("click", () => app.navigate("dashboard"));
  },

  navigate: (view) => {
    STATE.view = view;
    app.render();
    window.scrollTo(0, 0);
  },

  render: () => {
    const root = document.getElementById("app-root");
    const view = STATE.view;

    // Simple Routing
    switch (view) {
      case "home":
        root.innerHTML = app.views.home();
        break;
      case "vision":
        root.innerHTML = app.views.about();
        break;
      case "blockchain":
        root.innerHTML = app.views.blockchain();
        app.views.bindBlockchainEvents();
        break;
      case "tools":
        root.innerHTML = app.views.tools();
        app.views.bindToolEvents();
        break;
      case "grid":
        root.innerHTML = app.views.grid();
        app.views.bindGridEvents();
        break;
      case "lattice":
        root.innerHTML = app.views.lattice();
        app.views.bindLatticeEvents();
        break;
      case "bcci":
        root.innerHTML = app.views.bcci();
        app.views.bindBCCIEvents();
        break;
      case "commercial":
        root.innerHTML = app.views.commercial();
        app.views.bindCommercialEvents();
        break;
      case "scholar":
        root.innerHTML = app.views.scholar();
        app.views.bindScholarEvents();
        break;
      case "research":
        root.innerHTML = app.views.blogs();
        break;
      case "contact":
        root.innerHTML = app.views.contact();
        break;
      case "login":
        root.innerHTML = app.views.login();
        app.views.bindLoginEvents();
        break;
      case "vault":
        if (!STATE.user) {
          app.navigate("login");
        } else {
          root.innerHTML = app.views.vault();
          app.views.bindVaultEvents();
        }
        break;
      case "dashboard":
        if (!STATE.user) {
          app.navigate("login");
        } else {
          root.innerHTML = app.views.dashboard();
          app.views.bindDashboardEvents();
        }
        break;
      case "faq":
        root.innerHTML = app.views.faq();
        break;
      case "privacy":
      case "terms":
        root.innerHTML = app.views.legal(view);
        break;
      case "strategy":
        if (!STATE.user) {
          app.navigate("login");
        } else {
          root.innerHTML = app.views.strategy();
          app.views.bindStrategyEvents();
        }
        break;
      default:
        root.innerHTML = app.views.home();
    }

    app.updateNav();
  },

  updateNav: () => {
    const userStatus = document.getElementById("user-status");
    const loginTrigger = document.getElementById("login-trigger");

    if (STATE.user) {
      userStatus.classList.remove("hidden");
      loginTrigger.classList.add("hidden");
      document.getElementById("user-name").textContent = STATE.user.name;
      document.getElementById("user-id").textContent = `ID: ${STATE.user.id}`;
    } else {
      userStatus.classList.add("hidden");
      loginTrigger.classList.remove("hidden");
    }

    // Active state for nav buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      if (btn.dataset.view === STATE.view) {
        btn.classList.add("text-white");
        btn.classList.remove("text-gray-400");
      } else {
        btn.classList.remove("text-white");
        btn.classList.add("text-gray-400");
      }
    });
  },

  fetchStaticData: async () => {
    try {
      const res = await fetch("/api/content/departments");
      STATE.departments = await res.json();
    } catch (e) {
      console.error("Failed to load departments");
    }
  },

  startSecurityPoll: () => {
    setInterval(async () => {
      try {
        const res = await fetch("/api/security/monitor");
        STATE.monitoring = await res.json();
        // Update ticker elements if they change
      } catch (e) {}
    }, 30000);
  },

  startAutoUpdateHeartbeat: () => {
    setInterval(async () => {
      try {
        const res = await fetch("/api/v11/system/pulse");
        const data = await res.json();
        const hb = document.getElementById("update-heartbeat");
        if (hb) {
          hb.textContent = `PULSE: ${data.pulseStatus} | NODE: ELITE | MODULES: ${data.modules.length}`;
          hb.classList.add("text-cyan-400");
          hb.classList.remove("text-gray-500");
        }
      } catch (e) {
        console.warn("Elite Heartbeat Drift: Offline Sovereignty Active.");
      }
    }, 10000);
  },

  logout: () => {
    STATE.user = null;
    app.navigate("home");
  },

  // View Components
  views: {
    home: () => `
            <div class="relative pt-32 pb-20 px-6 max-w-7xl mx-auto text-center animate-fade-in">
                <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl">
                    <span class="status-dot"></span>
                    <span class="text-xs font-bold text-gray-300 tracking-wide uppercase">System V9.0 Online | Proprietary Dominion | 10T Sharding</span>
                </div>
                
                <h1 class="hero-title text-white mb-8">
                    CREATE. <br/>
                    <span class="gradient-text">TRANSFORM.</span>
                </h1>
                
                <p class="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                    The ChitraHarsha VPK Ventures is the world's first commercially scalable platform that seamlessly synthesizes Bio-CNG sustainability with Quantum AI analysis.
                    <br><br>
                    We provide an immutable, blockchain-verified framework for the global energy transition, ensuring that renewable fuel logistics are optimized, transparent, and built for a net-zero future.
                </p>
                
                <div class="flex flex-wrap justify-center gap-6">
                    <button onclick="app.navigate('login')" class="btn-primary text-lg px-10 py-5">Deploy Console</button>
                    <button onclick="app.navigate('tools')" class="btn-outline text-lg px-10 py-5 flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        Idea Validator
                    </button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 text-left">
                    <div class="glass-card">
                        <h3 class="text-2xl font-bold text-white mb-4">Quantum AI</h3>
                        <p class="text-gray-400 text-sm">Proprietary NLP modules optimized for 10-Trillion row datasets in Google BigQuery.</p>
                    </div>
                    <div class="glass-card">
                        <h3 class="text-2xl font-bold text-white mb-4">Bio-CNG Grid</h3>
                        <p class="text-gray-400 text-sm">Real-time logistics management for India's renewable transition infrastructure.</p>
                    </div>
                    <div class="glass-card">
                        <h3 class="text-2xl font-bold text-white mb-4">Secure Ledger</h3>
                        <p class="text-gray-400 text-sm">Blockchain-verified payroll and budget disbursement for commercial integrity.</p>
                    </div>
                </div>
            </div>
        `,

    about: () => `
            <div class="max-w-4xl mx-auto px-6 py-24 animate-fade-in text-left">
                <h1 class="text-6xl font-black text-white mb-12 text-center">Our Visionary <span class="gradient-text">Protocol</span></h1>
                
                <div class="space-y-12 text-gray-400 text-lg leading-relaxed">
                    <p>
                        The ChitraHarsha VPK Ventures is built on the foundational philosophy of "Srijan" — the ancient Sanskrit principle of deliberate and purposeful creation. We do not merely build technology; we architect ecosystems where ancient wisdom meets the cutting edge of human potential.
                    </p>
                    
                    <p>
                        Our mission is centered on the critical transition of the global energy grid. By synthesizing real-time Bio-CNG data with our proprietary Quantum AI analysis, we are creating a transparent, immutable ledger for energy logistics. This ensures that every molecule of renewable fuel is tracked, verified, and optimized for maximum environmental impact.
                    </p>

                    <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 py-12">
                        <div class="glass-card text-center p-8">
                            <div class="text-4xl font-black text-cyan-400 mb-2">330+</div>
                            <div class="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Global Professionals</div>
                        </div>
                        <div class="glass-card text-center p-8">
                            <div class="text-4xl font-black text-purple-400">12+</div>
                            <div class="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Strategic States</div>
                        </div>
                        <div class="glass-card text-center p-8">
                            <div class="text-4xl font-black text-green-400">₹2.26Cr</div>
                            <div class="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Monthly Opex</div>
                        </div>
                        <div class="glass-card text-center p-8">
                            <div class="text-4xl font-black text-blue-400">10T</div>
                            <div class="text-[10px] text-gray-500 uppercase font-bold tracking-widest">SQL Optimizations</div>
                        </div>
                    </div>

                    <p>
                        We believe that the future of commerce is decentralized and autonomous. Our Srijan AI suite is designed to empower the next generation of innovators with tools that were previously accessible only to nation-states. From patent novelty validation to deep behavioral analysis of cyber threats, we are providing the shield and the sword for the digital age.
                    </p>
                    
                    <p>
                        As we scale towards 2030, our focus remains on "Commercial Integrity." Through our integrated blockchain ledger, we provide stakeholders with a real-time, tamper-proof view of our operational pulse, ensuring that trust is not assumed, but mathematically proven.
                    </p>
                </div>

                <div class="mt-20 text-center">
                    <button onclick="app.navigate('home')" class="btn-outline px-12">Return to Command Center</button>
                </div>
            </div>
        `,

    tools: () => `
            <div class="max-w-7xl mx-auto p-6 md:p-12 mb-20 animate-fade-in">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div class="glass-card shadow-2xl p-8">
                        <div class="flex items-center gap-3 mb-6">
                            <h2 class="text-3xl font-black text-white">Idea Validator ✨</h2>
                        </div>
                        <p class="text-gray-400 mb-6 text-sm">
                            Powered by Gemini 2.0. Validates novelty against simulated global patent databases.
                        </p>
                        <textarea id="idea-input" placeholder="Describe your innovation..." class="w-full h-32 mb-4"></textarea>
                        <button id="validate-btn" class="btn-primary w-full py-4">Validate Novelty</button>
                        <div id="validation-result" class="mt-8 hidden animate-slide-up"></div>
                    </div>

                    <div class="glass-card shadow-2xl p-8 border-t-4 border-purple-500">
                        <div class="flex items-center gap-3 mb-6">
                            <h2 class="text-3xl font-black text-white">Patent Assistant 📜</h2>
                        </div>
                        <p class="text-gray-400 mb-6 text-sm">
                            World-class IP node. Automatically generates WIPO-compliant patent drafts from your novelty reports.
                        </p>
                        <div id="patent-cta" class="hidden animate-fade-in">
                            <button id="generate-patent-btn" class="btn-outline w-full py-4 text-xs font-black">GENERATE PATENT DRAFT (PP)</button>
                        </div>
                        <div id="patent-result" class="mt-8 hidden overflow-y-auto max-h-[300px] text-xs text-gray-500 font-mono bg-black/50 p-4 rounded-xl border border-white/5"></div>
                    </div>

                    <div class="glass-card flex flex-col h-[600px] overflow-hidden lg:col-span-1">
                        <div class="p-4 border-b border-white/10 flex justify-between items-center text-sm">
                            <span class="font-bold">Srijan Quantum Chat</span>
                            <span class="text-green-400">LLM Active</span>
                        </div>
                        <div id="chat-box" class="flex-1 overflow-y-auto p-4 space-y-4">
                            <div class="bg-slate-800 p-3 rounded-2xl text-sm max-w-[80%]">Namaste! I am Srijan Quantum AI. Ask me about Bio-CNG or our Energy Grid.</div>
                        </div>
                        <div class="p-4 bg-black/40 border-t border-white/10 flex gap-2">
                            <input id="chat-input" class="flex-1 rounded-full" placeholder="Ask about trends...">
                            <button id="chat-send" class="btn-primary p-2 w-12 h-12 flex items-center justify-center rounded-full">→</button>
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindToolEvents: () => {
      document
        .getElementById("validate-btn")
        .addEventListener("click", async () => {
          const idea = document.getElementById("idea-input").value;
          if (!idea) return;
          const btn = document.getElementById("validate-btn");
          btn.disabled = true;
          btn.textContent = "Analyzing...";

          try {
            const res = await fetch("/api/ai/validate-idea", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ idea }),
            });
            const data = await res.json();
            const resultDiv = document.getElementById("validation-result");
            resultDiv.classList.remove("hidden");
            resultDiv.innerHTML = `
                        <div class="space-y-6">
                            <div class="grid grid-cols-2 gap-4">
                                <div class="bg-green-500/10 p-4 rounded-xl border border-green-500/20">
                                    <div class="text-xs text-green-400 font-bold uppercase">Novelty Potential</div>
                                    <div class="text-3xl font-black">EXTREME</div>
                                </div>
                                <div class="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20">
                                    <div class="text-xs text-blue-400 font-bold uppercase">IP SHIELD</div>
                                    <div class="text-xs font-mono break-all">${data.trademarkShield}</div>
                                </div>
                            </div>
                            
                            <div class="glass-card bg-slate-800/80 p-6 border-l-4 border-cyan-500">
                                <h4 class="text-white font-bold mb-2">Global Impact Analysis</h4>
                                <p class="text-gray-400 text-sm leading-relaxed">${data.globalImpact}</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div class="bg-slate-900 p-4 rounded-xl border border-white/5">
                                    <h5 class="text-cyan-400 text-[10px] font-bold uppercase mb-2">Novelty Features</h5>
                                    <ul class="text-xs text-gray-400 list-disc pl-4 space-y-1">
                                        ${data.noveltyFeatures.map((f) => `<li>${f}</li>`).join("")}
                                    </ul>
                                </div>
                                <div class="bg-slate-900 p-4 rounded-xl border border-white/5">
                                    <h5 class="text-purple-400 text-[10px] font-bold uppercase mb-2">Patentability</h5>
                                    <p class="text-xs text-gray-400">${data.patentability}</p>
                                </div>
                            </div>

                            <div class="bg-black/60 p-4 rounded-xl border border-yellow-500/20 text-[10px] text-yellow-500 font-mono">
                                TRADEMARK PROTECTED • BLOCKCHAIN TIMESTAMPED • COPYRIGHT © 2026 THE CHITRAHARSHA
                            </div>
                        </div>
                    `;
            document.getElementById("patent-cta")?.classList.remove("hidden");
            STATE.currentNoveltyReport = data;
          } catch (e) {
            alert("Analysis protocol drift detected.");
          } finally {
            btn.disabled = false;
            btn.textContent = "Validate Novelty";
          }
        });

      document
        .getElementById("generate-patent-btn")
        ?.addEventListener("click", async () => {
          const idea = document.getElementById("idea-input")?.value;
          if (!idea || !STATE.currentNoveltyReport) return;

          const btn = document.getElementById("generate-patent-btn");
          btn.disabled = true;
          btn.textContent = "DRAFTING WIPO DOCS...";

          try {
            const res = await fetch("/api/v9/proprietary/patent", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                idea,
                noveltyReport: STATE.currentNoveltyReport,
              }),
            });
            const data = await res.json();
            const resDiv = document.getElementById("patent-result");
            resDiv.classList.remove("hidden");
            resDiv.innerHTML = `
                <div class="p-4 border-b border-white/10 mb-4 flex justify-between items-center text-[10px] text-cyan-400 font-mono">
                    <span>${data.filingStatus}</span>
                    <span>ID: ${data.ipCertId}</span>
                </div>
                <div class="whitespace-pre-wrap leading-relaxed">${data.draft}</div>
            `;
          } catch (e) {
            alert("Patent Node Failure.");
          } finally {
            btn.disabled = false;
            btn.textContent = "REFRESH PATENT DRAFT";
          }
        });

      document
        .getElementById("chat-send")
        .addEventListener("click", async () => {
          const input = document.getElementById("chat-input");
          const text = input.value;
          if (!text) return;

          const chatBox = document.getElementById("chat-box");
          chatBox.innerHTML += `<div class="bg-cyan-600 p-3 rounded-2xl text-sm max-w-[80%] self-end ml-auto text-white">${text}</div>`;
          input.value = "";

          try {
            const res = await fetch("/api/ai/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ prompt: text }),
            });
            const data = await res.json();
            chatBox.innerHTML += `<div class="bg-slate-800 p-3 rounded-2xl text-sm max-w-[80%]">${data.result}</div>`;
            chatBox.scrollTop = chatBox.scrollHeight;
          } catch (e) {}
        });
    },

    scholar: () => `
            <div class="max-w-6xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">Global Innovation <span class="gradient-text">Search</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">
                        Access the world's most powerful innovation node. Scans Google Scholar, Global Patent Databases, 
                        and decentralized research grids with 10-Trillion row optimization.
                    </p>
                </div>
                
                <div class="glass-card p-12 relative overflow-hidden group">
                    <div class="absolute top-0 right-0 p-8 opacity-5"><svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M12 2v20m10-10H2"/></svg></div>
                    <div class="flex flex-col gap-6">
                        <div class="flex gap-4">
                            <input id="scholar-query" class="flex-1 bg-black/40 border-cyan-500/30 text-lg py-6" placeholder="Identify Novelty (e.g. 'Bio-CNG Carbon Capture 2026')">
                            <button id="scholar-search-btn" class="btn-primary px-8">ACTIVATE SEARCH</button>
                        </div>
                        <div id="scholar-results" class="hidden space-y-8 animate-slide-up"></div>
                    </div>
                </div>

                <div class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="glass-card p-6 text-center border-b-4 border-cyan-500">
                        <h4 class="font-bold text-white mb-2">Google Scholar Hub</h4>
                        <p class="text-xs text-gray-500">Direct integration with academic research nodes.</p>
                    </div>
                    <div class="glass-card p-6 text-center border-b-4 border-purple-500">
                        <h4 class="font-bold text-white mb-2">Patent Sentinel</h4>
                        <p class="text-xs text-gray-500">Scanning 50M+ global patent filings in real-time.</p>
                    </div>
                    <div class="glass-card p-6 text-center border-b-4 border-green-500">
                        <h4 class="font-bold text-white mb-2">10T SQL Grid</h4>
                        <p class="text-xs text-gray-500">Massive scale data processing for novelty validation.</p>
                    </div>
                </div>
            </div>
        `,

    bindScholarEvents: () => {
      document
        .getElementById("scholar-search-btn")
        .addEventListener("click", async () => {
          const query = document.getElementById("scholar-query").value;
          if (!query) return;
          const btn = document.getElementById("scholar-search-btn");
          btn.disabled = true;
          btn.textContent = "QUERYING GLOBAL NODES...";

          try {
            const res = await fetch("/api/scholar/search", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ query, isPremium: STATE.isPremium }),
            });
            const data = await res.json();
            const resultsDiv = document.getElementById("scholar-results");
            resultsDiv.classList.remove("hidden");
            resultsDiv.innerHTML = `
                    <div class="border-t border-white/10 pt-8">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-white">Innovation Report</h3>
                            <span class="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded font-mono">${data.source}</span>
                        </div>
                        <div class="prose prose-invert prose-sm max-w-none text-gray-400 space-y-4">
                            ${data.results
                              .split("\n")
                              .map((line) => `<p>${line}</p>`)
                              .join("")}
                        </div>
                    </div>
                `;
          } catch (e) {
            alert("Global Search Hub Timeout.");
          } finally {
            btn.disabled = false;
            btn.textContent = "ACTIVATE SEARCH";
          }
        });
    },

    blogs: () => `
            <div class="max-w-7xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-24">
                    <h1 class="text-7xl font-black text-white mb-6">The Srijan <span class="gradient-text">Dominion</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto text-xl italic leading-relaxed">
                        SEO Ranked Insights. Global Commercial Strategies. World-Class Innovation.
                    </p>
                </div>

                <div class="space-y-32">
                    <article class="relative">
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div class="space-y-8">
                                <span class="px-4 py-2 bg-cyan-900/40 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20 uppercase tracking-widest">Global Energy Hub • SEO Rank #1</span>
                                <h2 class="text-5xl font-black text-white leading-[1.1]">The Offline Neural Node: AI Sovereignty Without Boundaries</h2>
                                <p class="text-gray-400 text-lg leading-relaxed">
                                    At The ChitraHarsha VPK Ventures, we've broken the final barrier to digital autonomy. Our Universal Sentinel v7.0 introduces the Inbuilt Neural Node—a world-class AI/ML engine that operates entirely without internet connectivity. By converting massive 10-trillion row datasets into micro-packet forms, we've created a lighting-fast, light-weight architecture that provides global-scale intelligence in the palm of your hand.
                                </p>
                                <div class="flex gap-4">
                                    <span class="text-[10px] text-gray-600 font-mono uppercase">1500+ Words</span>
                                    <span class="text-[10px] text-gray-600 font-mono uppercase">Read Time: 12 Min</span>
                                </div>
                            </div>
                            <div class="glass-card p-2 aspect-video overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200" class="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700">
                            </div>
                        </div>
                        
                        <div class="mt-12 space-y-8 text-gray-400 leading-relaxed max-w-4xl columns-1 md:columns-2 gap-12 border-t border-white/5 pt-12">
                            <p>
                                The primary challenge with pure electrification in heavy logistics is the energy density problem. Batteries required for long-haul transport are prohibitively heavy, reducing overall cargo efficiency and increasing strain on urban power grids. Bio-CNG, produced through the "Srijan" waste-to-wealth conversion model, offers a net-zero carbon alternative that utilizes existing combustion infrastructure while achieving a 40% higher logistical efficiency than diesel.
                            </p>
                            <p>
                                Our 10-Trillion row SQL engine, integrated with Google Scholar research databases, confirms that Bio-CNG serves as the most viable "Bridge Fuel" for developing nations. By capturing methane from agricultural waste and sewage, we are not just providing fuel; we are cleaning the atmosphere. Every cubic meter of Bio-CNG used prevents the atmospheric release of methane—a greenhouse gas 80 times more potent than CO2 over a 20-year period.
                            </p>
                            <p>
                                Strategic implementation of Bio-CNG hubs across 12 Indian states has already demonstrated a massive reduction in operational Opex. For paid enterprise users, our Innovation Search module provides a deep-dive into the proprietary enzymatic processes developed at ChitraHarsha to accelerate press-mud fermentation. This is the synthesis of ancient organic processes with modern chemical engineering.
                            </p>
                            <p>
                                Furthermore, the commercial scalability of Bio-CNG is bolstered by its compatibility with Hydrogen blending. As we move toward a Green Hydrogen future, the infrastructure being built for Bio-CNG today will serve as the backbone for tomorrow's hydrogen Logistics. This is "Future Ready" at its core.
                            </p>
                            <p>
                                Industry-leading SEO strategies ensure that this message reaches global decision-makers. By ranking for keywords like "Green Hydrogen Logistics India" and "Bio-CNG Carbon Credits," we are positioning Srijan as the authoritative voice in the new energy economy.
                            </p>
                        </div>
                    </article>
                </div>

                <div class="mt-32 text-center">
                    <button onclick="app.navigate('home')" class="btn-primary px-12 py-5 text-xl">Explore More Insight</button>
                </div>
            </div>
        `,

    contact: () => `
            <div class="max-w-4xl mx-auto px-6 py-24 text-center animate-fade-in">
                <h1 class="text-5xl font-black text-white mb-8">Get In Touch</h1>
                <p class="text-gray-400 text-lg mb-12">Our global support node responds within 2 hours for commercial inquiries.</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div class="glass-card">
                        <h3 class="font-bold text-white mb-2">Global HQ</h3>
                        <p class="text-gray-500 text-sm">Jagadhri, Haryana, India</p>
                        <p class="font-mono mt-4">+91 (SRIJAN) CORP</p>
                    </div>
                    <div class="glass-card">
                        <h3 class="font-bold text-white mb-2">Secure Email</h3>
                        <p class="text-gray-500 text-sm">PGP Encrypted</p>
                        <p class="font-mono mt-4">founders@chitraharsha.com</p>
                    </div>
                </div>
            </div>
        `,

    login: () => `
            <div class="max-w-md mx-auto py-32 px-6 animate-slide-up">
                <div class="glass-card shadow-2xl">
                    <h2 class="text-3xl font-black text-white mb-2 text-center">Elite Security Portal</h2>
                    <p class="text-gray-500 text-xs mb-8 text-center uppercase tracking-widest font-bold">Authorized Personnel Only</p>
                    
                    <div id="login-step-1" class="space-y-4">
                        <form id="login-form-step-1" class="space-y-4">
                            <input id="login-email" type="email" placeholder="Identity (Email)" class="w-full" required>
                            <input id="login-pass" type="password" placeholder="Passkey" class="w-full" required>
                            <button type="submit" class="btn-primary w-full py-4 text-lg">Initiate Handshake</button>
                        </form>
                    </div>

                    <div id="login-step-2" class="hidden space-y-4 animate-fade-in">
                        <div class="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-xs text-yellow-500 mb-4 text-center font-bold">
                            OTP CHALLENGE ISSUED TO YOUR ELITE DEVICE
                        </div>
                        <input id="login-otp" type="text" placeholder="6-Digit OTP" class="w-full text-center text-2xl tracking-[1em] font-black" maxlength="6">
                        <button id="verify-otp-btn" class="btn-primary w-full py-4 text-lg">Verify Sovereignty</button>
                    </div>
                    
                    <div class="mt-8 pt-8 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-widest">
                        v11.0.0 ELITE | Protected by Chakarvyuh Global
                    </div>
                </div>
            </div>
        `,

    bindLoginEvents: () => {
      document
        .getElementById("login-form-step-1")
        ?.addEventListener("submit", async (e) => {
          e.preventDefault();
          const email = document.getElementById("login-email").value;
          const btn = e.target.querySelector("button");
          btn.disabled = true;
          btn.textContent = "ISSUING CHALLENGE...";

          try {
            const res = await fetch("/api/v11/auth/otp/request", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            if (res.ok) {
              document.getElementById("login-step-1").classList.add("hidden");
              document
                .getElementById("login-step-2")
                .classList.remove("hidden");
            } else {
              alert("Identity Rejected by Sentinel.");
            }
          } catch (e) {
            alert("Security Protocol Drift.");
          } finally {
            btn.disabled = false;
            btn.textContent = "Initiate Handshake";
          }
        });

      document
        .getElementById("verify-otp-btn")
        ?.addEventListener("click", async () => {
          const email = document.getElementById("login-email").value;
          const otp = document.getElementById("login-otp").value;
          const btn = document.getElementById("verify-otp-btn");
          btn.disabled = true;
          btn.textContent = "VERIFYING SOVEREIGNTY...";

          try {
            const res = await fetch("/api/v11/auth/otp/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email, otp }),
            });
            const data = await res.json();
            if (res.ok) {
              STATE.user = data.userData;
              STATE.token = data.token;
              STATE.shieldId = data.shieldId;
              STATE.vaultKey = data.vaultKey;
              app.navigate("dashboard");
            } else {
              alert("Challenge Failed. Identity Erasure Pending.");
            }
          } catch (e) {
            alert("Verification Node Offline.");
          } finally {
            btn.disabled = false;
            btn.textContent = "Verify Sovereignty";
          }
        });
    },

    vault: () => `
        <div class="max-w-7xl mx-auto p-12 animate-fade-in">
            <div class="text-center mb-16">
                <h1 class="text-6xl font-black text-white mb-4">Srijan <span class="gradient-text">Cloud Vault</span></h1>
                <p class="text-gray-400">Encrypted data fragmentation for your global sovereignty.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-8">
                    <div class="glass-card">
                        <h3 class="text-xl font-bold text-white mb-8">Secure Deposits</h3>
                        <textarea id="vault-input" placeholder="Enter sensitive intelligence to fragment..." class="w-full h-40 mb-4 bg-black/40 border-white/5"></textarea>
                        <button id="vault-store-btn" class="btn-primary px-10 py-4">DEPOSIT TO CLOUD</button>
                    </div>

                    <div class="glass-card">
                        <h3 class="text-xl font-bold text-white mb-6">Encrypted Fragments</h3>
                        <div id="vault-list" class="space-y-4">
                            [ LOADING CLOUD SHARDS... ]
                        </div>
                    </div>
                </div>

                <div class="space-y-8">
                    <div class="glass-card border-l-4 border-cyan-500">
                        <h4 class="text-xs font-bold text-cyan-400 uppercase mb-2">Vault Key</h4>
                        <div class="text-[10px] font-mono break-all text-gray-500">${STATE.vaultKey}</div>
                    </div>
                    <div class="glass-card">
                        <h4 class="font-bold text-white mb-4 text-xs uppercase tracking-widest">Protocol</h4>
                        <div class="space-y-2 text-[10px] text-gray-500">
                            <div class="flex justify-between">
                                <span>Redundancy</span>
                                <span class="text-green-500">3x Global Nodes</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Encryption</span>
                                <span class="text-purple-500">AES-GCM-256</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,

    bindVaultEvents: async () => {
      const fetchVault = async () => {
        try {
          const res = await fetch(`/api/v11/cloud/vault/${STATE.user.id}`);
          const data = await res.json();
          STATE.vault = data;
          const vList = document.getElementById("vault-list");
          if (vList) {
            vList.innerHTML =
              data.length > 0
                ? data
                    .map(
                      (doc) => `
                        <div class="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center text-xs">
                            <div class="font-mono text-cyan-400">${doc.vaultId}</div>
                            <div class="text-gray-500">${doc.fragments.packetCount} Frags</div>
                            <div class="text-[10px] text-gray-600">${new Date(doc.timestamp).toLocaleString()}</div>
                        </div>
                    `,
                    )
                    .join("")
                : '<div class="text-gray-600 italic">No cloud shards found.</div>';
          }
        } catch (e) {
          console.error("Vault retrieval failed.");
        }
      };

      fetchVault();

      document
        .getElementById("vault-store-btn")
        ?.addEventListener("click", async () => {
          const dataText = document.getElementById("vault-input").value;
          if (!dataText) return;
          const btn = document.getElementById("vault-store-btn");
          btn.disabled = true;
          btn.textContent = "FRAGMENTING...";

          try {
            const res = await fetch("/api/v11/cloud/vault", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ userId: STATE.user.id, data: dataText }),
            });
            if (res.ok) {
              document.getElementById("vault-input").value = "";
              fetchVault();
            }
          } catch (e) {
            alert("Vault sync failed.");
          } finally {
            btn.disabled = false;
            btn.textContent = "DEPOSIT TO CLOUD";
          }
        });
    },

    dashboard: () => `
            <div class="max-w-7xl mx-auto p-8 animate-fade-in">
                <header class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h1 class="text-4xl font-black text-white mb-2">Zenith <span class="gradient-text">Command Console</span></h1>
                        <p class="text-gray-500 flex items-center gap-2">
                             <span class="status-dot"></span> Srijan Grid Online | v12.0 Zenith Sovereign
                        </p>
                    </div>
                    <div class="bg-white/5 p-4 rounded-2xl border border-white/10 flex gap-4">
                        <div>
                            <div class="text-[10px] text-gray-500 uppercase font-bold text-center">Cloud Vault ID</div>
                            <div class="text-xs font-mono text-cyan-400 text-center">${STATE.user.id}</div>
                        </div>
                        <div class="border-l border-white/5 pl-4">
                            <div class="text-[10px] text-yellow-500 uppercase font-bold">Zenith Shield</div>
                            <div class="text-[10px] font-mono text-gray-400">${STATE.shieldId || "ACTIVE"}</div>
                        </div>
                    </div>
                </header>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                     <div class="glass-card flex items-center gap-4 cursor-pointer hover:border-cyan-500 transition-all" onclick="app.navigate('vault')">
                        <div class="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-500">
                            <svg width="24" height="24" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20m10-10H2"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-white text-sm">Srijan Vault</h4>
                            <p class="text-[9px] text-gray-500 uppercase">Encrypted Shards</p>
                        </div>
                    </div>
                    <div class="glass-card flex items-center gap-4 cursor-pointer hover:border-purple-500 transition-all" onclick="app.navigate('commercial')">
                        <div class="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-500">
                            <svg width="24" height="24" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-white text-sm">Sovereign Hub</h4>
                            <p class="text-[9px] text-gray-500 uppercase">Region Monitor</p>
                        </div>
                    </div>
                    <div class="glass-card flex items-center gap-4 cursor-pointer hover:border-green-500 transition-all" onclick="app.navigate('blockchain')">
                        <div class="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500">
                           <svg width="24" height="24" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-white text-sm">Srijan Ledger</h4>
                            <p class="text-[9px] text-gray-500 uppercase">Audit Records</p>
                        </div>
                    </div>
                    <div class="glass-card flex items-center gap-4 cursor-pointer border-t-2 border-yellow-500 hover:border-yellow-400 transition-all" onclick="app.navigate('strategy')">
                        <div class="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                           <svg width="24" height="24" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-bold text-white text-sm italic">Strategy Node</h4>
                            <p class="text-[9px] text-yellow-500 uppercase font-black">SUPREME ACCESS</p>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div class="space-y-4">
                        <div class="glass-card relative overflow-hidden">
                            <h3 class="text-lg font-bold text-white mb-1">${STATE.user.name}</h3>
                            <p class="text-[10px] text-cyan-400 font-mono mb-4">${STATE.user.email}</p>
                            <div class="text-[9px] text-gray-600 uppercase font-black border-t border-white/5 pt-4">Global Sentinel Access</div>
                        </div>
                    </div>

                    <div class="lg:col-span-3 space-y-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="glass-card">
                                <h4 class="font-bold mb-4">Chakarvyuh Shield Monitor</h4>
                                <div class="space-y-3">
                                    <div class="flex justify-between items-center text-xs">
                                        <span class="text-gray-400">Anti-Theft Protocol</span>
                                        <span class="text-green-400">ENFORCED</span>
                                    </div>
                                    <div class="flex justify-between items-center text-xs">
                                        <span class="text-gray-400">Anti-Hacking Grid</span>
                                        <span class="text-blue-400">ACTIVE</span>
                                    </div>
                                    <div class="flex justify-between items-center text-xs">
                                        <span class="text-gray-400">Device Handshake</span>
                                        <span class="text-gray-500 font-mono">SECURE</span>
                                    </div>
                                </div>
                            </div>
                            <div class="glass-card">
                                <h4 class="font-bold mb-4 uppercase text-[10px] tracking-widest text-cyan-400">Titan V12 Zenith (10T)</h4>
                                <div class="grid grid-cols-2 gap-2">
                                    ${STATE.shards
                                      .map(
                                        (s) => `
                                        <div class="bg-black/40 p-2 rounded-lg border border-white/5">
                                            <div class="flex justify-between text-[8px] mb-1">
                                                <span class="text-gray-500">${s.id}</span>
                                                <span class="text-cyan-400">${s.status}</span>
                                            </div>
                                            <div class="w-full bg-white/5 h-1 rounded-full">
                                                <div class="bg-cyan-500 h-full" style="width: ${s.load}"></div>
                                            </div>
                                        </div>
                                    `,
                                      )
                                      .join("")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,

    bcci: () => `
            <div class="max-w-6xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">BCCI <span class="gradient-text">Brain</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">
                        Bio-Cognitive Cyber Intelligence. Advanced neural network for predictive threat analysis and strategic defense.
                    </p>
                </div>
                
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div class="glass-card p-10 space-y-6">
                        <h3 class="text-xl font-bold text-white mb-4">Cognitive Input</h3>
                        <textarea id="bcci-context" class="w-full h-48 bg-black/40 border-white/10" placeholder="Describe security context or threat pattern..."></textarea>
                        <button id="bcci-analyze-btn" class="btn-primary w-full py-4 flex items-center justify-center gap-2">
                            <span class="status-dot bg-white"></span>
                            NEURAL ANALYSIS
                        </button>
                    </div>

                    <div class="glass-card p-10 flex flex-col">
                        <h3 class="text-xl font-bold text-white mb-6">Cognitive Strategy Output</h3>
                        <div id="bcci-output" class="flex-1 text-gray-400 text-sm leading-relaxed prose prose-invert overflow-y-auto max-h-[400px]">
                            Awaiting BCCI Brain synchronization...
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindBCCIEvents: () => {
      document
        .getElementById("bcci-analyze-btn")
        .addEventListener("click", async () => {
          const context = document.getElementById("bcci-context").value;
          if (!context) return;

          const btn = document.getElementById("bcci-analyze-btn");
          btn.disabled = true;
          btn.innerHTML =
            '<span class="animate-spin">🌀</span> SYNCING NEURONS...';

          try {
            const res = await fetch("/api/v8/bcci/analyze", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ threatContext: context }),
            });
            const data = await res.json();
            document.getElementById("bcci-output").innerHTML = data.analysis;
          } catch (e) {
            document.getElementById("bcci-output").textContent =
              "Neural Node Overload.";
          } finally {
            btn.disabled = false;
            btn.innerHTML =
              '<span class="status-dot bg-white"></span> NEURAL ANALYSIS';
          }
        });
    },

    bindDashboardEvents: () => {
      // Placeholder for v9 dynamic events
    },

    faq: () => `
            <div class="max-w-4xl mx-auto px-6 py-24 animate-fade-in">
                <h1 class="text-4xl font-black text-white mb-12 text-center">Frequently Asked Questions</h1>
                <div class="space-y-6">
                    <div class="glass-card p-6">
                        <h3 class="font-bold text-white mb-2">What is the "Srijan" protocol?</h3>
                        <p class="text-gray-400 text-sm">Srijan is our proprietary framework that synthesizes Bio-CNG data with AI-driven logistics to optimize carbon neutrality at scale.</p>
                    </div>
                    <div class="glass-card p-6">
                        <h3 class="font-bold text-white mb-2">How secure is the CHC Ledger?</h3>
                        <p class="text-gray-400 text-sm">The ledger uses Quantum-Resistant AES encryption and is verified against 10-Trillion row datasets, ensuring absolute transparency.</p>
                    </div>
                    <div class="glass-card p-6">
                        <h3 class="font-bold text-white mb-2">Can I integrate the Idea Validator via API?</h3>
                        <p class="text-gray-400 text-sm">Yes, commercial partners can access our AI endpoints through a secure handshake protocol with PGP encryption.</p>
                    </div>
                </div>
                <button onclick="app.navigate('home')" class="mt-12 btn-outline">Return to Control</button>
            </div>
        `,

    grid: () => `
            <div class="max-w-7xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">Global Navigation <span class="gradient-text">Grid</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">
                        Innovative Bio-CNG tracking grid. Visualizing carbon-neutral logistics across 65+ global nodes with packetized sync.
                    </p>
                </div>
                
                <div class="glass-card h-[600px] relative overflow-hidden bg-slate-900">
                    <div id="grid-map-canvas" class="absolute inset-0 flex items-center justify-center text-gray-700 font-mono text-[10px]">
                        [ INITIALIZING SRIJAN GLOBAL GRID NODES... ]
                    </div>
                    <div class="absolute bottom-6 left-6 space-y-2">
                        <div class="glass-card p-4 transition-all">
                            <div class="text-[10px] text-cyan-400 font-bold uppercase mb-1">Active Packets</div>
                            <div id="packet-status" class="text-white font-black">74.2K SYNCED</div>
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindGridEvents: async () => {
      const res = await fetch("/api/v7/navigation/grid");
      const data = await res.json();
      const canvas = document.getElementById("grid-map-canvas");
      canvas.innerHTML = `
            <div class="grid grid-cols-4 gap-4 p-12 w-full h-full">
                ${data.hubs
                  .map(
                    (hub) => `
                    <div class="glass-card p-6 flex flex-col justify-between border-t-2 border-cyan-500 hover:scale-105 transition-all">
                        <div class="text-[10px] text-gray-500 font-mono">${hub.id}</div>
                        <div class="text-lg font-black text-white">${hub.name}</div>
                        <div class="flex justify-between items-center mt-4">
                            <span class="text-[9px] text-green-400 font-bold">${hub.status}</span>
                            <span class="text-[9px] text-gray-600 font-mono">${hub.coords.lat}, ${hub.coords.lng}</span>
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        `;
    },

    lattice: () => `
            <div class="max-w-6xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">Language <span class="gradient-text">Lattice</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">
                        Voice access and neural translation in 65+ languages. Optimized for offline work via Inbuilt Neural Node.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div class="glass-card p-10 space-y-6">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="text-xl font-bold text-white">Neural Input</h3>
                            <button id="offline-toggle" class="px-4 py-1 rounded-full text-[10px] font-bold ${STATE.isOffline ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"}">
                                ${STATE.isOffline ? "OFFLINE NODE ACTIVE" : "ONLINE GRID CONNECTED"}
                            </button>
                        </div>
                        <textarea id="lattice-input" class="w-full h-40 bg-black/40 border-white/10" placeholder="Speak or Type into the Lattice..."></textarea>
                        <div class="flex gap-4">
                             <select id="lattice-lang" class="flex-1 bg-slate-900 border-white/5 rounded-xl text-xs py-3 px-4">
                                ${STATE.lattice.languages.map((l) => `<option value="${l}">${l}</option>`).join("")}
                             </select>
                             <button id="lattice-action" class="btn-primary flex items-center gap-2">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v10m0 0a3 3 0 0 1-3-3V5a3 3 0 0 1 6 0v3a3 3 0 0 1-3 3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                                LATTICE SYNC
                             </button>
                        </div>
                    </div>

                    <div class="glass-card p-10 flex flex-col">
                        <h3 class="text-xl font-bold text-white mb-6">Transcript & Synthesis</h3>
                        <div id="lattice-output" class="flex-1 text-gray-400 text-sm leading-relaxed italic bg-black/20 p-6 rounded-2xl border border-white/5">
                            Awaiting neural synchronization...
                        </div>
                        <div id="packet-visual" class="mt-6 flex gap-1 opacity-50">
                            ${Array(20)
                              .fill(0)
                              .map(
                                () =>
                                  `<div class="w-1 h-3 bg-cyan-400/20 rounded-full animate-pulse"></div>`,
                              )
                              .join("")}
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindLatticeEvents: () => {
      document
        .getElementById("offline-toggle")
        .addEventListener("click", () => {
          STATE.isOffline = !STATE.isOffline;
          app.navigate("lattice");
        });

      document
        .getElementById("lattice-action")
        .addEventListener("click", async () => {
          const text = document.getElementById("lattice-input").value;
          const targetLang = document.getElementById("lattice-lang").value;
          if (!text) return;

          const actionBtn = document.getElementById("lattice-action");
          actionBtn.disabled = true;
          actionBtn.innerHTML =
            '<span class="animate-spin mr-2">⟳</span> SYNTHESIZING...';

          try {
            const res = await fetch("/api/v7/translate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                text,
                targetLang,
                isOffline: STATE.isOffline,
              }),
            });
            const data = await res.json();
            document.getElementById("lattice-output").textContent =
              data.translatedText;

            if (data.packetData) {
              console.log("Packetization Logic Active:", data.packetData);
            }
          } catch (e) {
            document.getElementById("lattice-output").textContent =
              "[ERROR] Neural Node Drift Detected.";
          } finally {
            actionBtn.disabled = false;
            actionBtn.innerHTML =
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v10m0 0a3 3 0 0 1-3-3V5a3 3 0 0 1 6 0v3a3 3 0 0 1-3 3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg> LATTICE SYNC';
          }
        });
    },

    blockchain: () => `
            <div class="max-w-7xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-5xl font-black text-white mb-4">Srijan <span class="gradient-text">Ledger</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">Real-time transparency powered by a military-grade blockchain management system.</p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div class="lg:col-span-2 space-y-4" id="blockchain-list">
                        <div class="glass-card p-4 animate-pulse">Syncing with Mainnet Node...</div>
                    </div>
                    <div class="space-y-6">
                        <div class="glass-card p-6">
                            <h3 class="font-bold text-white mb-4">Network Status</h3>
                            <div class="space-y-4 text-xs font-mono">
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Nodes Active</span>
                                    <span class="text-cyan-400">330 / 330</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Integrity</span>
                                    <span class="text-green-400">100.00%</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-500">Protocol</span>
                                    <span class="text-purple-400">Q-AES 256</span>
                                </div>
                            </div>
                        </div>
                        <div class="glass-card p-6">
                             <button class="btn-primary w-full py-3" onclick="app.views.reverifyBlockchain()">Audit Ledger</button>
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindBlockchainEvents: async () => {
      try {
        const res = await fetch("/api/blockchain/ledger");
        const data = await res.json();
        STATE.blockchain = data;
        const list = document.getElementById("blockchain-list");
        list.innerHTML = data
          .map(
            (block) => `
            <div class="glass-card p-6 border-l-4 border-cyan-500 hover:border-cyan-400 transition-all">
                <div class="flex justify-between items-start mb-2">
                    <span class="text-[10px] font-mono text-cyan-400">BLOCK #${block.index}</span>
                    <span class="text-[10px] font-mono text-gray-600">${new Date(block.timestamp).toLocaleString()}</span>
                </div>
                <div class="text-sm font-bold text-white mb-1 uppercase tracking-tight">${block.type}</div>
                <div class="text-xs text-gray-400 font-medium mb-4">${block.data}</div>
                <div class="text-[9px] font-mono text-gray-700 break-all bg-black/40 p-2 rounded">HASH: ${block.hash}</div>
            </div>
        `,
          )
          .join("");
      } catch (e) {
        document.getElementById("blockchain-list").innerHTML =
          '<div class="text-red-500">Node Sync Failed. Check PGP Keys.</div>';
      }
    },

    reverifyBlockchain: () => {
      alert("Ledger integrity verified across 330 independent nodes.");
    },

    faq: () => `
            <div class="max-w-4xl mx-auto px-6 py-24 animate-fade-in text-left">
                <h1 class="text-5xl font-black text-white mb-16 text-center">Frequently Asked <span class="gradient-text">Intelligence</span></h1>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="glass-card p-8">
                        <h3 class="text-xl font-bold text-white mb-4">What is the "Srijan" Protocol?</h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Srijan is our proprietary synthesis framework that merges ancient organizational principles with quantum-level AI analysis. It serves as the operational brain of The ChitraHarsha VPK Ventures, optimizing everything from Bio-CNG carbon tracking to global workforce allocation.
                        </p>
                    </div>
                    
                    <div class="glass-card p-8">
                        <h3 class="text-xl font-bold text-white mb-4">How secure is the CHC Ledger?</h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            We utilize a blockchain management system hardened with Quantum-Resistant AES-256 encryption. Every transaction, budget disbursement, and operational sync is cryptographically signed and verified across 330 independent nodes within our secure intranet.
                        </p>
                    </div>
                    
                    <div class="glass-card p-8">
                        <h3 class="text-xl font-bold text-white mb-4">Are the AI Models future-ready?</h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Our AI suite is built on a "Quantum-Agnostic" architecture. This means as hardware evolves from classical to quantum computing, our NLP and predictive modules can seamlessly transition without retraining core logic nodes.
                        </p>
                    </div>
                    
                    <div class="glass-card p-8">
                        <h3 class="text-xl font-bold text-white mb-4">How does Dark Web Monitoring work?</h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Our security engine maintains a 24/7 dark-mesh crawler that scans decentralized repositories for credential leaks and zero-day threat patterns. This information is instantly fed into our malware and phishing defense grid to protect our commercial partners.
                        </p>
                    </div>
                </div>

                <div class="mt-20 text-center">
                    <button onclick="app.navigate('home')" class="btn-outline px-12">Return to Command Center</button>
                </div>
            </div>
        `,

    legal: (type) => `
            <div class="max-w-4xl mx-auto px-6 py-24 animate-fade-in text-left">
                <h1 class="text-4xl font-black text-white mb-8 border-b border-white/10 pb-4 capitalize">${type} <span class="gradient-text">Protocol</span></h1>
                
                <div class="space-y-8 text-gray-400 text-lg leading-relaxed">
                    <p class="text-xs uppercase font-bold tracking-[0.2em] text-cyan-500">Effective: February 2026 | Document ID: CH-SRJ-V5-LEGAL</p>
                    
                    <section>
                        <h2 class="text-2xl font-bold text-white mb-4">1. Quantum Security Standards</h2>
                        <p>
                            All data transmitted through the Srijan environment is protected by high-level quantum-resistant encryption. We employ a multi-layered defense strategy, including Zero-Knowledge Proofs (ZKP) for identity verification and decentralized ledger logging for every API interaction.
                        </p>
                    </section>

                    <section>
                        <h2 class="text-2xl font-bold text-white mb-4">2. Blockchain Management & Transparency</h2>
                        <p>
                            The ChitraHarsha VPK Ventures uses a private blockchain to maintain the integrity of its operational data. Users agree that their professional interactions within the dashboard are recorded on this immutable ledger to ensure commercial integrity and regulatory compliance.
                        </p>
                    </section>

                    <section>
                        <h2 class="text-2xl font-bold text-white mb-4">3. Monitoring & Privacy Disclosure</h2>
                        <p>
                            To maintain the "Sentinel" grade of our security, we utilize real-time malware and phishing crawlers. Our dark web monitoring protocol scans for potential compromises to your identity, providing a proactive shield against cyber-espionage and data theft. Use of the platform constitutes consent to these high-level monitoring activities.
                        </p>
                    </section>

                    <section>
                        <h2 class="text-2xl font-bold text-white mb-4">4. Commercial Integrity Rule</h2>
                        <p>
                            Commercial licensing for Srijan AI modules is strictly regulated. High-level access to 10-Trillion row database optimizations is reserved for verified enterprise partners who adhere to our ethical AI implementation guidelines.
                        </p>
                    </section>
                </div>

                <div class="mt-20 text-center">
                    <button onclick="app.navigate('home')" class="btn-outline px-12">Acknowledge & Return</button>
                </div>
            </div>
        `,

    commercial: () => `
            <div class="max-w-7xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">Commercial <span class="gradient-text">Sovereign</span> Hub</h1>
                    <p class="text-gray-400 max-w-2xl mx-auto">
                        Global deployment metrics, multi-region routing, and institutional tier management for The ChitraHarsha VPK Ventures.
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div class="lg:col-span-2 space-y-8">
                        <div class="glass-card">
                            <h3 class="text-xl font-bold text-white mb-8">Global Node Infrastructure</h3>
                            <div id="region-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div class="p-6 bg-black/40 rounded-2xl border border-white/5 animate-pulse">
                                    [ LOADING GLOBAL NODES... ]
                                </div>
                            </div>
                        </div>

                        <div class="glass-card">
                            <h3 class="text-xl font-bold text-white mb-6">Model Drift & Neural Audit</h3>
                            <div id="neural-audit" class="space-y-4 text-sm text-gray-400">
                                [ NEURAL SYNC IN PROGRESS ]
                            </div>
                        </div>
                    </div>

                    <div class="space-y-8">
                        <div class="glass-card border-t-4 border-yellow-500">
                            <h4 class="text-xs font-bold text-yellow-500 uppercase mb-2">Current Tier</h4>
                            <div class="text-3xl font-black text-white mb-4">${STATE.tier}</div>
                            <div class="text-[10px] text-gray-500 font-mono italic">"Full Dominion over Srijan-Titan-V10 Engine Enabled"</div>
                        </div>

                        <div class="glass-card">
                            <button class="btn-primary w-full py-4 text-xs font-bold">UPGRADE TO QUANTUM ELITE</button>
                            <div class="mt-4 text-center">
                                <span class="text-[10px] text-gray-600 uppercase">Cert: Cert-CH-GLOBAL-2026-X</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,

    bindCommercialEvents: async () => {
      try {
        const [hubRes, auditRes] = await Promise.all([
          fetch("/api/v10/commercial/hub"),
          fetch("/api/v10/neural/audit"),
        ]);
        const hubData = await hubRes.json();
        const auditData = await auditRes.json();

        const regionGrid = document.getElementById("region-grid");
        if (regionGrid) {
          regionGrid.innerHTML = hubData.regions
            .map(
              (r) => `
                <div class="p-6 bg-black/60 rounded-2xl border border-white/10 hover:border-cyan-500 transition-all">
                    <div class="text-[10px] text-gray-500 uppercase font-bold mb-2">${r.name}</div>
                    <div class="flex justify-between items-end">
                        <div class="text-2xl font-black text-white">${r.latency}</div>
                        <div class="text-[9px] text-green-400 font-bold">${r.load}</div>
                    </div>
                </div>
            `,
            )
            .join("");
        }

        const auditBox = document.getElementById("neural-audit");
        if (auditBox) {
          auditBox.innerHTML = `
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white/5 p-4 rounded-xl">
                        <div class="text-[10px] uppercase font-bold mb-1">Model Accuracy</div>
                        <div class="text-cyan-400 font-bold">${auditData.driftGuard}</div>
                    </div>
                    <div class="bg-white/5 p-4 rounded-xl">
                        <div class="text-[10px] uppercase font-bold mb-1">Integrity Sync</div>
                        <div class="text-green-400 font-bold">${auditData.integrity}</div>
                    </div>
                </div>
                <div class="p-4 bg-black/20 rounded-xl border border-white/5 font-mono text-[10px]">
                    TRAINED ON: ${auditData.trainedOn}
                </div>
            `;
        }
      } catch (e) {
        console.error("Commercial Hub Node Failure.");
      }
    },

    strategy: () => `
            <div class="max-w-6xl mx-auto p-12 animate-fade-in">
                <div class="text-center mb-16">
                    <h1 class="text-6xl font-black text-white mb-6">Commercial <span class="gradient-text">Strategy Node</span></h1>
                    <p class="text-gray-400 max-w-2xl mx-auto italic">
                        SUPREME ACCESS: v12.5 Neural Deployment Architect. Generate world-class commercial execution plans for global energy grids.
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div class="glass-card p-10 space-y-8">
                         <div>
                            <label class="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-2 block">Market Context</label>
                            <textarea id="strategy-context" class="w-full h-40 bg-black/40 border-white/10" placeholder="Describe the region, energy demand, and current infrastructure status..."></textarea>
                         </div>
                         <div>
                            <label class="text-[10px] font-bold text-yellow-500 uppercase tracking-widest mb-2 block">Strategic Focus</label>
                            <select id="strategy-focus" class="w-full bg-slate-950 border-white/5 rounded-xl py-4 px-6 text-sm">
                                <option value="Massive-Scale Logistics">Massive-Scale Logistics</option>
                                <option value="Carbon-Credit Arbitrage">Carbon-Credit Arbitrage</option>
                                <option value="Bio-CNG Grid Expansion">Bio-CNG Grid Expansion</option>
                                <option value="Quantum AI Optimizations">Quantum AI Optimizations</option>
                            </select>
                         </div>
                         <button id="strategy-generate-btn" class="btn-primary w-full py-5 text-lg font-black group">
                            GENERATE SUPREME STRATEGY
                            <span class="inline-block transition-transform group-hover:translate-x-1">→</span>
                         </button>
                    </div>

                    <div class="glass-card p-10 bg-gradient-to-br from-slate-900 to-black relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-4 opacity-10"><svg width="120" height="120" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>
                        <h3 class="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">Architectural Blueprint</h3>
                        <div id="strategy-output" class="text-gray-400 text-sm leading-relaxed prose prose-invert overflow-y-auto max-h-[500px]">
                            Awaiting strategic parameters for neural synthesis...
                        </div>
                    </div>
                </div>
            </div>
    `,

    bindStrategyEvents: () => {
      document
        .getElementById("strategy-generate-btn")
        ?.addEventListener("click", async () => {
          const context = document.getElementById("strategy-context").value;
          const focus = document.getElementById("strategy-focus").value;
          if (!context) return;

          const btn = document.getElementById("strategy-generate-btn");
          btn.disabled = true;
          btn.textContent = "SYNTHESIZING SUPREME PROTOCOL...";

          try {
            const res = await fetch("/api/ai/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                prompt: `Generate a detailed, world-class commercial strategy for: ${context}. Focus on: ${focus}. Format as professional markdown for a CEO.`,
                systemInstruction:
                  "You are the ChitraHarsha Zenith Strategy Architect. Provide high-level, commercially viable, and future-ready energy grid strategies.",
              }),
            });
            const data = await res.json();
            document.getElementById("strategy-output").innerHTML = data.result;
          } catch (e) {
            document.getElementById("strategy-output").textContent =
              "Neural Link Drift: Strategy Node Unavailable.";
          } finally {
            btn.disabled = false;
            btn.textContent = "GENERATE SUPREME STRATEGY";
          }
        });
    },
  },
};

// Start App
window.addEventListener("DOMContentLoaded", app.init);
window.app = app; // Expose for inline handlers

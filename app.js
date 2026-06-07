
const competitiveData = {
    spotify: {
        appName: "Spotify",
        tagline: "Music Streaming Industry Leader",
        competitors: ["Apple Music", "YouTube Music"],
        marketCap: "$84.2 Billion",
        globalUsers: "615 Million",
        marketShare: "31.7%",
        desc: "Spotify remains the world's most popular audio streaming service. However, it faces intense pressure from deep-pocketed tech giants offering lossless audio tiers and integrated video-audio ecosystems.",
        swot: {
            strengths: {
                title: "Strengths",
                desc: "Why Spotify continues to dominate the audio landscape",
                preview: "Unrivaled recommendation algorithm & massive social integration.",
                items: [
                    { title: "Best-in-class Algorithms", desc: "Discover Weekly and Release Radar offer unmatched personalization powered by advanced collaborative filtering." },
                    { title: "Device Ecosystem (Spotify Connect)", desc: "Flawless hands-off audio handoffs between phones, laptops, smart TVs, speakers, and car dashboards." },
                    { title: "Brand Equity & Cultural Dominance", desc: "Spotify Wrapped has turned yearly listening data into a massive viral global marketing phenomenon." },
                    { title: "Podcast & Audiobook Integration", desc: "Successfully transitioned from a pure music app into a comprehensive, singular audio hub." }
                ]
            },
            weaknesses: {
                title: "Weaknesses",
                desc: "Inherent vulnerabilities holding back user experience",
                preview: "Loss of profit to royalty payouts & missing high-fidelity audio.",
                items: [
                    { title: "No Hi-Fi/Lossless Audio Tier", desc: "Despite promising 'Spotify HiFi' years ago, Spotify still streams in standard compressed Ogg Vorbis formats." },
                    { title: "Strained Artist Relations", desc: "Low per-stream pay rates ($0.003 - $0.005) lead to ongoing criticism and exclusive windowing by top artists." },
                    { title: "Heavy Reliance on Royalty Fees", desc: "Unlike Apple or Google, Spotify doesn't have hardware sales or cloud profits to subsidize audio licensing margins." }
                ]
            },
            opportunities: {
                title: "Opportunities",
                desc: "Where Spotify can capture future growth",
                preview: "Hi-Res lossy upgrade, generative AI DJ expansion, and live social integration.",
                items: [
                    { title: "Generative AI Contextual Playlists", desc: "Expanding AI DJ to curate complete real-time ambient soundtracks based on weather, heart rate, and schedule." },
                    { title: "Social Co-Listening Lounges", desc: "Creating native virtual venues for fans to experience real-time synchronous listening parties with voice/chat chatrooms." },
                    { title: "Supergrouper Fan Monetization", desc: "Allowing top artists to sell direct-to-fan merch, VIP tickets, and exclusive audio clips straight within Spotify." }
                ]
            },
            threats: {
                title: "Threats",
                desc: "External risks that could erode market share",
                preview: "Bundle strategies of giant tech ecosystems & rising content costs.",
                items: [
                    { title: "Apple One & Prime Bundling", desc: "Competitors offering music streaming for practically free as part of hardware or shipping subscription packages." },
                    { title: "TikTok Music & Social Monopolies", desc: "ByteDance leveraging massive social discovery video feeds to siphon younger listeners directly to proprietary platforms." },
                    { title: "Increasing Licensing & Regulatory Costs", desc: "Antitrust regulations and changing publisher demands squeezing already razor-thin operating margins." }
                ]
            }
        },
        matrix: [
            { attribute: "Personalization & Recommendation", spotify: { score: 95, text: "Excellent (Customized daily)" }, comp1: { score: 80, text: "Good (Standard playlists)" }, comp2: { score: 85, text: "Very Good (Google AI)" } },
            { attribute: "Audio Fidelity / Sound Quality", spotify: { score: 65, text: "Standard compressed (320kbps)" }, comp1: { score: 98, text: "Supreme Lossless (Up to 24-bit)" }, comp2: { score: 70, text: "Compressed (256kbps AAC)" } },
            { attribute: "Social Ecosystem & Sharing", spotify: { score: 92, text: "Superb (Wrapped, Blend)" }, comp1: { score: 68, text: "Basic social profiles" }, comp2: { score: 60, text: "Basic comment sections" } },
            { attribute: "Ecosystem Compatibility", spotify: { score: 95, text: "Universal (Almost any device)" }, comp1: { score: 75, text: "Best inside Apple Garden" }, comp2: { score: 80, text: "Requires Google ecosystem" } },
            { attribute: "Subscription Pricing & Value", spotify: { score: 78, text: "$11.99/mo (No bundle discount)" }, comp1: { score: 88, text: "$10.99/mo (Apple One option)" }, comp2: { score: 85, text: "Bundled free with YouTube Premium" } }
        ],
        featureGap: {
            title: "True Lossless Hi-Fi & Synchronized Group Jam Lounges",
            tag: "Audio Fidelity & Social Co-Listening",
            desc: "While Apple Music and Amazon Music offer spatial audio and high-resolution lossless audio (up to 24-bit/192kHz) at no extra cost to all standard subscribers, Spotify still relies on compressed 320kbps streams. Furthermore, Spotify's group sessions are limited to basic playlist queuing, missing out on rich synchronous social listening rooms where users can interact via voice, text, or reactive emojis in real-time.",
            points: [
                { title: "Lossless Audio Absence", desc: "Audiophiles and premium headphone owners increasingly migrate to Apple Music due to the distinct lack of high-fidelity masters on Spotify." },
                { title: "Missing Native Group Watch Parties", desc: "No native equivalent to Apple SharePlay or Discord co-listening servers that let remote friend groups enjoy synchrony with low latency." },
                { title: "Missed Monetization Opportunity", desc: "Failing to capture high-intent users willing to pay a premium for custom digital concert halls and premium audio formats." }
            ],
            metrics: {
                demand: 88,
                complexity: 65,
                impact: 92
            }
        },
        roadmap: [
            { feature: "Lossless Hi-Fi Streaming Audio Engine", priority: "must", startMonth: 1, endMonth: 2, desc: "Build backend decoding pipeline supporting 24-bit FLAC audio feeds without buffer lag." },
            { feature: "Synchronized Real-time Jam State Lobbies", priority: "must", startMonth: 2, endMonth: 3, desc: "Websocket-based listening state synchrony, maintaining exact sub-second play/pause alignment." },
            { feature: "Native Group Text & Reactive Emojis", priority: "should", startMonth: 2, endMonth: 3, desc: "Interactive feedback widgets allowing remote friends to chat and send animated sync reactions." },
            { feature: "Spatial Audio Atmos Integration", priority: "should", startMonth: 3, endMonth: 3, desc: "Immersive sound stage filters mapped dynamically across premium compatible output devices." },
            { feature: "Co-Listening Custom Karaoke Lobbies", priority: "could", startMonth: 3, endMonth: 3, desc: "Real-time lyrics sync combined with voluntary device microphone inputs." },
            { feature: "Physical Dedicated Hi-Fi Streamer Box", priority: "wont", startMonth: 3, endMonth: 3, desc: "Creating a proprietary physical amplifier to stream Spotify lossless directly." }
        ],
        milestones: {
            month1: [
                { task: "Complete UX designs & high-fidelity prototype flows", completed: true },
                { task: "Sign-off on FLAC licensing and codec pipelines", completed: true },
                { task: "Benchmark audio delivery buffers under load test", completed: false }
            ],
            month2: [
                { task: "Deploy Websocket Jam sync hubs on staging", completed: false },
                { task: "Integrate spatial sound stage filtering", completed: false },
                { task: "Kick off closed alpha employee testing", completed: false }
            ],
            month3: [
                { task: "Optimize app power & data usage for FLAC stream", completed: false },
                { task: "Run beta testing group with 10k audiophile users", completed: false },
                { task: "Deploy feature toggle and launch globally", completed: false }
            ]
        }
    },
    uber: {
        appName: "Uber",
        tagline: "Global Mobility & Delivery Pioneer",
        competitors: ["Lyft", "DiDi / Grab"],
        marketCap: "$138.4 Billion",
        globalUsers: "150 Million",
        marketShare: "71.0% (US)",
        desc: "Uber has successfully leveraged its massive logistics scale to expand from ride-hailing into food delivery and freight. However, localized competitors and shifting driver employment classifications present substantial hurdles.",
        swot: {
            strengths: {
                title: "Strengths",
                desc: "Uber's fundamental advantages at scale",
                preview: "Global ubiquity, high driver availability, and cross-platform synergy.",
                items: [
                    { title: "Cross-Platform Synergy (Uber/Eats)", desc: "Shared logistics driver networks keep dispatch times low and vehicle utilization high across food and passenger travel." },
                    { title: "Massive Global Presence", desc: "Operates in over 70 countries and 10,000 cities, establishing instant trust for international travelers." },
                    { title: "Uber One Loyalty Program", desc: "Successful subscription model driving high customer lock-in and increased frequency across rides and food delivery." }
                ]
            },
            weaknesses: {
                title: "Weaknesses",
                desc: "Inherent issues with Uber's operational model",
                preview: "Surge pricing frustration and constant driver friction.",
                items: [
                    { title: "Volatile Surge Pricing", desc: "Algorithmic pricing spikes during peak demand or rainstorms foster high customer dissatisfaction and brand resentment." },
                    { title: "Driver Retention & Satisfaction", desc: "Ongoing legal and social tension regarding independent contractor status leads to high driver churn and litigation expenses." },
                    { title: "Complex App Interface", desc: "Consolidating grocery, package transit, scooters, and premium rides makes the core UX feel cluttered compared to specialized apps." }
                ]
            },
            opportunities: {
                title: "Opportunities",
                desc: "Future expansion paths for mobility",
                preview: "Autonomous vehicle partnerships, cargo freight, and public transit bundling.",
                items: [
                    { title: "Autonomous Vehicle Integration", desc: "Partnering with Waymo and other AV providers to bypass driver wage costs and offer 24/7 robotic taxi fleets." },
                    { title: "B2B Freight & Corporate Travel", desc: "Capturing highly profitable business accounts and cargo shipping networks through specialized logistic suites." },
                    { title: "Urban Infrastructure Collaboration", desc: "Directly licensing Uber's dynamic routing algorithms to municipal public transit networks for micro-transit bus fleets." }
                ]
            },
            threats: {
                title: "Threats",
                desc: "External disruptions to ride-hailing",
                preview: "Draconian gig-worker regulations and highly localized discount taxi apps.",
                items: [
                    { title: "Reclassification Regulations", desc: "Governments forcing gig-workers to be classified as full employees, instantly raising operating costs by 20-30%." },
                    { title: "Hyper-Localized Competitors", desc: "Regional champions like Grab in Southeast Asia or Bolt in Europe matching Uber's features with better localized support and tax-subsidies." },
                    { title: "Rising Insurance & Fuel Overhead", desc: "Increasing automotive costs making driving less attractive for independent contractors." }
                ]
            }
        },
        matrix: [
            { attribute: "Vehicle Availability & Dispatch Time", spotify: { score: 96, text: "Excellent (Under 4 mins avg)" }, comp1: { score: 80, text: "Good (7-10 mins in suburbs)" }, comp2: { score: 92, text: "Superb (Dominates Asia/EU)" } },
            { attribute: "Ride Pricing & Consistency", spotify: { score: 70, text: "High surge swings" }, comp1: { score: 75, text: "Slightly cheaper, but volatile" }, comp2: { score: 85, text: "Highly competitive flat fees" } },
            { attribute: "Service Diversification", spotify: { score: 94, text: "High (Rides, Eats, Cargo)" }, comp1: { score: 62, text: "Low (Mainly passenger rides)" }, comp2: { score: 90, text: "High (Payments, Deliveries)" } },
            { attribute: "Driver Compensation & Relations", spotify: { score: 68, text: "Highly strained contractor relations" }, comp1: { score: 74, text: "Marginally better community focus" }, comp2: { score: 78, text: "Localized cooperative benefits" } },
            { attribute: "Global Compatibility", spotify: { score: 98, text: "Universal (Most countries)" }, comp1: { score: 40, text: "North America only" }, comp2: { score: 90, text: "Dominates international regions" } }
        ],
        featureGap: {
            title: "Unified Multimodal Commuter Smart Passes",
            tag: "Intermodal Transport Integration",
            desc: "While Uber displays local public transit schedules in select cities, it fails to offer integrated ticketing. In contrast, international rivals like DiDi or European competitors allow commuters to purchase a singular dynamic route that combines a ride-hailing vehicle to the train station, a pre-purchased high-speed rail ticket, and a micro-mobility e-bike for the final mile—all in one checkout. Uber remains highly car-centric.",
            points: [
                { title: "Disjointed Urban Planning", desc: "Users must jump out of Uber to use municipal apps to buy subway or bus passes, causing massive commuter friction." },
                { title: "First-Mile/Last-Mile Gap", desc: "Failing to optimize multi-leg trips means users either take expensive solo rides all the way or bypass Uber entirely for transit." },
                { title: "Green City Compliance", desc: "Missing true public transit bundling makes it harder for Uber to align with city decarbonization targets." }
            ],
            metrics: {
                demand: 82,
                complexity: 78,
                impact: 85
            }
        },
        roadmap: [
            { feature: "Unified API Intermodal Route Engine", priority: "must", startMonth: 1, endMonth: 2, desc: "Integrate city transit scheduling APIs alongside standard vehicle dispatch algorithms." },
            { feature: "City Transit Ticketing & Pass Checkout", priority: "must", startMonth: 2, endMonth: 3, desc: "Native token generation matching municipal RFID subway and bus ticket gates." },
            { feature: "Micro-mobility E-Bike Unlock System", priority: "should", startMonth: 2, endMonth: 2, desc: "Scan-and-unlock integration for municipal bike-sharing docks within Uber dashboard." },
            { feature: "Commuter Green Carbon Tracker Badge", priority: "should", startMonth: 3, endMonth: 3, desc: "Visual badges displaying carbon footprint savings for choosing transit combos." },
            { feature: "Shared Passenger Station Chatrooms", priority: "could", startMonth: 3, endMonth: 3, desc: "Live chat feeds for passengers waiting at specific transit platforms." },
            { feature: "Autonomous Multi-Seat Shuttle Fleets", priority: "wont", startMonth: 3, endMonth: 3, desc: "Building physical 20-seat driverless buses owned directly by Uber." }
        ],
        milestones: {
            month1: [
                { task: "Secure municipal transit database read permissions", completed: true },
                { task: "Prototype routing engine showing multi-leg combos", completed: true },
                { task: "Draft security keys for QR ticket creation", completed: false }
            ],
            month2: [
                { task: "Deploy multi-payment splitting for complex routes", completed: false },
                { task: "Verify micro-mobility unlock states in sandbox", completed: false },
                { task: "Launch staging trials in Denver & London", completed: false }
            ],
            month3: [
                { task: "Optimize app route loading speeds to under 500ms", completed: false },
                { task: "Establish 24/7 dedicated transit ticketing backup support", completed: false },
                { task: "General public release in 12 initial smart cities", completed: false }
            ]
        }
    },
    airbnb: {
        appName: "Airbnb",
        tagline: "Vacation Rental & Homestay Leader",
        competitors: ["Booking.com", "Vrbo"],
        marketCap: "$92.7 Billion",
        globalUsers: "150 Million Active",
        marketShare: "20.4% Global",
        desc: "Airbnb pioneered the home-sharing economy, building an incredibly strong brand. Today, it struggles with rising cleaning fees, municipal crackdowns, and professional property managers shifting towards standard hotels.",
        swot: {
            strengths: {
                title: "Strengths",
                desc: "Airbnb's distinctive design and branding advantages",
                preview: "Iconic organic branding, unique listings, and strong host network.",
                preview: "Iconic organic branding, unique listings, and host network.",
                items: [
                    { title: "Incredible Organic Brand Recognition", desc: "Airbnb has become a generic verb ('Let's book an Airbnb'), allowing it to spend far less on paid Google ads than Booking.com." },
                    { title: "Unique & Experiential Categories", desc: "Unmatched supply of cabins, treehouses, castles, and architectural icons designed around guest experience." },
                    { title: "AirCover Protection", desc: "Free comprehensive insurance built-in for both hosts and guests, establishing transactional trust." }
                ]
            },
            weaknesses: {
                title: "Weaknesses",
                desc: "Chronic friction points inside the platform",
                preview: "Unclear chore lists, hidden fees, and highly inconsistent listings.",
                items: [
                    { title: "Hidden Fees & chore Checkout Lists", desc: "High checkout chore requirements combined with late-disclosed cleaning fees harm price transparency." },
                    { title: "Quality & Review Inflation", desc: "Review systems encourage 5-star ratings for average stays, making it hard to identify genuinely subpar properties." },
                    { title: "Lack of Standardized Loyalty Program", desc: "No unified rewards points system to incentivize repeat bookings, unlike Marriott Bonvoy or Hotels.com." }
                ]
            },
            opportunities: {
                title: "Opportunities",
                desc: "Untapped spaces for lodging growth",
                preview: "B2B remote worker rentals, Airbnb Experiences expansion, and premium hotel rooms.",
                items: [
                    { title: "Long-Term Co-Living Packages", desc: "Targeting digital nomads with monthly bundled rentals that include verified high-speed Wi-Fi and ergonomic office desks." },
                    { title: "Integrated Travel Planning Services", desc: "Offering curated local restaurant bookings, rental cars, and tour guides dynamically during checkout." },
                    { title: "Niche Luxury (Airbnb Luxe)", desc: "Expanding high-end estate management with dedicated concierge services to challenge boutique five-star resorts." }
                ]
            },
            threats: {
                title: "Threats",
                desc: "Regulatory and competitive dangers",
                preview: "Draconian municipal bans on short-term rentals & rising hotel counter-attacks.",
                items: [
                    { title: "Severe Urban Rental Bans", desc: "Major tourist hubs (New York City, Barcelona, Florence) passing strict laws banning short-term listings to protect local housing supply." },
                    { title: "Booking.com's Hybrid Integration", desc: "Booking.com seamlessly lists standard hotels side-by-side with private apartments, letting users compare instantly." },
                    { title: "Host Flight to Direct Booking", desc: "Hosts increasingly bypassing Airbnb's 15% booking fees by creating direct websites to capture returning guests." }
                ]
            }
        },
        matrix: [
            { attribute: "Listing Uniqueness & Experience", spotify: { score: 98, text: "Supreme (Castles, treehouses)" }, comp1: { score: 65, text: "Standard hotels & rentals" }, comp2: { score: 85, text: "Good (Mainly large houses)" } },
            { attribute: "Price Transparency & Fees", spotify: { score: 64, text: "Unclear cleaning fee additions" }, comp1: { score: 90, text: "Excellent (All-inclusive option)" }, comp2: { score: 72, text: "Moderate fees disclosed later" } },
            { attribute: "Trust & Standardization", spotify: { score: 76, text: "Highly variable by host" }, comp1: { score: 95, text: "Very high (Standardized hotels)" }, comp2: { score: 82, text: "Moderate (Strict manager policies)" } },
            { attribute: "Customer Loyalty Rewards", spotify: { score: 30, text: "None (No platform loyalty points)" }, comp1: { score: 92, text: "Genius Loyalty Program (Free perks)" }, comp2: { score: 65, text: "Basic member discounts" } },
            { attribute: "User Experience (UX) & Design", spotify: { score: 96, text: "Masterful (Intuitive categories)" }, comp1: { score: 68, text: "Cluttered, text-heavy layout" }, comp2: { score: 78, text: "Clean, but highly traditional" } }
        ],
        featureGap: {
            title: "Split-Payment System & Dynamic Joint Group Trip Planner",
            tag: "Collaborative UX & Payments",
            desc: "Traveling on Airbnb is overwhelmingly a collaborative group activity, yet the checkout process is strictly individualistic. Booking.com and other platforms permit users to easily split payments at the time of reservation. Currently, one Airbnb guest must put the entire charge on their personal credit card, self-manage debts on Venmo, and manually share lists via link copy-pastes because Airbnb lacks dynamic joint voting lobbies and co-payment checkout splitters.",
            points: [
                { title: "Financial Strain on Organizers", desc: "Group trip planners bear massive upfront credit card debt and the subsequent headache of chasing friends for reimbursement." },
                { title: "Friction in Collaborative Selection", desc: "Remote family groups have no native voting dashboard, leading to endless external chat screenshots and chaotic group texts." },
                { title: "Elevated Cart Abandonment", desc: "Uncoordinated groups delay bookings, often letting desirable dates slip away and causing users to cancel trips out of frustration." }
            ],
            metrics: {
                demand: 94,
                complexity: 70,
                impact: 89
            }
        },
        roadmap: [
            { feature: "Shared Listing Interactive Voting Lobbies", priority: "must", startMonth: 1, endMonth: 2, desc: "Allow group members to swipe, rate, and collaboratively sort listing catalogs natively." },
            { feature: "Direct Split-Checkout Payment API", priority: "must", startMonth: 2, endMonth: 3, desc: "Split-charge billing authorization allowing guests to pay individual shares directly at reservation." },
            { feature: "Shared Live Itinerary & Schedule Planner", priority: "should", startMonth: 2, endMonth: 3, desc: "Joint calendar planner syncing check-in keys, flight schedules, and shared daily agendas." },
            { feature: "Group Direct Messaging Chat Bubbles", priority: "should", startMonth: 3, endMonth: 3, desc: "Instant group chat integrated next to chosen property listings for immediate discussion." },
            { feature: "Host Custom Pre-arrival Pantry Planner", priority: "could", startMonth: 3, endMonth: 3, desc: "Collaboratively stock groceries and custom requests before check-in." },
            { feature: "3D Drone High-Definition Property Video Scan", priority: "wont", startMonth: 3, endMonth: 3, desc: "Enforce automated drone scanning on all budget homestays." }
        ],
        milestones: {
            month1: [
                { task: "Design group voting UI and invite-link generation", completed: true },
                { task: "Benchmark payment processor multi-token hold mechanics", completed: true },
                { task: "Draft guest legal split agreement templates", completed: false }
            ],
            month2: [
                { task: "Integrate shared agenda scheduler with Apple Calendar", completed: false },
                { task: "Deploy direct split billing interface on staging sandbox", completed: false },
                { task: "Establish 24-hour payment collection window loops", completed: false }
            ],
            month3: [
                { task: "Audit payment pipeline for chargeback risks", completed: false },
                { task: "Launch employee test program with 500 remote bookings", completed: false },
                { task: "Deploy full global co-payment system release", completed: false }
            ]
        }
    }
};
// State
let activeAppKey = "spotify";
let activeQuadrantKey = "strengths";
let activeRoadmapPriority = "all";
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupListeners();
});
function initApp() {
    renderHero();
    renderSWOTGrid();
    renderSWOTDetails();
    renderMatrix();
    renderFeatureGap();
    renderRoadmap();
    renderMilestones();
    lucide.createIcons();
}
function setupListeners() {
    // App Switcher Buttons
    document.querySelectorAll(".selector-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const button = e.currentTarget;
            document.querySelectorAll(".selector-btn").forEach(b => b.classList.remove("active"));
            button.classList.add("active");
            
            activeAppKey = button.getAttribute("data-app");
            activeQuadrantKey = "strengths"; // Reset active quadrant on app change
            activeRoadmapPriority = "all"; // Reset roadmap filter
            
            // Sync filter buttons active class
            document.querySelectorAll(".moscow-btn").forEach(b => b.classList.remove("active"));
            const allBtn = document.querySelector('.moscow-btn[data-priority="all"]');
            if (allBtn) allBtn.classList.add("active");
            initApp();
            
            // Smooth reveal
            const heroEl = document.querySelector(".hero-card");
            heroEl.classList.add("fade-in");
            setTimeout(() => heroEl.classList.remove("fade-in"), 400);
        });
    });
    // Roadmap Priority Filter Buttons
    document.querySelectorAll(".moscow-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".moscow-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            activeRoadmapPriority = btn.getAttribute("data-priority");
            renderRoadmap();
            lucide.createIcons();
        });
    });
    // Custom SWOT Builder Form Handler
    const builderForm = document.getElementById("builder-form");
    builderForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Grab inputs
        const userAppName = document.getElementById("custom-app-name").value.trim();
        const comp1Name = document.getElementById("custom-comp1").value.trim() || "Competitor A";
        const comp2Name = document.getElementById("custom-comp2").value.trim() || "Competitor B";
        const marketCapVal = document.getElementById("custom-marketcap").value.trim() || "N/A";
        const shareVal = document.getElementById("custom-share").value.trim() || "N/A";
        const usersVal = document.getElementById("custom-users").value.trim() || "N/A";
        const customDesc = document.getElementById("custom-desc").value.trim() || "User generated competitive profile.";
        
        const strengthIn = document.getElementById("custom-strength-txt").value.trim();
        const weaknessIn = document.getElementById("custom-weakness-txt").value.trim();
        const oppIn = document.getElementById("custom-opp-txt").value.trim();
        const threatIn = document.getElementById("custom-threat-txt").value.trim();
        
        const gapTitle = document.getElementById("custom-gap-title").value.trim() || "Missing Integration / Feature";
        const gapDesc = document.getElementById("custom-gap-desc").value.trim() || "Detail of the custom identified product gap.";
        const key = "custom_" + Date.now();
        
        // Structure custom entry
        competitiveData[key] = {
            appName: userAppName,
            tagline: "Custom Competitive Analysis",
            competitors: [comp1Name, comp2Name],
            marketCap: marketCapVal,
            globalUsers: usersVal,
            marketShare: shareVal,
            desc: customDesc,
            swot: {
                strengths: {
                    title: "Strengths",
                    desc: `Strengths of ${userAppName}`,
                    preview: strengthIn.substring(0, 80) + "...",
                    items: [
                        { title: "Core Strength", desc: strengthIn },
                        { title: "Brand Advocacy", desc: `Positive brand perception compared to ${comp1Name} and ${comp2Name}.` }
                    ]
                },
                weaknesses: {
                    title: "Weaknesses",
                    desc: `Vulnerabilities of ${userAppName}`,
                    preview: weaknessIn.substring(0, 80) + "...",
                    items: [
                        { title: "Key Vulnerability", desc: weaknessIn },
                        { title: "Operational Drag", desc: "Potential structural limits preventing fast innovation pivots." }
                    ]
                },
                opportunities: {
                    title: "Opportunities",
                    desc: `Future growth spaces for ${userAppName}`,
                    preview: oppIn.substring(0, 80) + "...",
                    items: [
                        { title: "Growth Channel", desc: oppIn },
                        { title: "Technological Pivot", desc: "Expanding services to cover secondary customer cohorts." }
                    ]
                },
                threats: {
                    title: "Threats",
                    desc: `Threats facing ${userAppName}`,
                    preview: threatIn.substring(0, 80) + "...",
                    items: [
                        { title: "Primary Threat", desc: threatIn },
                        { title: "Ecosystem Competition", desc: `Intense product consolidation trends from ${comp1Name} or ${comp2Name}.` }
                    ]
                }
            },
            matrix: [
                { attribute: "Core Functionality", spotify: { score: 85, text: "High quality" }, comp1: { score: 75, text: "Moderate quality" }, comp2: { score: 80, text: "High standard" } },
                { attribute: "Price to Value Ratio", spotify: { score: 78, text: "Highly competitive" }, comp1: { score: 70, text: "Standard tier" }, comp2: { score: 82, text: "Great pricing" } },
                { attribute: "UI/UX Simplicity", spotify: { score: 80, text: "Modern" }, comp1: { score: 65, text: "Traditional" }, comp2: { score: 72, text: "Clean layout" } }
            ],
            featureGap: {
                title: gapTitle,
                tag: "Identified Product Gap",
                desc: gapDesc,
                points: [
                    { title: "Absence in Core Interface", desc: "Currently missing a dedicated workspace, tab, or toggle for this utility." },
                    { title: "Competitor Defensive Play", desc: `Enables ${comp1Name} and ${comp2Name} to siphon high-intent premium cohorts.` }
                ],
                metrics: {
                    demand: 80,
                    complexity: 60,
                    impact: 85
                }
            },
            roadmap: [
                { feature: `${gapTitle} - Alpha Phase`, priority: "must", startMonth: 1, endMonth: 2, desc: "Design draft flows and backend data pipelines." },
                { feature: `${gapTitle} - Core Engine Integration`, priority: "must", startMonth: 2, endMonth: 3, desc: "Direct database synchronization hooks." },
                { feature: `${gapTitle} - User Profile Linkage`, priority: "should", startMonth: 2, endMonth: 3, desc: "Connect dynamic customization values." },
                { feature: "Analytical Export & CSV Download", priority: "could", startMonth: 3, endMonth: 3, desc: "Exporting roadmap and details to spreadsheets." },
                { feature: "Physical Premium Gift card Box", priority: "wont", startMonth: 3, endMonth: 3, desc: "Creating a physical box product to ship." }
            ],
            milestones: {
                month1: [
                    { task: "Draft architectural specifications documentation", completed: true },
                    { task: "Benchmark core database response indexes", completed: false }
                ],
                month2: [
                    { task: "Deploy alpha sandbox environment", completed: false },
                    { task: "Verify multi-token parsing loops", completed: false }
                ],
                month3: [
                    { task: "Implement feature dashboard toggles", completed: false },
                    { task: "General public release & press distribution", completed: false }
                ]
            }
        };
        // Add brand new button to select options
        const btnContainer = document.querySelector(".selector-buttons");
        
        const newBtn = document.createElement("button");
        newBtn.className = "selector-btn active";
        newBtn.setAttribute("data-app", key);
        newBtn.innerHTML = `
            <span class="selector-btn-left">
                <i data-lucide="sparkles"></i>
                <span>${userAppName}</span>
            </span>
            <i data-lucide="chevron-right"></i>
        `;
        
        // Remove active class from existing buttons
        document.querySelectorAll(".selector-btn").forEach(b => b.classList.remove("active"));
        btnContainer.appendChild(newBtn);
        
        // Set new active app
        activeAppKey = key;
        activeQuadrantKey = "strengths";
        activeRoadmapPriority = "all";
        
        // Reinitialize select click listeners for all (including new one)
        setupDynamicBtnListeners();
        
        initApp();
        builderForm.reset();
        
        // Scroll smoothly to dashboard
        document.querySelector(".section-dashboard").scrollIntoView({ behavior: 'smooth' });
    });
}
function setupDynamicBtnListeners() {
    document.querySelectorAll(".selector-btn").forEach(btn => {
        // Clear old ones first to prevent stacking
        btn.replaceWith(btn.cloneNode(true));
    });
    
    document.querySelectorAll(".selector-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const button = e.currentTarget;
            document.querySelectorAll(".selector-btn").forEach(b => b.classList.remove("active"));
            button.classList.add("active");
            
            activeAppKey = button.getAttribute("data-app");
            activeQuadrantKey = "strengths";
            activeRoadmapPriority = "all";
            
            document.querySelectorAll(".moscow-btn").forEach(b => b.classList.remove("active"));
            const allBtn = document.querySelector('.moscow-btn[data-priority="all"]');
            if (allBtn) allBtn.classList.add("active");
            
            initApp();
        });
    });
}
function renderHero() {
    const app = competitiveData[activeAppKey];
    
    // Update Hero elements
    document.getElementById("hero-app-title").textContent = `SWOT & Competitive Analysis: ${app.appName}`;
    document.getElementById("hero-app-desc").textContent = app.desc;
    document.getElementById("hero-app-tagline").textContent = app.tagline;
    
    // Competitors
    document.getElementById("comp-pill-1").textContent = app.competitors[0];
    document.getElementById("comp-pill-2").textContent = app.competitors[1];
    
    // Stats
    document.getElementById("stat-marketcap").textContent = app.marketCap;
    document.getElementById("stat-users").textContent = app.globalUsers;
    document.getElementById("stat-share").textContent = app.marketShare;
}
function renderSWOTGrid() {
    const app = competitiveData[activeAppKey];
    const gridContainer = document.getElementById("swot-grid-container");
    gridContainer.innerHTML = "";
    
    const quadrants = [
        { key: "strengths", class: "strength-card", icon: "check-circle", color: "var(--color-strength)" },
        { key: "weaknesses", class: "weakness-card", icon: "alert-triangle", color: "var(--color-weakness)" },
        { key: "opportunities", class: "opportunity-card", icon: "trending-up", color: "var(--color-opportunity)" },
        { key: "threats", class: "threat-card", icon: "shield-alert", color: "var(--color-threat)" }
    ];
    
    quadrants.forEach(q => {
        const swotPart = app.swot[q.key];
        const card = document.createElement("div");
        card.className = `swot-card ${q.class} ${activeQuadrantKey === q.key ? 'glass-panel' : ''}`;
        card.style.boxShadow = activeQuadrantKey === q.key ? `0 0 20px ${q.color}25` : '';
        
        card.innerHTML = `
            <div class="swot-card-header">
                <span class="swot-card-title">
                    <i data-lucide="${q.icon}"></i>
                    <span>${swotPart.title}</span>
                </span>
                <i data-lucide="arrow-up-right" style="opacity: 0.5;"></i>
            </div>
            <p class="swot-card-desc">${swotPart.desc}</p>
            <p class="swot-card-preview">"${swotPart.preview}"</p>
            <div class="swot-card-tap" style="color: ${q.color};">
                <span>View Full Matrix</span>
                <i data-lucide="arrow-right"></i>
            </div>
        `;
        
        card.addEventListener("click", () => {
            activeQuadrantKey = q.key;
            renderSWOTGrid(); // Rerender to toggle highlights
            renderSWOTDetails();
        });
        
        gridContainer.appendChild(card);
    });
    
    lucide.createIcons();
}
function renderSWOTDetails() {
    const app = competitiveData[activeAppKey];
    const quadrant = app.swot[activeQuadrantKey];
    
    const panel = document.getElementById("swot-detail-panel");
    panel.className = "swot-detail-panel glass-panel fade-in";
    
    // Title & Badge class selection
    let badgeClass = "swot-badge-strength";
    let listIcon = "check";
    let iconColor = "var(--color-strength)";
    
    if (activeQuadrantKey === "weaknesses") {
        badgeClass = "swot-badge-weakness";
        listIcon = "alert-circle";
        iconColor = "var(--color-weakness)";
    } else if (activeQuadrantKey === "opportunities") {
        badgeClass = "swot-badge-opportunity";
        listIcon = "arrow-up-right";
        iconColor = "var(--color-opportunity)";
    } else if (activeQuadrantKey === "threats") {
        badgeClass = "swot-badge-threat";
        listIcon = "shield-alert";
        iconColor = "var(--color-threat)";
    }
    
    let itemsHtml = "";
    quadrant.items.forEach(item => {
        itemsHtml += `
            <li class="detail-item">
                <i data-lucide="${listIcon}" class="detail-item-icon" style="color: ${iconColor};"></i>
                <div class="detail-item-content">
                    <span class="detail-item-title">${item.title}</span>
                    <span class="detail-item-desc">${item.desc}</span>
                </div>
            </li>
        `;
    });
    
    panel.innerHTML = `
        <div class="swot-detail-header">
            <span class="swot-badge ${badgeClass}">${quadrant.title}</span>
            <span style="font-size: 0.85rem; color: var(--text-muted);">${quadrant.items.length} key points identified</span>
        </div>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.5;">
            Deep-dive strategic breakdown of current variables affecting market position:
        </p>
        <ul class="detail-list">
            ${itemsHtml}
        </ul>
    `;
    
    lucide.createIcons();
}
function renderMatrix() {
    const app = competitiveData[activeAppKey];
    const comp1 = app.competitors[0];
    const comp2 = app.competitors[1];
    
    // Headers
    document.getElementById("matrix-th-app").textContent = app.appName;
    document.getElementById("matrix-th-comp1").textContent = comp1;
    document.getElementById("matrix-th-comp2").textContent = comp2;
    
    const tbody = document.getElementById("matrix-tbody");
    tbody.innerHTML = "";
    
    app.matrix.forEach(row => {
        const tr = document.createElement("tr");
        
        // Helper to determine score classes
        const getScoreClass = (score) => {
            if (score >= 85) return 'score-badge-high';
            if (score >= 70) return 'score-badge-med';
            return 'score-badge-low';
        };
        
        const getBarColor = (score) => {
            if (score >= 85) return 'var(--color-strength)';
            if (score >= 70) return 'var(--color-weakness)';
            return 'var(--color-threat)';
        };
        tr.innerHTML = `
            <td class="feature-cell">${row.attribute}</td>
            <td>
                <div class="score-bar-bg">
                    <div class="score-bar-fill" style="width: ${row.spotify.score}%; background: ${getBarColor(row.spotify.score)};"></div>
                </div>
                <span class="score-badge ${getScoreClass(row.spotify.score)}">${row.spotify.score}/100</span>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">${row.spotify.text}</div>
            </td>
            <td>
                <div class="score-bar-bg">
                    <div class="score-bar-fill" style="width: ${row.comp1.score}%; background: ${getBarColor(row.comp1.score)};"></div>
                </div>
                <span class="score-badge ${getScoreClass(row.comp1.score)}">${row.comp1.score}/100</span>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">${row.comp1.text}</div>
            </td>
            <td>
                <div class="score-bar-bg">
                    <div class="score-bar-fill" style="width: ${row.comp2.score}%; background: ${getBarColor(row.comp2.score)};"></div>
                </div>
                <span class="score-badge ${getScoreClass(row.comp2.score)}">${row.comp2.score}/100</span>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">${row.comp2.text}</div>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
}
function renderFeatureGap() {
    const app = competitiveData[activeAppKey];
    const gap = app.featureGap;
    
    document.getElementById("gap-app-name").textContent = app.appName.toUpperCase();
    document.getElementById("gap-title").textContent = gap.title;
    document.getElementById("gap-tag").textContent = gap.tag;
    document.getElementById("gap-desc").textContent = gap.desc;
    
    const pointsContainer = document.getElementById("gap-points-container");
    pointsContainer.innerHTML = "";
    
    gap.points.forEach(pt => {
        const div = document.createElement("div");
        div.className = "gap-point";
        div.innerHTML = `
            <i data-lucide="help-circle" style="color: var(--color-opportunity); margin-top: 0.15rem; flex-shrink:0;"></i>
            <div>
                <span class="gap-point-title">${pt.title}</span>
                <p class="gap-point-desc">${pt.desc}</p>
            </div>
        `;
        pointsContainer.appendChild(div);
    });
    
    // Render Bars
    renderGapBar("fill-demand", gap.metrics.demand);
    renderGapBar("fill-complexity", gap.metrics.complexity);
    renderGapBar("fill-impact", gap.metrics.impact);
    
    document.getElementById("val-demand").textContent = `${gap.metrics.demand}%`;
    document.getElementById("val-complexity").textContent = `${gap.metrics.complexity}%`;
    document.getElementById("val-impact").textContent = `${gap.metrics.impact}%`;
    
    lucide.createIcons();
}
function renderGapBar(elementId, value) {
    const el = document.getElementById(elementId);
    el.style.width = `${value}%`;
}
// ==========================================================================
// Roadmap & MoSCoW Timeline Controller
// ==========================================================================
function renderRoadmap() {
    const app = competitiveData[activeAppKey];
    const container = document.getElementById("gantt-rows-container");
    container.innerHTML = "";
    
    // Filter rows based on priority
    const filteredRoadmap = app.roadmap.filter(item => {
        if (activeRoadmapPriority === "all") return true;
        return item.priority === activeRoadmapPriority;
    });
    
    if (filteredRoadmap.length === 0) {
        container.innerHTML = `
            <div style="padding: 2.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">
                <i data-lucide="alert-circle" style="margin: 0 auto 0.5rem auto; display: block; opacity: 0.5;"></i>
                No roadmap items found for this priority.
            </div>
        `;
        return;
    }
    
    filteredRoadmap.forEach(item => {
        const row = document.createElement("div");
        row.className = "gantt-row fade-in";
        
        // Calculate Grid Position Styles
        // Month cells are 1fr each.
        // If startMonth = 1 and endMonth = 2, it spans column 1 to column 2.
        const spanCols = (item.endMonth - item.startMonth) + 1;
        const startPercent = ((item.startMonth - 1) / 3) * 100;
        const widthPercent = (spanCols / 3) * 100;
        
        row.innerHTML = `
            <div class="gantt-feature-info">
                <span class="gantt-feature-title">${item.feature}</span>
                <span class="gantt-feature-moscow moscow-${item.priority}">
                    ${item.priority === 'must' ? 'Must Have' : item.priority === 'should' ? 'Should Have' : item.priority === 'could' ? 'Could Have' : 'Won\'t Have'}
                </span>
            </div>
            <div class="gantt-timeline-cells">
                <div class="gantt-grid-line"></div>
                <div class="gantt-grid-line"></div>
                <div class="gantt-grid-line"></div>
                
                <div class="gantt-bar-wrapper gantt-bar-${item.priority}" style="left: calc(${startPercent}% + 6px); width: calc(${widthPercent}% - 12px);" title="${item.desc}">
                    <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.desc}</span>
                </div>
            </div>
        `;
        
        container.appendChild(row);
    });
}
function renderMilestones() {
    const app = competitiveData[activeAppKey];
    const container = document.getElementById("milestones-board-container");
    container.innerHTML = "";
    
    const months = [
        { key: "month1", title: "Month 1 Milestones", icon: "activity", color: "var(--color-must)" },
        { key: "month2", title: "Month 2 Milestones", icon: "cpu", color: "var(--color-opportunity)" },
        { key: "month3", title: "Month 3 Milestones", icon: "rocket", color: "var(--color-should)" }
    ];
    
    months.forEach(month => {
        const listItems = app.milestones[month.key];
        let itemsHtml = "";
        
        listItems.forEach(item => {
            const icon = item.completed ? "check-circle-2" : "circle";
            const completedClass = item.completed ? "completed" : "";
            
            itemsHtml += `
                <li class="milestone-item ${completedClass}">
                    <i data-lucide="${icon}"></i>
                    <span>${item.task}</span>
                </li>
            `;
        });
        
        const col = document.createElement("div");
        col.className = "milestone-col fade-in";
        col.innerHTML = `
            <h4>
                <i data-lucide="${month.icon}" style="color: ${month.color};"></i>
                <span>${month.title}</span>
            </h4>
            <ul class="milestone-list">
                ${itemsHtml}
            </ul>
        `;
        
        container.appendChild(col);
    });
}
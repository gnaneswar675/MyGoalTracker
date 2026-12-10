import type { SyllabusSprint } from "@/types/syllabus";

export const SYSTEM_DESIGN_SPRINTS_5_TO_8: SyllabusSprint[] = [
  {
    number: 5,
    title: "Sprint 5 — Messaging and Reliability",
    dayStart: 21,
    dayEnd: 25,
    focusSummary:
      "Build resilient, asynchronous systems using Message Queues, Event-Driven Architecture, Rate Limiting, Fault Tolerance, Retries, and Circuit Breakers.",
    days: [
      {
        dayNumber: 21,
        sprintNumber: 5,
        title: "Message Queues",
        focusAreas: ["Messaging & Reliability"],
        topics: [
          {
            id: "sd-d21-message-queues",
            goalId: "system-design",
            dayNumber: 21,
            subject: "Messaging & Reliability",
            title: "Message Queues",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Message Queues (RabbitMQ, SQS, Kafka) decouple producers from consumers, absorb traffic spikes, and process slow tasks asynchronously.",
            subtopics: [
              "Producer, Queue, Consumer & Dead-Letter Queue (DLQ)",
              "At-Most-Once, At-Least-Once, Exactly-Once",
              "Idempotent Consumers",
            ],
            formulasOrRules: [
              "Because queues deliver 'At-Least-Once', always make consumers idempotent.",
            ],
            examples: [
              {
                title: "Order Confirmation",
                problem: "Sending PDF invoice + email slows down checkout API.",
                solution: "Push `OrderCreated` job to queue -> return 200 OK immediately -> worker sends email.",
              },
            ],
            mcqs: [
              {
                id: "sd-d21-q1",
                question: "Where do messages go after failing processing N retry attempts?",
                options: ["Deleted silently", "Dead-Letter Queue (DLQ)", "DNS cache", "CDN"],
                correctIndex: 1,
                explanation: "DLQs isolate poison-pill messages for inspection.",
              },
              {
                id: "sd-d21-q2",
                question: "Why must queue consumers be idempotent under At-Least-Once delivery?",
                options: [
                  "Duplicate messages may arrive and must not double-charge or corrupt state",
                  "Queues encrypt messages",
                  "To slow down workers",
                  "To bypass databases",
                ],
                correctIndex: 0,
                explanation: "Retries on network timeouts can deliver the same message twice.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Prevents slow background jobs (emails, video encoding) from blocking user requests and protects DBs from traffic spikes.",
              realWorldExamples: [
                "Amazon SQS for order fulfillment pipelines",
                "RabbitMQ for background job workers",
              ],
              architectureDiagram:
                "[API Server (Producer)] --> [Message Queue] --> [Worker 1]\n                                            --> [Worker 2]\n                                  (Failed)  --> [Dead-Letter Queue]",
              useCases: ["Email/SMS sending", "Image/video processing", "Traffic spike buffering"],
              advantages: ["Decoupling, load leveling, retry durability"],
              disadvantages: ["Eventual consistency; extra infrastructure to monitor"],
              interviewQuestions: [
                {
                  question: "How do you handle duplicate messages in a queue consumer?",
                  answer: "Store processed `message_id` / `idempotency_key` in Redis or DB unique constraint before applying side effects.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 22,
        sprintNumber: 5,
        title: "Event-Driven Architecture",
        focusAreas: ["Messaging & Reliability"],
        topics: [
          {
            id: "sd-d22-event-driven-architecture",
            goalId: "system-design",
            dayNumber: 22,
            subject: "Messaging & Reliability",
            title: "Event-Driven Architecture",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "In Event-Driven Architecture (Pub/Sub with Kafka or SNS), services emit immutable domain events and multiple independent subscribers react to them.",
            subtopics: [
              "Pub/Sub vs Point-to-Point Queue",
              "Kafka Topics, Partitions & Consumer Groups",
              "Eventual Consistency & Saga Pattern",
            ],
            formulasOrRules: [
              "Kafka preserves message order within a single partition (keyed by e.g. `user_id` or `order_id`).",
            ],
            examples: [
              {
                title: "Order Event Fan-Out",
                problem: "When an order is placed, notify Analytics, Inventory, and Email.",
                solution: "Order Service publishes `OrderPlaced` to Kafka; 3 consumer groups process independently.",
              },
            ],
            mcqs: [
              {
                id: "sd-d22-q1",
                question: "In Kafka, message ordering is guaranteed:",
                options: [
                  "Across all topics globally",
                  "Within a single partition",
                  "Only when 1 consumer exists globally",
                  "Never",
                ],
                correctIndex: 1,
                explanation: "Kafka guarantees strict order within each partition.",
              },
              {
                id: "sd-d22-q2",
                question: "How do microservices maintain data consistency across services without 2PC?",
                options: ["Saga Pattern (compensating events)", "Global lock", "Single database", "Disabling retries"],
                correctIndex: 0,
                explanation: "Sagas coordinate local transactions with compensating rollback events.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Lets new features (e.g. fraud detection, analytics) subscribe to events without modifying existing producer services.",
              realWorldExamples: [
                "Uber and LinkedIn streaming billions of events daily via Apache Kafka",
              ],
              architectureDiagram:
                "[Order Service] --> [Kafka Topic: orders (P0, P1, P2)]\n                       |--> [Inventory Consumer Group]\n                       |--> [Notification Consumer Group]\n                       |--> [Analytics Consumer Group]",
              useCases: ["Real-time analytics", "Microservice choreography", "Audit logs"],
              advantages: ["Loose coupling, event replayability, high throughput"],
              disadvantages: ["Harder end-to-end debugging and tracing"],
              interviewQuestions: [
                {
                  question: "When would you choose Kafka over RabbitMQ?",
                  answer: "Choose Kafka for high-throughput event streaming, replayable logs, and multiple independent consumer groups; RabbitMQ for complex task routing.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 23,
        sprintNumber: 5,
        title: "Rate Limiting and Throttling",
        focusAreas: ["Messaging & Reliability"],
        topics: [
          {
            id: "sd-d23-rate-limiting",
            goalId: "system-design",
            dayNumber: 23,
            subject: "Messaging & Reliability",
            title: "Rate Limiting and Throttling",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Rate Limiting caps how many requests a user/IP can make in a time window (returning HTTP 429) to prevent abuse, DDoS, and noisy neighbors.",
            subtopics: [
              "Token Bucket & Leaky Bucket",
              "Fixed Window vs Sliding Window Log/Counter",
              "Distributed Rate Limiting with Redis",
            ],
            formulasOrRules: [
              "Token Bucket allows controlled short bursts while enforcing a steady average rate.",
            ],
            examples: [
              {
                title: "API Tier Limit",
                problem: "Allow 100 requests/minute per API key across 10 servers.",
                solution: "Store counters atomically in a shared Redis cluster using Lua script.",
              },
            ],
            mcqs: [
              {
                id: "sd-d23-q1",
                question: "Which algorithm suffers from double-traffic spikes at window boundaries?",
                options: ["Fixed Window Counter", "Sliding Window Log", "Token Bucket", "Leaky Bucket"],
                correctIndex: 0,
                explanation: "Fixed windows allow 2× limit across the boundary of two adjacent windows.",
              },
              {
                id: "sd-d23-q2",
                question: "HTTP status code returned when rate limit is exceeded:",
                options: ["400", "403", "429", "503"],
                correctIndex: 2,
                explanation: "429 Too Many Requests.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Protects backend servers and databases from bots, brute-force logins, and accidental infinite loops.",
              realWorldExamples: [
                "GitHub API (5,000 req/hr)",
                "Stripe & Cloudflare edge rate limiters",
              ],
              architectureDiagram:
                "[Client] --> [API Gateway + Rate Limiter] <--> [Redis (Token Bucket)]\n                     |\n             (Allowed) -> [Backend Service]\n             (Blocked) -> HTTP 429 + Retry-After",
              useCases: ["Login brute-force protection", "Public API tier enforcement"],
              advantages: ["Prevents cascading overload and controls cloud costs"],
              disadvantages: ["Distributed Redis adds ~1ms latency per request"],
              interviewQuestions: [
                {
                  question: "Compare Token Bucket vs Sliding Window Log.",
                  answer: "Token Bucket uses O(1) memory per user and permits bursts; Sliding Window Log is exact but stores every request timestamp.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 24,
        sprintNumber: 5,
        title: "Fault Tolerance and High Availability",
        focusAreas: ["Messaging & Reliability"],
        topics: [
          {
            id: "sd-d24-fault-tolerance-ha",
            goalId: "system-design",
            dayNumber: 24,
            subject: "Messaging & Reliability",
            title: "Fault Tolerance and High Availability",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "High Availability (HA) ensures uptime (e.g. 99.99%) via redundancy and automatic failover. Fault Tolerance ensures the system degrades gracefully rather than crashing completely.",
            subtopics: [
              "Eliminating Single Points of Failure (SPOF)",
              "Active-Active vs Active-Passive Failover",
              "Multi-AZ & Multi-Region Deployments",
              "Graceful Degradation",
            ],
            formulasOrRules: [
              "Availability of serial components: A_total = A1 × A2. Parallel redundancy: 1 - (1 - A1)(1 - A2).",
            ],
            examples: [
              {
                title: "Graceful Degradation",
                problem: "Recommendation engine crashes on Netflix.",
                solution: "Homepage falls back to cached 'Trending Now' list instead of showing an error page.",
              },
            ],
            mcqs: [
              {
                id: "sd-d24-q1",
                question: "In Active-Active setup:",
                options: [
                  "One node sits idle until failure",
                  "All nodes actively serve traffic simultaneously",
                  "Only one region is deployed",
                  "Health checks are disabled",
                ],
                correctIndex: 1,
                explanation: "Active-Active utilizes all replicas simultaneously.",
              },
              {
                id: "sd-d24-q2",
                question: "Which eliminates a Single Point of Failure at the database layer?",
                options: ["Single large server", "Multi-AZ Primary + Standby Replica with auto-failover", "Removing backups", "Hardcoding IP"],
                correctIndex: 1,
                explanation: "Multi-AZ replication survives rack/datacenter failures.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Hardware, networks, and cloud zones inevitably fail; resilient systems stay online through redundancy.",
              realWorldExamples: [
                "Netflix Chaos Monkey randomly terminating instances in production to verify fault tolerance",
              ],
              architectureDiagram:
                "[Global DNS] --> [Region A (Active)] <--> [Cross-Region DB Sync] <--> [Region B (Active)]",
              useCases: ["Mission-critical SaaS", "Payments", "Healthcare & E-commerce"],
              advantages: ["Survives server, AZ, or regional outages"],
              disadvantages: ["Higher infrastructure cost (2×+ compute/storage)"],
              interviewQuestions: [
                {
                  question: "What is the difference between High Availability and Fault Tolerance?",
                  answer: "HA minimizes downtime using failover/redundancy; Fault Tolerance continues operating seamlessly (or gracefully degraded) even while components fail.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 25,
        sprintNumber: 5,
        title: "Retry Mechanisms and Circuit Breakers",
        focusAreas: ["Messaging & Reliability"],
        topics: [
          {
            id: "sd-d25-retries-circuit-breakers",
            goalId: "system-design",
            dayNumber: 25,
            subject: "Messaging & Reliability",
            title: "Retry Mechanisms and Circuit Breakers",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "Transient network glitches are fixed by Exponential Backoff + Jitter retries. Persistent downstream outages are isolated by Circuit Breakers (Closed -> Open -> Half-Open).",
            subtopics: [
              "Exponential Backoff with Jitter",
              "Circuit Breaker States (Closed, Open, Half-Open)",
              "Timeouts & Bulkheads",
            ],
            formulasOrRules: [
              "Never retry blindly without backoff + jitter—synchronized retries cause a Thundering Herd.",
            ],
            examples: [
              {
                title: "Circuit Breaker",
                problem: "Payment gateway is down; 50% of calls time out after 10s.",
                solution: "Circuit opens and fails fast in 1ms for 30s, then tests 1 request in Half-Open state.",
              },
            ],
            mcqs: [
              {
                id: "sd-d25-q1",
                question: "Why add random 'Jitter' to exponential backoff retries?",
                options: [
                  "To spread out retry storms (prevent Thundering Herd)",
                  "To encrypt payloads",
                  "To skip timeouts",
                  "To increase CPU load",
                ],
                correctIndex: 0,
                explanation: "Jitter desynchronizes clients so they don't all retry at the exact same millisecond.",
              },
              {
                id: "sd-d25-q2",
                question: "In which Circuit Breaker state do requests fail immediately without calling the downstream service?",
                options: ["Closed", "Open", "Half-Open", "Reset"],
                correctIndex: 1,
                explanation: "Open state short-circuits calls to protect resources.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Prevents one slow downstream service from exhausting thread pools and causing a cascading failure across the entire system.",
              realWorldExamples: [
                "Resilience4j in Java Spring Boot microservices",
              ],
              architectureDiagram:
                "[Closed (Normal)] --(Failures > Threshold)--> [Open (Fail Fast)]\n       ^                                              |\n       | (Probe Succeeds)                             v (Cooldown)\n       +-------------------------------------- [Half-Open (Test Probe)]",
              useCases: ["Third-party payment/email APIs", "Microservice resilience"],
              advantages: ["Prevents cascading outages and frees threads quickly"],
              disadvantages: ["Requires tuning failure thresholds and fallback responses"],
              interviewQuestions: [
                {
                  question: "Explain the 3 states of a Circuit Breaker.",
                  answer: "Closed: normal traffic. Open: trips after threshold failures, failing fast. Half-Open: lets a few probe requests through after cooldown to check recovery.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Sprint 6 — Advanced System Design Concepts",
    dayStart: 26,
    dayEnd: 30,
    focusSummary:
      "Master Authentication/Authorization, System Security, Distributed Caching, Object Storage/File Uploads, and Real-Time WebSockets.",
    days: [
      {
        dayNumber: 26,
        sprintNumber: 6,
        title: "Authentication and Authorization",
        focusAreas: ["Advanced System Design"],
        topics: [
          {
            id: "sd-d26-auth-authz",
            goalId: "system-design",
            dayNumber: 26,
            subject: "Advanced System Design",
            title: "Authentication and Authorization",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Authentication verifies identity (Who are you?); Authorization verifies permissions (What can you do?). Learn Sessions vs JWT, OAuth 2.0, OIDC, and RBAC.",
            subtopics: [
              "Stateful Sessions vs Stateless JWTs",
              "Access Token + Refresh Token Rotation",
              "OAuth 2.0 & OpenID Connect (OIDC)",
              "RBAC vs ABAC",
            ],
            formulasOrRules: [
              "JWT = Header.Payload.Signature (Base64-encoded, signed—NOT encrypted unless JWE).",
            ],
            examples: [
              {
                title: "Sign in with Google",
                problem: "How does 'Continue with Google' work?",
                solution: "OAuth 2.0 + OIDC Authorization Code flow issues an ID Token and Access Token.",
              },
            ],
            mcqs: [
              {
                id: "sd-d26-q1",
                question: "Main drawback of pure stateless JWTs without a revocation list:",
                options: [
                  "Cannot be immediately invalidated before expiration on logout/compromise",
                  "Too slow to verify",
                  "Requires SQL JOIN on every request",
                  "Cannot store user ID",
                ],
                correctIndex: 0,
                explanation: "Stateless JWTs remain valid until `exp` unless checked against a blacklist/short-TTL.",
              },
              {
                id: "sd-d26-q2",
                question: "Should sensitive passwords or secrets be placed inside a standard JWT payload?",
                options: [
                  "Yes, JWT is encrypted by default",
                  "No, standard JWT payload is only Base64-encoded and readable by anyone",
                  "Yes, if shorter than 10 chars",
                  "Only in header",
                ],
                correctIndex: 1,
                explanation: "Never put secrets in JWT payloads.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Every multi-user app requires secure identity, token lifecycle, and tenant/role isolation.",
              realWorldExamples: [
                "Clerk, Auth0, Google OAuth 2.0",
              ],
              architectureDiagram:
                "[Client] --1. Login--> [Auth Server] --Returns Short-Lived JWT + Refresh Token--> [Client]\n[Client] --2. API Call + Bearer JWT--> [API Gateway (Verify Signature)] --> [Service]",
              useCases: ["SSO logins", "Multi-tenant SaaS RBAC"],
              advantages: ["Stateless verification at API Gateway without hitting DB"],
              disadvantages: ["Revocation requires short TTL + refresh token rotation or Redis deny-list"],
              interviewQuestions: [
                {
                  question: "Compare Session Cookies vs JWTs.",
                  answer: "Sessions store state in Redis/DB (easy revocation, stateful). JWTs are self-contained and signed (stateless verification, harder immediate revocation).",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 27,
        sprintNumber: 6,
        title: "Security in System Design",
        focusAreas: ["Advanced System Design"],
        topics: [
          {
            id: "sd-d27-security",
            goalId: "system-design",
            dayNumber: 27,
            subject: "Advanced System Design",
            title: "Security in System Design",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "Protect systems against SQL Injection, XSS, CSRF, DDoS, and data leaks using TLS, password hashing (bcrypt/Argon2), WAFs, and Row-Level Security.",
            subtopics: [
              "Encryption in Transit (TLS) & At Rest (AES-256)",
              "Password Hashing (Argon2 / bcrypt + Salt)",
              "SQLi, XSS, CSRF & CORS",
              "WAF & DDoS Mitigation",
            ],
            formulasOrRules: [
              "Never encrypt or SHA-256 passwords directly—use slow, salted Argon2id or bcrypt.",
            ],
            examples: [
              {
                title: "SQL Injection Defense",
                problem: "Prevent `' OR 1=1 --` attacks.",
                solution: "Always use parameterized queries / prepared statements.",
              },
            ],
            mcqs: [
              {
                id: "sd-d27-q1",
                question: "Best defense against SQL Injection:",
                options: [
                  "Hiding DB name",
                  "Parameterized queries (Prepared Statements)",
                  "Using GET instead of POST",
                  "Client-side JS validation only",
                ],
                correctIndex: 1,
                explanation: "Parameterized queries separate SQL code from user data.",
              },
              {
                id: "sd-d27-q2",
                question: "Which algorithm is designed specifically for password hashing?",
                options: ["MD5", "SHA-1", "Argon2 / bcrypt", "Base64"],
                correctIndex: 2,
                explanation: "Argon2 and bcrypt are slow, salted, and GPU-resistant.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "A single security breach (leaked service-role key, SQLi, or missing RLS) destroys user trust and business viability.",
              realWorldExamples: [
                "Cloudflare WAF blocking L7 DDoS",
                "Supabase Row Level Security isolating user rows",
              ],
              architectureDiagram:
                "[Internet] --> [WAF / DDoS Shield] --> [TLS Termination] --> [Parameterized API + RLS]",
              useCases: ["Every production web & mobile backend"],
              advantages: ["Defense-in-depth across network, app, and DB layers"],
              disadvantages: ["Requires ongoing audits and key rotation"],
              interviewQuestions: [
                {
                  question: "Explain XSS vs CSRF.",
                  answer: "XSS injects malicious scripts into a trusted site's page; CSRF tricks an authenticated user's browser into sending unintended requests.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 28,
        sprintNumber: 6,
        title: "Distributed Caching",
        focusAreas: ["Advanced System Design"],
        topics: [
          {
            id: "sd-d28-distributed-caching",
            goalId: "system-design",
            dayNumber: 28,
            subject: "Advanced System Design",
            title: "Distributed Caching",
            difficulty: "Hard",
            estimatedMinutes: 65,
            explanation:
              "Scale caching across multiple nodes using Redis Cluster (hash slots + Consistent Hashing), replication, and handling Hot Keys and Cache Stampedes.",
            subtopics: [
              "Redis Cluster (16,384 Hash Slots)",
              "Consistent Hashing & Virtual Nodes",
              "Hot Key Problem & Request Coalescing",
            ],
            formulasOrRules: [
              "Prevent Cache Stampede (thundering herd on expired hot key) using singleflight/mutex lock or probabilistic early expiration.",
            ],
            examples: [
              {
                title: "Hot Key",
                problem: "A viral celebrity profile hits 1M QPS on one Redis shard.",
                solution: "Add a tiny local in-memory L1 cache (1-2s TTL) on app servers or replicate the hot key.",
              },
            ],
            mcqs: [
              {
                id: "sd-d28-q1",
                question: "How does Redis Cluster partition keys across nodes?",
                options: [
                  "Randomly",
                  "CRC16(key) mod 16384 hash slots",
                  "Alphabetically",
                  "Round Robin",
                ],
                correctIndex: 1,
                explanation: "Redis Cluster maps keys to 16,384 hash slots.",
              },
              {
                id: "sd-d28-q2",
                question: "What causes a Cache Stampede?",
                options: [
                  "A popular key expires and thousands of concurrent requests miss and hit the DB simultaneously",
                  "Cache is too big",
                  "Using SSDs",
                  "TLS handshake",
                ],
                correctIndex: 0,
                explanation: "Concurrent misses flood the DB at the exact expiry instant.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "A single Redis node holds limited RAM (~64–256GB); distributed caching scales to terabytes of hot state.",
              realWorldExamples: [
                "Twitter/X and Meta Memcached/Redis clusters",
              ],
              architectureDiagram:
                "[App (L1 Local Cache)] --> [Redis Cluster: Shard 1 (Slots 0-5460) | Shard 2 | Shard 3]",
              useCases: ["Global leaderboards", "Social timelines", "Distributed locks (Redlock)"],
              advantages: ["Massive read QPS and RAM capacity"],
              disadvantages: ["Cross-slot multi-key operations are restricted"],
              interviewQuestions: [
                {
                  question: "How do you solve the Hot Key problem in Redis?",
                  answer: "L1 in-process caching with short TTL, or appending random suffixes (`key#1..key#N`) to spread reads across shards.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 29,
        sprintNumber: 6,
        title: "Object Storage and File Upload Systems",
        focusAreas: ["Advanced System Design"],
        topics: [
          {
            id: "sd-d29-object-storage",
            goalId: "system-design",
            dayNumber: 29,
            subject: "Advanced System Design",
            title: "Object Storage and File Upload Systems",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "Store images, videos, and backups in Object Storage (AWS S3, GCS) instead of databases, using Pre-Signed URLs and multipart chunked uploads.",
            subtopics: [
              "Block vs File vs Object Storage",
              "Direct-to-S3 Pre-Signed URLs",
              "Multipart / Chunked Resumable Uploads",
            ],
            formulasOrRules: [
              "Never proxy large file uploads through your API servers—issue a short-lived Pre-Signed URL directly to S3.",
            ],
            examples: [
              {
                title: "Profile Photo Upload",
                problem: "Upload 10MB image without overloading Node/Java API.",
                solution: "API returns S3 Pre-Signed PUT URL -> client uploads directly to S3 -> S3 event triggers thumbnail worker.",
              },
            ],
            mcqs: [
              {
                id: "sd-d29-q1",
                question: "Why use Pre-Signed URLs for uploads?",
                options: [
                  "Client uploads directly to Object Storage, offloading API server bandwidth & memory",
                  "Makes files public forever",
                  "Avoids HTTPS",
                  "Stores files inside PostgreSQL",
                ],
                correctIndex: 0,
                explanation: "Direct-to-S3 saves API bandwidth and compute.",
              },
              {
                id: "sd-d29-q2",
                question: "Which feature allows resuming a failed 5GB video upload?",
                options: ["Single PUT", "Multipart / Chunked Upload", "GET request", "DNS caching"],
                correctIndex: 1,
                explanation: "Multipart upload splits files into independent chunks.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Databases are expensive and slow for binary blobs; Object Storage offers 11 nines (99.999999999%) durability at pennies per GB.",
              realWorldExamples: [
                "Dropbox, Google Drive, S3 + CloudFront media pipelines",
              ],
              architectureDiagram:
                "[Client] --1. Request Upload URL--> [API Server] --Returns Pre-Signed URL\n[Client] --2. Direct PUT (Chunks)--> [S3 Object Storage] --> [CDN]",
              useCases: ["Images, videos, PDFs, backups, data lakes"],
              advantages: ["Virtually unlimited storage, high durability, CDN integration"],
              disadvantages: ["Not suitable for random byte-range POSIX file edits"],
              interviewQuestions: [
                {
                  question: "How would you design a resumable large file upload?",
                  answer: "Split file into 5MB chunks, hash each chunk, track uploaded part numbers, and upload parts directly via S3 multipart pre-signed URLs.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 30,
        sprintNumber: 6,
        title: "Real-Time Communication and WebSockets",
        focusAreas: ["Advanced System Design"],
        topics: [
          {
            id: "sd-d30-websockets-realtime",
            goalId: "system-design",
            dayNumber: 30,
            subject: "Advanced System Design",
            title: "Real-Time Communication and WebSockets",
            difficulty: "Hard",
            estimatedMinutes: 65,
            explanation:
              "Scale stateful WebSocket connections across many servers using a Pub/Sub backplane (Redis Pub/Sub or Kafka) and heartbeats for presence.",
            subtopics: [
              "HTTP Upgrade to WebSocket",
              "Stateful Connection Registry",
              "Redis Pub/Sub Cross-Server Fan-Out",
              "Heartbeats & Presence",
            ],
            formulasOrRules: [
              "Use a Connection Gateway + Redis Pub/Sub so Server A can push messages to a user connected to Server B.",
            ],
            examples: [
              {
                title: "Cross-Server Chat",
                problem: "Alice is on WS-Server-1, Bob is on WS-Server-2.",
                solution: "WS-Server-1 looks up Bob's server in Redis, publishes to WS-Server-2's channel, and Server 2 pushes to Bob.",
              },
            ],
            mcqs: [
              {
                id: "sd-d30-q1",
                question: "Why can't a basic stateless Load Balancer alone route a message from User A to User B's WebSocket?",
                options: [
                  "WebSockets are stateful TCP connections pinned to specific gateway servers",
                  "WebSockets don't use TCP",
                  "Load balancers block JSON",
                  "DNS forbids WebSockets",
                ],
                correctIndex: 0,
                explanation: "Servers need a Pub/Sub bus + connection registry to route to the target user's server.",
              },
              {
                id: "sd-d30-q2",
                question: "How do chat apps detect if a user went offline abruptly?",
                options: [
                  "Wait 24 hours",
                  "Periodic ping/pong heartbeat with TTL in Redis",
                  "Check SQL table",
                  "Use UDP broadcast",
                ],
                correctIndex: 1,
                explanation: "Missed heartbeats expire the user's online TTL key.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Powers chat, live sports scores, collaborative editors, and driver location tracking.",
              realWorldExamples: [
                "Slack, Discord, WhatsApp, Figma multiplayer",
              ],
              architectureDiagram:
                "[Alice] <==WS==> [WS Gateway 1] <==Redis Pub/Sub==> [WS Gateway 2] <==WS==> [Bob]",
              useCases: ["Chat", "Live notifications", "Multiplayer collaboration"],
              advantages: ["Instant sub-50ms bidirectional delivery"],
              disadvantages: ["Stateful connections require connection management & graceful drain on deploy"],
              interviewQuestions: [
                {
                  question: "How many concurrent WebSocket connections can one server hold?",
                  answer: "Typically 50k–500k+ depending on RAM (each socket takes a few KB of kernel/app buffers) and message rate.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    number: 7,
    title: "Sprint 7 — Practical System Design",
    dayStart: 31,
    dayEnd: 35,
    focusSummary:
      "Apply everything to 5 classic System Design interview problems: URL Shortener, WhatsApp Chat, YouTube Streaming, Instagram Feed, and Notification System.",
    days: [
      {
        dayNumber: 31,
        sprintNumber: 7,
        title: "URL Shortener Design",
        focusAreas: ["Practical System Design"],
        topics: [
          {
            id: "sd-d31-url-shortener",
            goalId: "system-design",
            dayNumber: 31,
            subject: "Practical System Design",
            title: "URL Shortener Design",
            difficulty: "Medium",
            estimatedMinutes: 75,
            explanation:
              "Design TinyURL / Bitly: convert long URLs into 7-character Base62 short codes with ultra-fast redirects and analytics.",
            subtopics: [
              "Base62 Encoding (62^7 ≈ 3.5 Trillion URLs)",
              "301 (Permanent) vs 302 (Temporary) Redirect",
              "Read-Heavy Redis Caching",
            ],
            formulasOrRules: [
              "Use HTTP 302 if you need click analytics (browser hits your server every time); 301 if you want browsers to cache.",
            ],
            examples: [
              {
                title: "Base62 Conversion",
                problem: "Convert ID 125 to Base62 (0-9, a-z, A-Z).",
                solution: "125 = 2×62 + 1 -> `21`.",
              },
            ],
            mcqs: [
              {
                id: "sd-d31-q1",
                question: "Why use HTTP 302 instead of 301 for a URL shortener with analytics?",
                options: [
                  "302 forces browsers to hit your server on every click so you can count clicks",
                  "301 is deprecated",
                  "302 is encrypted",
                  "301 doesn't support HTTPS",
                ],
                correctIndex: 0,
                explanation: "301 is cached aggressively by browsers, bypassing analytics.",
              },
              {
                id: "sd-d31-q2",
                question: "How many unique codes does 7-character Base62 provide?",
                options: ["~62 million", "~3.5 trillion", "~1 billion", "~100 thousand"],
                correctIndex: 1,
                explanation: "62^7 ≈ 3.52 trillion.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "The quintessential warm-up System Design problem testing ID generation, caching, and read-heavy scaling.",
              realWorldExamples: ["Bitly, TinyURL, t.co"],
              architectureDiagram:
                "[Client] --> [LB] --> [Shortener API] <--> [Redis Cache (80/20 Hot URLs)]\n                           |\n                      [ID Gen / KGS] --> [NoSQL / Sharded SQL]",
              useCases: ["Link shortening", "QR codes", "Click analytics"],
              advantages: ["Simple, ultra-fast (<10ms) cached redirects"],
              disadvantages: ["Hash collisions if not using unique counter/KGS"],
              interviewQuestions: [
                {
                  question: "How do you generate unique short codes without collisions?",
                  answer: "Use a distributed ID generator (Snowflake/ZooKeeper ranges) and Base62-encode the unique integer ID.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Given a long URL, generate a unique short URL.",
                  "Redirect users from short URL to original URL.",
                  "Optional custom alias and expiration TTL.",
                ],
                nonFunctionalRequirements: [
                  "High availability (99.99%), < 20ms redirect latency.",
                  "100:1 read-to-write ratio (~100M new URLs/month -> ~40 writes/s, ~4,000 reads/s).",
                ],
                highLevelArchitecture: [
                  "API Gateway + Stateless Shortener Service",
                  "Key Generation Service (KGS) or Snowflake ID -> Base62",
                  "Redis Cache for hot redirects + Sharded DB (Cassandra/Postgres)",
                ],
                apiDesign: [
                  "POST /api/v1/urls { longUrl, customAlias?, expiresAt? } -> 201 { shortUrl }",
                  "GET /{shortCode} -> 302 Location: <longUrl>",
                ],
                databaseSchema: [
                  "urls(short_code PK, long_url, user_id, created_at, expires_at, click_count)",
                ],
                scalability: [
                  "Cache top 20% hot URLs in Redis (absorbs ~80% reads).",
                  "Shard DB by short_code hash; async Kafka pipeline for click analytics.",
                ],
                bottlenecksAndTradeoffs: [
                  "301 vs 302 redirect (CDN/browser offload vs accurate analytics).",
                  "Pre-generated KGS vs runtime Snowflake ID (simpler vs zero-coordination).",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 32,
        sprintNumber: 7,
        title: "WhatsApp / Chat Application Design",
        focusAreas: ["Practical System Design"],
        topics: [
          {
            id: "sd-d32-whatsapp-chat",
            goalId: "system-design",
            dayNumber: 32,
            subject: "Practical System Design",
            title: "WhatsApp / Chat Application Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design a real-time 1:1 and group messaging app with delivery receipts (sent/delivered/read), online presence, and offline message sync.",
            subtopics: [
              "Persistent WebSocket Gateways",
              "Message Ordering & Sequence IDs",
              "Group Chat Fan-Out",
              "Offline Queue & Push Notifications",
            ],
            formulasOrRules: [
              "Store messages in a write-optimized wide-column DB (Cassandra/ScyllaDB) partitioned by `chat_id` and clustered by `message_id`.",
            ],
            examples: [
              {
                title: "Offline Delivery",
                problem: "Bob is offline when Alice sends a message.",
                solution: "Persist in DB, send APNs/FCM push notification; sync unread messages when Bob reconnects.",
              },
            ],
            mcqs: [
              {
                id: "sd-d32-q1",
                question: "Best database for storing trillions of append-only chat messages:",
                options: ["SQLite", "Cassandra / ScyllaDB (Wide-Column)", "Neo4j", "In-memory only"],
                correctIndex: 1,
                explanation: "Wide-column stores handle massive sequential writes partitioned by chat_id.",
              },
              {
                id: "sd-d32-q2",
                question: "How are media files (photos/videos) sent in WhatsApp?",
                options: [
                  "Inside the WebSocket JSON frame",
                  "Uploaded to Object Storage (S3) + CDN, and only the URL/metadata is sent via WebSocket",
                  "Via DNS TXT records",
                  "Inside SQL BLOBs",
                ],
                correctIndex: 1,
                explanation: "Keep WebSocket payloads lightweight; offload binary media to S3 + CDN.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Tests real-time stateful connections, presence, group fan-out, and high-write storage.",
              realWorldExamples: ["WhatsApp, Signal, Slack, Discord"],
              architectureDiagram:
                "[Alice] <==WS==> [Chat Gateway] <--> [Session/Presence (Redis)]\n                      |--> [Kafka] --> [Message Service] --> [Cassandra]\n                      |--> [Push Service (FCM/APNs)]",
              useCases: ["1:1 chat", "Group chat", "Live support chat"],
              advantages: ["Sub-100ms delivery, reliable offline sync"],
              disadvantages: ["Large group fan-out amplifies write/delivery load"],
              interviewQuestions: [
                {
                  question: "How do you guarantee message ordering in a chat?",
                  answer: "Assign per-conversation monotonic sequence numbers (or Snowflake IDs) at the server before persisting.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "1:1 real-time messaging & small group chats (up to 500 members).",
                  "Sent, delivered, and read receipts + online/last-seen status.",
                  "Media sharing and offline message sync.",
                ],
                nonFunctionalRequirements: [
                  "Low latency (< 100ms delivery), high availability, zero message loss.",
                ],
                highLevelArchitecture: [
                  "Stateful WebSocket Gateways + Redis Presence/Routing Registry",
                  "Message Service + Cassandra/ScyllaDB + S3/CDN for media",
                  "Push Notification Service (APNs/FCM) for offline users",
                ],
                apiDesign: [
                  "WS send_message { chatId, clientMsgId, content, mediaUrl? }",
                  "GET /v1/chats/{chatId}/messages?cursor={msgId}&limit=50",
                ],
                databaseSchema: [
                  "messages(chat_id PK, message_id Clustering DESC, sender_id, content, media_url, created_at)",
                ],
                scalability: [
                  "Partition Cassandra by `chat_id`; shard WS Gateways horizontally with Redis Pub/Sub.",
                ],
                bottlenecksAndTradeoffs: [
                  "Presence heartbeat storms (throttle updates to every 10-30s).",
                  "Group fan-out: sync loop for small groups, async queue for large channels.",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 33,
        sprintNumber: 7,
        title: "YouTube / Video Streaming Design",
        focusAreas: ["Practical System Design"],
        topics: [
          {
            id: "sd-d33-youtube-streaming",
            goalId: "system-design",
            dayNumber: 33,
            subject: "Practical System Design",
            title: "YouTube / Video Streaming Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design video upload, async transcoding DAG (360p/720p/1080p/4K chunks), Adaptive Bitrate Streaming (HLS/DASH), and global CDN delivery.",
            subtopics: [
              "Chunked Upload to Object Storage",
              "Async Transcoding Pipeline (DAG)",
              "Adaptive Bitrate Streaming (HLS / DASH)",
              "CDN Edge Caching",
            ],
            formulasOrRules: [
              "Split videos into 2–10 second segments in multiple resolutions so players switch quality mid-stream without buffering.",
            ],
            examples: [
              {
                title: "Slow Wi-Fi Switch",
                problem: "User's bandwidth drops from 50 Mbps to 2 Mbps.",
                solution: "HLS player seamlessly fetches the next 4-second chunk at 480p instead of 1080p.",
              },
            ],
            mcqs: [
              {
                id: "sd-d33-q1",
                question: "Why does YouTube transcode videos into multiple bitrates/resolutions?",
                options: [
                  "To use more disk space",
                  "To enable Adaptive Bitrate Streaming (HLS/DASH) for varying user bandwidths",
                  "To remove audio",
                  "To avoid using CDNs",
                ],
                correctIndex: 1,
                explanation: "ABR prevents buffering across 3G, 4G, and Fiber connections.",
              },
              {
                id: "sd-d33-q2",
                question: "Where are transcoded video chunks served from during playback?",
                options: ["Primary SQL DB", "CDN Edge PoPs backed by S3", "WebSocket Gateway", "DNS"],
                correctIndex: 1,
                explanation: "CDNs cache hot video chunks close to viewers.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Tests massive blob pipelines, async worker DAGs, and bandwidth-heavy CDN delivery.",
              realWorldExamples: ["YouTube, Netflix, Twitch VOD"],
              architectureDiagram:
                "[Creator] --Chunked Upload--> [S3 Raw] --> [Kafka] --> [Transcoding Workers (360p..4K)] --> [S3 Processed] --> [CDN] --> [Viewer]",
              useCases: ["Video platforms", "EdTech course streaming"],
              advantages: ["Smooth playback on any network, minimal origin load"],
              disadvantages: ["High transcoding compute & multi-resolution storage cost"],
              interviewQuestions: [
                {
                  question: "How does Adaptive Bitrate Streaming (HLS/DASH) work?",
                  answer: "Video is split into short chunks at multiple bitrates; a manifest file lists them and the client picks the best quality per chunk based on current speed.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Upload large videos, stream smoothly, search videos, like/comment.",
                ],
                nonFunctionalRequirements: [
                  "Low startup latency (< 1s), minimal rebuffering, 99.99% availability.",
                ],
                highLevelArchitecture: [
                  "Pre-signed Chunked Upload -> S3 Raw -> Transcoding DAG -> S3 Encoded -> CDN",
                  "Metadata Service (SQL/Vitess) + Elasticsearch for search",
                ],
                apiDesign: [
                  "POST /v1/videos/upload-init -> { uploadId, presignedUrls[] }",
                  "GET /v1/videos/{id}/manifest.m3u8",
                ],
                databaseSchema: [
                  "videos(id PK, creator_id, title, status, duration, manifest_url, views, created_at)",
                ],
                scalability: [
                  "Parallelize transcoding by splitting raw video into GOPs/chunks across workers.",
                  "Serve 95%+ of video bytes from CDN edge.",
                ],
                bottlenecksAndTradeoffs: [
                  "Storage cost for many resolutions vs on-the-fly encoding for rare videos.",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 34,
        sprintNumber: 7,
        title: "Instagram / Social Media Feed Design",
        focusAreas: ["Practical System Design"],
        topics: [
          {
            id: "sd-d34-instagram-feed",
            goalId: "system-design",
            dayNumber: 34,
            subject: "Practical System Design",
            title: "Instagram / Social Media Feed Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design photo/post uploads and Home Feed generation using Hybrid Fan-Out (Fan-out on Write for normal users, Fan-out on Read for celebrities).",
            subtopics: [
              "Fan-out on Write (Push) vs Fan-out on Read (Pull)",
              "Hybrid Fan-Out for Celebrities",
              "Precomputed Redis Feed Timelines",
            ],
            formulasOrRules: [
              "Hybrid Fan-Out: Push posts to followers' Redis lists for normal users; pull & merge at read time for users with >100k followers.",
            ],
            examples: [
              {
                title: "Celebrity Post",
                problem: "User with 50M followers posts a photo.",
                solution: "Don't write to 50M Redis feeds; store once and merge at read time for active followers.",
              },
            ],
            mcqs: [
              {
                id: "sd-d34-q1",
                question: "Why does pure 'Fan-out on Write' fail for celebrities with 50M followers?",
                options: [
                  "Triggers 50M cache writes per post (hotkey/queue lag)",
                  "Too fast for reads",
                  "Doesn't use Redis",
                  "Breaks HTTPS",
                ],
                correctIndex: 0,
                explanation: "Writing to 50M feeds synchronously/asynchronously causes massive write amplification.",
              },
              {
                id: "sd-d34-q2",
                question: "In Hybrid Fan-Out, normal users' feeds are served fast because:",
                options: [
                  "Feed post IDs are pre-materialized in Redis",
                  "Every read runs a 5-table SQL JOIN",
                  "Images are stored in DNS",
                  "No pagination is used",
                ],
                correctIndex: 0,
                explanation: "Precomputed Redis lists give O(1) feed retrieval.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Classic fan-out trade-off problem asked at almost every product-company interview.",
              realWorldExamples: ["Instagram, Twitter/X, LinkedIn Feed"],
              architectureDiagram:
                "[Post] --> [Fan-Out Service] --(Normal User)--> [Push to Followers' Redis Feeds]\n                              --(Celebrity)----> [Skip Push; Merge on Read]",
              useCases: ["Social feeds", "Activity streams"],
              advantages: ["Fast feed loads without celebrity write storms"],
              disadvantages: ["Hybrid merge logic adds read-path complexity"],
              interviewQuestions: [
                {
                  question: "Compare Fan-out on Write vs Fan-out on Read.",
                  answer: "Write = fast reads, slow/amplified writes for celebrities. Read = fast writes, slow reads (must query all followees). Hybrid gets the best of both.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Post photos, follow/unfollow users, view personalized Home Feed, like/comment.",
                ],
                nonFunctionalRequirements: [
                  "Feed load < 200ms, eventual consistency acceptable (a few seconds delay on new posts).",
                ],
                highLevelArchitecture: [
                  "Post Service + S3/CDN for images + Sharded Postgres for posts/follows",
                  "Fan-Out Workers (Kafka) + Redis Feed Cache",
                ],
                apiDesign: [
                  "POST /v1/posts { mediaUrl, caption }",
                  "GET /v1/feed?cursor={postId}&limit=20",
                ],
                databaseSchema: [
                  "posts(post_id PK, user_id, media_url, caption, created_at)",
                  "follows(follower_id, followee_id, PRIMARY KEY(follower_id, followee_id))",
                ],
                scalability: [
                  "Shard posts by user_id or post_id; cache user feeds (top 500 post IDs) in Redis.",
                ],
                bottlenecksAndTradeoffs: [
                  "Celebrity threshold tuning (e.g., > 100k followers switches to pull).",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 35,
        sprintNumber: 7,
        title: "Notification System Design",
        focusAreas: ["Practical System Design"],
        topics: [
          {
            id: "sd-d35-notification-system",
            goalId: "system-design",
            dayNumber: 35,
            subject: "Practical System Design",
            title: "Notification System Design",
            difficulty: "Medium",
            estimatedMinutes: 70,
            explanation:
              "Design a multi-channel notification platform (Push, SMS, Email) with priority queues, user preferences, rate limiting, and retry/DLQ handling.",
            subtopics: [
              "Multi-Channel Providers (APNs, FCM, Twilio, SES)",
              "Priority Queues (OTP vs Marketing)",
              "Deduplication & User Opt-Out Preferences",
            ],
            formulasOrRules: [
              "Isolate high-priority transactional queues (OTPs) from bulk promotional queues so marketing blasts never delay OTPs.",
            ],
            examples: [
              {
                title: "Priority Isolation",
                problem: "10M promo emails queued; user requests a login OTP.",
                solution: "Separate `high-priority` Kafka topic/SQS queue for OTPs.",
              },
            ],
            mcqs: [
              {
                id: "sd-d35-q1",
                question: "Why separate OTP queues from promotional email queues?",
                options: [
                  "To prevent bulk marketing blasts from delaying time-sensitive OTPs",
                  "Marketing uses UDP",
                  "OTPs don't need retries",
                  "To save 1 byte",
                ],
                correctIndex: 0,
                explanation: "Queue isolation guarantees SLA for critical alerts.",
              },
              {
                id: "sd-d35-q2",
                question: "How do you prevent spamming a user with duplicate notifications?",
                options: [
                  "Check idempotency/dedup key in Redis + user frequency cap",
                  "Disable all notifications",
                  "Use HTTP 301",
                  "Store in browser cookies",
                ],
                correctIndex: 0,
                explanation: "Dedup keys + rate caps prevent notification fatigue.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Every modern app needs reliable, non-blocking notifications across mobile push, SMS, and email.",
              realWorldExamples: ["Firebase Cloud Messaging, Twilio, SendGrid, AWS SNS"],
              architectureDiagram:
                "[Services] --> [Notification API] --> [Pref & Rate Check (DB/Redis)]\n                    |--> [High-Priority Queue (OTP)] --> [SMS/Push Workers]\n                    |--> [Bulk Queue (Promo)] ---------> [Email Workers]",
              useCases: ["OTP alerts", "Order updates", "Marketing campaigns"],
              advantages: ["Guaranteed OTP SLAs, vendor failover, opt-out compliance"],
              disadvantages: ["Managing multiple third-party provider rate limits and webhooks"],
              interviewQuestions: [
                {
                  question: "What if your primary SMS provider goes down?",
                  answer: "Use a circuit breaker + automatic fallback to a secondary SMS vendor.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Send Push, SMS, and Email notifications; support templates and user opt-out preferences.",
                ],
                nonFunctionalRequirements: [
                  "OTPs delivered < 5s; at-least-once delivery with deduplication.",
                ],
                highLevelArchitecture: [
                  "Notification Service + User Preference DB + Priority Queues (Kafka/SQS) + Channel Workers",
                ],
                apiDesign: [
                  "POST /v1/notifications { userId, templateId, channel, priority, idempotencyKey }",
                ],
                databaseSchema: [
                  "user_preferences(user_id PK, email_opt_in, sms_opt_in, push_opt_in)",
                  "notification_logs(id PK, user_id, channel, status, created_at)",
                ],
                scalability: [
                  "Horizontally scale channel workers per queue; batch bulk promos.",
                ],
                bottlenecksAndTradeoffs: [
                  "Third-party vendor rate limits (handled via worker rate limiters and fallback vendors).",
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    number: 8,
    title: "Sprint 8 — Interview Preparation and Revision",
    dayStart: 36,
    dayEnd: 40,
    focusSummary:
      "Tackle complex end-to-end designs (E-Commerce, Ride-Sharing, Food Delivery) and complete System Design Interview Practice & Revision.",
    days: [
      {
        dayNumber: 36,
        sprintNumber: 8,
        title: "E-Commerce System Design",
        focusAreas: ["System Design Interview"],
        topics: [
          {
            id: "sd-d36-ecommerce",
            goalId: "system-design",
            dayNumber: 36,
            subject: "System Design Interview",
            title: "E-Commerce System Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design Amazon/Flipkart: product catalog search, shopping cart, inventory reservation (preventing overselling during flash sales), and idempotent checkout.",
            subtopics: [
              "Catalog Search (Elasticsearch)",
              "Inventory Locking / Optimistic Concurrency",
              "Idempotent Payment & Order Saga",
            ],
            formulasOrRules: [
              "Prevent overselling with atomic SQL `UPDATE inventory SET qty = qty - 1 WHERE id = ? AND qty > 0` or Redis distributed lock/TTL reservation.",
            ],
            examples: [
              {
                title: "Flash Sale",
                problem: "10,000 users click 'Buy' on the last 5 phones.",
                solution: "Atomic conditional DB decrement / Redis Lua decrement ensures exactly 5 succeed.",
              },
            ],
            mcqs: [
              {
                id: "sd-d36-q1",
                question: "Best way to prevent overselling the last item in stock:",
                options: [
                  "Eventual consistency",
                  "Atomic conditional SQL update (`WHERE stock >= qty`) or pessimistic/optimistic lock",
                  "Client-side check",
                  "CDN caching",
                ],
                correctIndex: 1,
                explanation: "Atomic DB constraint guarantees no negative inventory.",
              },
              {
                id: "sd-d36-q2",
                question: "Why use an idempotency key on `POST /checkout`?",
                options: [
                  "To prevent double-charging if user clicks Pay twice or network retries",
                  "To speed up CSS",
                  "To skip inventory check",
                  "To bypass TLS",
                ],
                correctIndex: 0,
                explanation: "Idempotency keys make retries safe.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Tests strict transactional consistency (inventory/payments) combined with high-read catalog search.",
              realWorldExamples: ["Amazon, Flipkart, Shopify"],
              architectureDiagram:
                "[Client] --> [API Gateway] --> [Search (Elasticsearch)]\n                            --> [Cart (Redis)]\n                            --> [Order + Inventory (Postgres ACID)] --> [Payment Gateway]",
              useCases: ["Retail marketplaces", "Ticketing systems"],
              advantages: ["Zero overselling and safe payment retries"],
              disadvantages: ["Distributed Saga between Order, Inventory, and Payment requires careful compensation"],
              interviewQuestions: [
                {
                  question: "How do you handle temporary cart reservation during checkout?",
                  answer: "Reserve stock for 10 minutes with an expiry timestamp; if payment doesn't complete, a background job/TTL releases the stock.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Browse/search products, manage cart, place order, process payment, track order.",
                ],
                nonFunctionalRequirements: [
                  "Strong consistency on inventory & payments; high availability on catalog browsing.",
                ],
                highLevelArchitecture: [
                  "Catalog Service (Postgres + Elasticsearch + CDN) + Cart Service (Redis)",
                  "Order & Inventory Service (Postgres ACID) + Payment Service (Idempotent)",
                ],
                apiDesign: [
                  "GET /v1/products?q=laptop",
                  "POST /v1/orders { cartId, idempotencyKey }",
                ],
                databaseSchema: [
                  "products(id PK, title, price, stock_qty, version)",
                  "orders(id PK, user_id, total, status, idempotency_key UNIQUE)",
                ],
                scalability: [
                  "Read replicas + Redis/CDN for catalog; shard orders by `user_id`.",
                ],
                bottlenecksAndTradeoffs: [
                  "Flash-sale hot item lock contention (mitigate with Redis queue/semaphore).",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 37,
        sprintNumber: 8,
        title: "Ride-Sharing Application Design",
        focusAreas: ["System Design Interview"],
        topics: [
          {
            id: "sd-d37-ride-sharing",
            goalId: "system-design",
            dayNumber: 37,
            subject: "System Design Interview",
            title: "Ride-Sharing Application Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design Uber/Ola: high-frequency driver GPS location updates, spatial indexing (Geohash / QuadTree / H3), and atomic driver-rider matching.",
            subtopics: [
              "Spatial Indexing (Geohash / H3)",
              "High-Write Driver Location Ingestion",
              "Atomic Ride Matching & Dispatch",
            ],
            formulasOrRules: [
              "Store live ephemeral driver locations in Redis Geo / in-memory spatial grid—not slow disk-bound SQL.",
            ],
            examples: [
              {
                title: "Nearby Drivers",
                problem: "Find drivers within 3 km of rider.",
                solution: "Query Redis `GEORADIUS` or H3 hexagon cell + its 6 neighbors.",
              },
            ],
            mcqs: [
              {
                id: "sd-d37-q1",
                question: "Why use Geohash or Uber H3 instead of scanning all drivers in SQL?",
                options: [
                  "Converts 2D coordinates into 1D indexed cells for O(1)/O(log N) nearby lookup",
                  "Avoids GPS",
                  "Compresses images",
                  "Replaces WebSockets",
                ],
                correctIndex: 0,
                explanation: "Spatial indexes make proximity queries fast at million-driver scale.",
              },
              {
                id: "sd-d37-q2",
                question: "How do you prevent two riders from being matched to the exact same driver?",
                options: [
                  "Distributed lock / atomic status transition (`AVAILABLE -> LOCKED`) on driver ID",
                  "Random delay",
                  "Email confirmation",
                  "CDN caching",
                ],
                correctIndex: 0,
                explanation: "Atomic compare-and-set prevents double-dispatch.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Tests geospatial indexing, high-frequency location streams, and real-time matching.",
              realWorldExamples: ["Uber, Lyft, Ola, Rapido"],
              architectureDiagram:
                "[Drivers] --GPS (4s)--> [Location Service] --> [Redis Geo / H3 Index]\n[Rider] --Request Ride--> [Dispatch Service] --> [Match Driver + Lock] --> [Push + WS]",
              useCases: ["Ride-hailing", "Fleet tracking"],
              advantages: ["Sub-second nearby driver search"],
              disadvantages: ["High write volume from continuous GPS pings"],
              interviewQuestions: [
                {
                  question: "How often should drivers send location updates and where are they stored?",
                  answer: "Every 3–5 seconds when active/available, stored in an in-memory spatial store (Redis Geo) with short TTL.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Stream driver locations, find nearby drivers, request ride, match driver, track trip.",
                ],
                nonFunctionalRequirements: [
                  "Low matching latency (< 2s), high write throughput for GPS pings, atomic driver lock.",
                ],
                highLevelArchitecture: [
                  "Location Ingestion (WS/HTTP) -> Redis Geo/H3 + Kafka (for trip history)",
                  "Dispatch Service + Trip Service (Postgres)",
                ],
                apiDesign: [
                  "POST /v1/drivers/location { lat, lng }",
                  "POST /v1/rides/request { pickupLat, pickupLng, destLat, destLng }",
                ],
                databaseSchema: [
                  "trips(trip_id PK, rider_id, driver_id, status, fare, started_at, ended_at)",
                ],
                scalability: [
                  "Partition Redis Geo & Dispatch by city/region.",
                ],
                bottlenecksAndTradeoffs: [
                  "Geohash boundary edge cases (query target cell + 8 surrounding neighbors).",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 38,
        sprintNumber: 8,
        title: "Food Delivery Application Design",
        focusAreas: ["System Design Interview"],
        topics: [
          {
            id: "sd-d38-food-delivery",
            goalId: "system-design",
            dayNumber: 38,
            subject: "System Design Interview",
            title: "Food Delivery Application Design",
            difficulty: "Hard",
            estimatedMinutes: 80,
            explanation:
              "Design Zomato/Swiggy/DoorDash: 3-sided marketplace (Customer, Restaurant, Delivery Partner), live menu/ETA calculation, and order state machine.",
            subtopics: [
              "3-Sided Order State Machine",
              "Restaurant Discovery & Dynamic ETA",
              "Delivery Partner Assignment",
            ],
            formulasOrRules: [
              "Model order lifecycle as an explicit state machine: CREATED -> CONFIRMED -> PREPARING -> PICKED_UP -> DELIVERED.",
            ],
            examples: [
              {
                title: "ETA Estimation",
                problem: "Compute delivery ETA.",
                solution: "ETA = restaurant_prep_time + driver_to_restaurant_time + restaurant_to_customer_time.",
              },
            ],
            mcqs: [
              {
                id: "sd-d38-q1",
                question: "Why enforce an explicit Order State Machine?",
                options: [
                  "Prevents invalid transitions (e.g. DELIVERED -> CREATED) under concurrent updates",
                  "Makes UI colorful",
                  "Replaces database",
                  "Avoids APIs",
                ],
                correctIndex: 0,
                explanation: "State machines guarantee valid lifecycle progression.",
              },
              {
                id: "sd-d38-q2",
                question: "Which components are needed for restaurant search by cuisine + distance?",
                options: [
                  "Elasticsearch with geo_distance + Redis cache",
                  "FTP server",
                  "DNS only",
                  "Single CSV file",
                ],
                correctIndex: 0,
                explanation: "Elasticsearch supports full-text + geospatial filtering.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Combines search, 3-party real-time state sync, and geospatial dispatch.",
              realWorldExamples: ["Zomato, Swiggy, DoorDash, Uber Eats"],
              architectureDiagram:
                "[Customer] <--> [Order & Search API] <--> [Restaurant Tablet]\n                      |\n                 [Dispatch + Geo] <--> [Delivery Partner App]",
              useCases: ["On-demand food & grocery delivery"],
              advantages: ["Clean separation of discovery, ordering, and live logistics"],
              disadvantages: ["Synchronizing real-time state across 3 mobile apps"],
              interviewQuestions: [
                {
                  question: "How do you handle a restaurant rejecting an order after payment?",
                  answer: "Trigger an automatic refund event via Saga/Queue and notify the customer immediately.",
                },
              ],
              practicalDesign: {
                functionalRequirements: [
                  "Search nearby restaurants, view menus, place order, restaurant accept/reject, live courier tracking.",
                ],
                nonFunctionalRequirements: [
                  "Fast search (< 150ms), reliable order state updates, real-time tracking.",
                ],
                highLevelArchitecture: [
                  "Search (Elasticsearch) + Menu Cache (Redis) + Order Service (Postgres)",
                  "Dispatch & Live Tracking (Redis Geo + WebSockets/SSE)",
                ],
                apiDesign: [
                  "GET /v1/restaurants?lat=..&lng=..&q=biryani",
                  "POST /v1/orders { restaurantId, items[] }",
                ],
                databaseSchema: [
                  "restaurants(id PK, name, lat, lng, is_open, avg_prep_mins)",
                  "orders(id PK, customer_id, restaurant_id, courier_id, status, total)",
                ],
                scalability: [
                  "Partition by city/region; cache restaurant menus heavily in Redis/CDN.",
                ],
                bottlenecksAndTradeoffs: [
                  "Peak lunch/dinner spikes (8 PM) handled by auto-scaling and async queues.",
                ],
              },
            },
          },
        ],
      },
      {
        dayNumber: 39,
        sprintNumber: 8,
        title: "System Design Interview Practice",
        focusAreas: ["System Design Interview"],
        topics: [
          {
            id: "sd-d39-interview-practice",
            goalId: "system-design",
            dayNumber: 39,
            subject: "System Design Interview",
            title: "System Design Interview Practice",
            difficulty: "Medium",
            estimatedMinutes: 70,
            explanation:
              "Master the 45-minute System Design interview framework: 1) Requirements & Scale (5m), 2) API & Schema (5m), 3) High-Level Design (15m), 4) Deep Dive & Bottlenecks (20m).",
            subtopics: [
              "45-Minute Interview Pacing Framework",
              "Driving the Conversation Proactively",
              "Articulating Trade-Offs Clearly",
            ],
            formulasOrRules: [
              "Never say 'I'll use Kafka/Redis' without explaining WHY and what problem it solves.",
            ],
            examples: [
              {
                title: "Trade-Off Framing",
                problem: "How to sound senior in an interview?",
                solution: "'I chose async queues here to keep checkout fast, accepting eventual consistency for email delivery.'",
              },
            ],
            mcqs: [
              {
                id: "sd-d39-q1",
                question: "What is the biggest mistake candidates make in System Design interviews?",
                options: [
                  "Drawing boxes immediately without clarifying requirements or scale",
                  "Asking clarifying questions",
                  "Discussing trade-offs",
                  "Estimating QPS",
                ],
                correctIndex: 0,
                explanation: "Always clarify scope and requirements first.",
              },
              {
                id: "sd-d39-q2",
                question: "When proposing a technology (like Redis or Cassandra), you should always state:",
                options: [
                  "Its logo color",
                  "Why it fits the access pattern AND its trade-offs",
                  "Only its version number",
                  "Nothing",
                ],
                correctIndex: 1,
                explanation: "Every choice has pros, cons, and alternatives.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Knowing concepts isn't enough—structured communication under a 45-minute clock determines interview success.",
              realWorldExamples: ["Mock whiteboard walkthroughs"],
              architectureDiagram:
                "[1. Clarify (5m)] -> [2. API/DB (5m)] -> [3. High-Level (15m)] -> [4. Deep Dive & Trade-offs (20m)]",
              useCases: ["45-minute technical design rounds"],
              advantages: ["Keeps you calm and ensures you cover bottlenecks"],
              disadvantages: ["Skipping step 1 wastes time designing the wrong system"],
              interviewQuestions: [
                {
                  question: "How do you recover if you realize your initial DB choice won't scale?",
                  answer: "Acknowledge it openly, explain the bottleneck (e.g., write limit), and evolve the design (e.g., add sharding or move logs to Cassandra).",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 40,
        sprintNumber: 8,
        title: "Complete Revision and Mock Interview",
        focusAreas: ["System Design Interview"],
        topics: [
          {
            id: "sd-d40-complete-revision-mock",
            goalId: "system-design",
            dayNumber: 40,
            subject: "System Design Interview",
            title: "Complete Revision and Mock Interview",
            difficulty: "Medium",
            estimatedMinutes: 75,
            explanation:
              "Consolidate all 8 System Design sprints: Networking, DBs, Caching, Sharding, CAP, Queues, Rate Limiting, and Practical Architectures.",
            subtopics: [
              "Building-Block Cheat Sheet",
              "45-Minute Self Mock Interview",
              "Weak-Area Audit",
            ],
            formulasOrRules: [
              "Reads slow -> Index / Replica / Cache / CDN. Writes slow -> Queue / Sharding / Wide-Column DB.",
            ],
            examples: [
              {
                title: "Quick Mapping",
                problem: "Slow global media? Slow DB writes? Traffic spike?",
                solution: "CDN; Sharding/Async Queue; Load Balancer + Auto-Scaling + Rate Limiter.",
              },
            ],
            mcqs: [
              {
                id: "sd-d40-q1",
                question: "Best quick fix for read-heavy database overload:",
                options: ["Cache-Aside (Redis) + Read Replicas", "Remove indexes", "Disable HTTPS", "Use polling"],
                correctIndex: 0,
                explanation: "Caching and read replicas absorb read traffic.",
              },
              {
                id: "sd-d40-q2",
                question: "Best quick fix for write-heavy traffic spikes:",
                options: ["Buffer with Message Queue (Kafka/SQS) + Sharding", "Add more CSS", "Use 301 redirects", "Remove primary keys"],
                correctIndex: 0,
                explanation: "Queues smooth spikes and sharding scales writes.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Final synthesis connects every building block into an intuitive engineering toolkit.",
              realWorldExamples: ["End-to-end mock interview on any unseen prompt"],
              architectureDiagram:
                "[Reads Slow?] -> Cache / Replica / CDN\n[Writes Slow?] -> Queue / Shard / NoSQL\n[Spikes?] -> Load Balancer + Rate Limiter + Circuit Breaker",
              useCases: ["Final interview readiness"],
              advantages: ["Instant pattern recognition for any System Design question"],
              disadvantages: ["None—keep practicing real-world architectures!"],
              interviewQuestions: [
                {
                  question: "Give a 30-second summary of how to scale a web app from 1 user to 10M users.",
                  answer: "Start with 1 server + DB -> separate app & DB -> add Load Balancer + stateless servers -> add Redis cache & Read Replicas -> add CDN & S3 -> add async queues, rate limiting, and DB sharding.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
];

import type { SyllabusSprint } from "@/types/syllabus";

export const SYSTEM_DESIGN_SPRINTS_1_TO_4: SyllabusSprint[] = [
  {
    number: 1,
    title: "Sprint 1 — Foundations of System Design",
    dayStart: 1,
    dayEnd: 5,
    focusSummary:
      "Understand what System Design is, how Clients & Servers talk, Networking basics, HTTP/HTTPS, DNS, TCP/UDP, and communication models.",
    days: [
      {
        dayNumber: 1,
        sprintNumber: 1,
        title: "Introduction to System Design",
        focusAreas: ["System Design Foundations"],
        topics: [
          {
            id: "sd-d1-intro-system-design",
            goalId: "system-design",
            dayNumber: 1,
            subject: "System Design Foundations",
            title: "Introduction to System Design",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "System Design is the art of planning how software components (clients, servers, databases, caches, and queues) fit together to serve millions of users reliably, quickly, and affordably.",
            subtopics: [
              "Functional vs Non-Functional Requirements",
              "Latency, Throughput & Bandwidth",
              "Availability & Reliability Basics",
              "Back-of-the-Envelope Estimation",
            ],
            formulasOrRules: [
              "Always clarify requirements and constraints before drawing boxes.",
              "1 day = 86,400 seconds (~10^5 seconds) for quick QPS math.",
            ],
            examples: [
              {
                title: "QPS Estimation",
                problem: "If an app has 10M daily requests, what is average QPS?",
                solution: "10,000,000 / 100,000 ≈ 100 requests per second (peak ~2-3×).",
              },
            ],
            mcqs: [
              {
                id: "sd-d1-q1",
                question: "Which is a Non-Functional Requirement (NFR)?",
                options: [
                  "Users can upload a profile photo",
                  "System must respond within 200ms at p99",
                  "Users can reset their password",
                  "Admins can delete posts",
                ],
                correctIndex: 1,
                explanation: "Latency, availability, and scalability are non-functional qualities.",
              },
              {
                id: "sd-d1-q2",
                question: "Throughput measures:",
                options: [
                  "Time for a single request",
                  "Number of requests/data processed per unit time",
                  "Size of the database",
                  "CPU temperature",
                ],
                correctIndex: 1,
                explanation: "Throughput is volume per second (e.g., QPS); latency is time per request.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Writing code that works for 10 users is easy; System Design ensures your app doesn't crash, crawl, or lose data when 10 million users arrive.",
              realWorldExamples: [
                "Amazon scaling checkout during Prime Day",
                "Netflix streaming 4K video globally with low buffering",
              ],
              architectureDiagram:
                "[User / Browser] ---> [Load Balancer] ---> [App Server] ---> [Database]\n                                              |\n                                           [Cache]",
              useCases: [
                "Planning new backend services",
                "Designing scalable interview architectures",
                "Identifying bottlenecks in existing apps",
              ],
              advantages: [
                "Prevents costly rewrites later",
                "Clarifies trade-offs between speed, cost, and reliability",
              ],
              disadvantages: [
                "Over-engineering too early slows down small MVPs",
              ],
              interviewQuestions: [
                {
                  question: "What is the difference between Latency and Throughput?",
                  answer: "Latency is how long one request takes (ms); Throughput is how many requests complete per second (QPS).",
                },
                {
                  question: "What are the first 3 steps in any System Design interview?",
                  answer: "1) Clarify functional & non-functional requirements, 2) Estimate scale (QPS/storage), 3) Sketch high-level architecture.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 2,
        sprintNumber: 1,
        title: "Client-Server Architecture",
        focusAreas: ["System Design Foundations"],
        topics: [
          {
            id: "sd-d2-client-server",
            goalId: "system-design",
            dayNumber: 2,
            subject: "System Design Foundations",
            title: "Client-Server Architecture",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "In Client-Server architecture, a Client (browser, mobile app) sends requests over a network to a Server, which processes business logic, talks to a database, and returns a response.",
            subtopics: [
              "Request-Response Lifecycle",
              "2-Tier vs 3-Tier Architecture",
              "Stateless vs Stateful Servers",
              "Peer-to-Peer (P2P) Comparison",
            ],
            formulasOrRules: [
              "Keep web/API servers stateless so any server can handle any user's request.",
            ],
            examples: [
              {
                title: "3-Tier Web App",
                problem: "How are layers separated in a typical SaaS app?",
                solution: "Presentation Tier (React/Next.js) -> Application Tier (API Server) -> Data Tier (PostgreSQL).",
              },
            ],
            mcqs: [
              {
                id: "sd-d2-q1",
                question: "Why are stateless application servers preferred for horizontal scaling?",
                options: [
                  "They don't use RAM",
                  "Any server can handle any request without sticky sessions",
                  "They don't need a database",
                  "They skip authentication",
                ],
                correctIndex: 1,
                explanation: "Stateless servers store session state externally (e.g. Redis/JWT), making scaling trivial.",
              },
              {
                id: "sd-d2-q2",
                question: "In 3-tier architecture, where does business logic live?",
                options: ["Client browser", "Application tier", "Database disk", "DNS resolver"],
                correctIndex: 1,
                explanation: "The middle Application tier executes business rules.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Separates UI from data and heavy computation, allowing centralized security, updates, and shared data across devices.",
              realWorldExamples: [
                "Web browser requesting a page from an Nginx/Node server",
                "Mobile banking app fetching account balance from bank APIs",
              ],
              architectureDiagram:
                "[Client (Web/Mobile)] --(HTTP Request)--> [App Server (Logic)] --(SQL)--> [Database]\n[Client (Web/Mobile)] <--(JSON Response)-- [App Server (Logic)]",
              useCases: ["Web apps", "Mobile backends", "Enterprise SaaS"],
              advantages: ["Centralized security & data", "Easy to update server logic without reinstalling client"],
              disadvantages: ["Server can become a single point of failure without redundancy"],
              interviewQuestions: [
                {
                  question: "What is the difference between 2-tier and 3-tier architecture?",
                  answer: "2-tier connects client directly to DB; 3-tier adds an application server tier for security, logic, and scaling.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 3,
        sprintNumber: 1,
        title: "Networking Fundamentals",
        focusAreas: ["System Design Foundations"],
        topics: [
          {
            id: "sd-d3-networking-fundamentals",
            goalId: "system-design",
            dayNumber: 3,
            subject: "System Design Foundations",
            title: "Networking Fundamentals",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "Every distributed system runs over a network. Learn IP addresses, ports, packets, OSI/TCP-IP layers, routers, switches, and network latency.",
            subtopics: [
              "IP Addresses (IPv4/IPv6) & Ports",
              "OSI & TCP/IP Layers",
              "Routers, Switches & Firewalls",
              "LAN, WAN & VPC Basics",
            ],
            formulasOrRules: [
              "A socket = IP Address + Port Number (e.g., 192.168.1.1:443).",
            ],
            examples: [
              {
                title: "Packet Journey",
                problem: "How does data travel from your laptop to a cloud server?",
                solution: "Broken into packets -> routed via local router -> ISP hops -> destination IP & port.",
              },
            ],
            mcqs: [
              {
                id: "sd-d3-q1",
                question: "Which layer routes packets across different networks using IP addresses?",
                options: ["Physical", "Data Link", "Network", "Application"],
                correctIndex: 2,
                explanation: "Layer 3 (Network) routes IP packets.",
              },
              {
                id: "sd-d3-q2",
                question: "What does a port number identify?",
                options: [
                  "Physical cable",
                  "Specific application/process on a host",
                  "ISP provider",
                  "MAC address",
                ],
                correctIndex: 1,
                explanation: "Ports (0-65535) route traffic to the right process on a machine.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Network hops, packet loss, and bandwidth limits directly dictate system latency and reliability.",
              realWorldExamples: [
                "AWS VPC routing traffic between public load balancers and private DB subnets",
              ],
              architectureDiagram:
                "[Laptop] --> [Home Router] --> [ISP Backbone] --> [Cloud Firewall] --> [Server :443]",
              useCases: ["Cloud VPC design", "Debugging slow cross-region calls"],
              advantages: ["Standardized layered protocols let any hardware interoperate"],
              disadvantages: ["Network calls are orders of magnitude slower than memory access"],
              interviewQuestions: [
                {
                  question: "Why is a network call much slower than an in-memory read?",
                  answer: "Memory read takes ~100 nanoseconds; cross-datacenter network round-trip takes 1–100+ milliseconds.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 4,
        sprintNumber: 1,
        title: "HTTP, HTTPS and APIs",
        focusAreas: ["System Design Foundations"],
        topics: [
          {
            id: "sd-d4-http-https-apis",
            goalId: "system-design",
            dayNumber: 4,
            subject: "System Design Foundations",
            title: "HTTP, HTTPS and APIs",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "HTTP is the stateless text/binary protocol powering the web. HTTPS adds TLS encryption, and APIs expose structured endpoints (GET, POST, PUT, DELETE).",
            subtopics: [
              "HTTP Methods & Idempotency",
              "Status Codes (2xx, 3xx, 4xx, 5xx)",
              "HTTPS & TLS Handshake",
              "HTTP/1.1 vs HTTP/2 vs HTTP/3",
            ],
            formulasOrRules: [
              "GET, PUT, DELETE are idempotent; POST is generally not idempotent.",
            ],
            examples: [
              {
                title: "TLS Encryption",
                problem: "How does HTTPS protect passwords?",
                solution: "TLS handshake exchanges keys asymmetrically, then encrypts traffic with fast symmetric AES.",
              },
            ],
            mcqs: [
              {
                id: "sd-d4-q1",
                question: "Which HTTP status code means 'Too Many Requests' (rate limited)?",
                options: ["401", "403", "404", "429"],
                correctIndex: 3,
                explanation: "429 Too Many Requests is returned by rate limiters.",
              },
              {
                id: "sd-d4-q2",
                question: "Which HTTP/2 feature fixes HTTP/1.1 head-of-line blocking at the HTTP layer?",
                options: ["Multiplexing", "Cookies", "Plaintext headers", "Port 80"],
                correctIndex: 0,
                explanation: "HTTP/2 multiplexes multiple streams over a single TCP connection.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Every web app and microservice communicates via HTTP/HTTPS APIs; understanding methods, caching headers, and TLS is foundational.",
              realWorldExamples: [
                "Browser loading an e-commerce page over HTTPS (HTTP/2)",
                "Stripe payment API using idempotency keys on POST requests",
              ],
              architectureDiagram:
                "[Client] --1. TLS Handshake--> [Server :443]\n[Client] --2. GET /api/orders (Encrypted)--> [Server]",
              useCases: ["Public web APIs", "Internal service-to-service calls"],
              advantages: ["Universal support", "Built-in caching, compression, and TLS security"],
              disadvantages: ["Higher overhead than raw TCP/binary protocols for ultra-low-latency gaming"],
              interviewQuestions: [
                {
                  question: "How does HTTPS work during the initial connection?",
                  answer: "Client & server verify SSL certificate, agree on cipher suite, and establish a shared symmetric session key via asymmetric key exchange.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 5,
        sprintNumber: 1,
        title: "DNS, TCP, UDP and Communication Models",
        focusAreas: ["System Design Foundations"],
        topics: [
          {
            id: "sd-d5-dns-tcp-udp",
            goalId: "system-design",
            dayNumber: 5,
            subject: "System Design Foundations",
            title: "DNS, TCP, UDP and Communication Models",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "DNS translates human domain names into IP addresses. TCP guarantees reliable ordered delivery, UDP prioritizes speed, and communication models include Polling, Long Polling, SSE, and WebSockets.",
            subtopics: [
              "DNS Resolution Hierarchy & TTL Caching",
              "TCP (3-Way Handshake) vs UDP",
              "Short Polling vs Long Polling",
              "SSE vs WebSockets",
            ],
            formulasOrRules: [
              "TCP = reliable + ordered (web, DBs). UDP = fast + connectionless (video, gaming).",
            ],
            examples: [
              {
                title: "DNS Routing",
                problem: "How does DNS direct users to the nearest data center?",
                solution: "GeoDNS returns the IP of the closest regional load balancer.",
              },
            ],
            mcqs: [
              {
                id: "sd-d5-q1",
                question: "Which communication model pushes updates from server to client over a single persistent full-duplex connection?",
                options: ["Short Polling", "WebSockets", "DNS", "UDP"],
                correctIndex: 1,
                explanation: "WebSockets provide full-duplex bidirectional communication.",
              },
              {
                id: "sd-d5-q2",
                question: "Why does DNS use TTL (Time To Live)?",
                options: [
                  "To encrypt packets",
                  "To cache IP lookups and reduce load on DNS servers",
                  "To compress images",
                  "To replace TCP",
                ],
                correctIndex: 1,
                explanation: "TTL controls how long resolvers cache DNS records.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Choosing the wrong transport or communication model causes either laggy real-time UX or wasted server connections.",
              realWorldExamples: [
                "Zoom video calls using UDP",
                "Stock tickers using Server-Sent Events (SSE)",
                "Chat apps using WebSockets",
              ],
              architectureDiagram:
                "[Browser] --(1) DNS Lookup--> [DNS Resolver -> IP]\n[Browser] --(2) TCP SYN/ACK--> [Server]\n[Browser] <==(3) WebSocket/HTTP==> [Server]",
              useCases: ["Global traffic routing (DNS)", "Live dashboards (SSE)", "Chat/Gaming (WebSockets/UDP)"],
              advantages: ["DNS enables zero-downtime IP failover; TCP ensures no lost bytes"],
              disadvantages: ["DNS TTL propagation delays; TCP handshake adds 1 RTT latency"],
              interviewQuestions: [
                {
                  question: "Compare Short Polling, Long Polling, SSE, and WebSockets.",
                  answer: "Short polling asks repeatedly; Long polling holds request open until data arrives; SSE is server->client streaming over HTTP; WebSockets is full-duplex bidirectional.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Sprint 2 — Backend and Database Fundamentals",
    dayStart: 6,
    dayEnd: 10,
    focusSummary:
      "Compare Monoliths vs Microservices, design clean REST APIs, understand Database fundamentals, SQL vs NoSQL trade-offs, and Data Modeling.",
    days: [
      {
        dayNumber: 6,
        sprintNumber: 2,
        title: "Monolithic and Microservices Architecture",
        focusAreas: ["Backend & Databases"],
        topics: [
          {
            id: "sd-d6-monolith-microservices",
            goalId: "system-design",
            dayNumber: 6,
            subject: "Backend & Databases",
            title: "Monolithic and Microservices Architecture",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "A Monolith bundles all features into one deployable unit. Microservices split a system into small, independently deployable services organized by business domain.",
            subtopics: [
              "Monolith Structure & Benefits",
              "Microservices & Bounded Contexts",
              "API Gateway Pattern",
              "When to Migrate from Monolith to Microservices",
            ],
            formulasOrRules: [
              "Start with a modular monolith; split into microservices only when team size or scaling demands it.",
            ],
            examples: [
              {
                title: "E-Commerce Split",
                problem: "How would Amazon split a monolith?",
                solution: "Separate User Service, Catalog Service, Cart Service, Order Service, Payment Service.",
              },
            ],
            mcqs: [
              {
                id: "sd-d6-q1",
                question: "Main advantage of starting a new startup with a Monolith:",
                options: [
                  "Simpler development, debugging, and deployment",
                  "Requires Kubernetes from day 1",
                  "Zero database needed",
                  "Higher network latency",
                ],
                correctIndex: 0,
                explanation: "Monoliths avoid distributed systems complexity early on.",
              },
              {
                id: "sd-d6-q2",
                question: "In microservices, each service should ideally own:",
                options: [
                  "A shared single database table",
                  "Its own private database/schema",
                  "The frontend CSS",
                  "The user's browser",
                ],
                correctIndex: 1,
                explanation: "Database-per-service prevents tight coupling.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Helps you choose the right backend topology for team velocity, fault isolation, and independent scaling.",
              realWorldExamples: [
                "Shopify running a massive modular monolith",
                "Uber and Netflix running hundreds of microservices behind an API Gateway",
              ],
              architectureDiagram:
                "[Client] --> [API Gateway]\n                |--> [Auth Service] --> [Auth DB]\n                |--> [Order Service] --> [Order DB]\n                |--> [Payment Service] --> [Payment DB]",
              useCases: ["Large multi-team organizations", "Independent scaling of hot services"],
              advantages: ["Independent deployments, fault isolation, tech-stack flexibility"],
              disadvantages: ["Network latency, distributed tracing, eventual consistency challenges"],
              interviewQuestions: [
                {
                  question: "What is the role of an API Gateway in Microservices?",
                  answer: "Single entry point handling routing, authentication, rate limiting, SSL termination, and request aggregation.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 7,
        sprintNumber: 2,
        title: "REST APIs and API Design",
        focusAreas: ["Backend & Databases"],
        topics: [
          {
            id: "sd-d7-rest-api-design",
            goalId: "system-design",
            dayNumber: 7,
            subject: "Backend & Databases",
            title: "REST APIs and API Design",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "REST uses resource-oriented URLs, standard HTTP verbs, stateless requests, pagination, versioning, and consistent error responses.",
            subtopics: [
              "Resource Naming (/users/{id}/orders)",
              "Pagination (Offset vs Cursor)",
              "API Versioning & Rate Limit Headers",
              "REST vs GraphQL vs gRPC",
            ],
            formulasOrRules: [
              "Use Cursor-based pagination for large/real-time feeds; Offset pagination breaks when new items arrive.",
            ],
            examples: [
              {
                title: "Clean Endpoint",
                problem: "Design endpoint to fetch page 2 of a user's orders.",
                solution: "`GET /api/v1/users/42/orders?cursor=abc&limit=20`",
              },
            ],
            mcqs: [
              {
                id: "sd-d7-q1",
                question: "Which pagination avoids duplicate/skipped items when new rows are inserted?",
                options: ["OFFSET/LIMIT", "Cursor-based pagination", "Page number only", "No pagination"],
                correctIndex: 1,
                explanation: "Cursor pagination anchors to a unique ID/timestamp.",
              },
              {
                id: "sd-d7-q2",
                question: "Which protocol uses Protocol Buffers over HTTP/2 for high-performance internal RPC?",
                options: ["REST", "SOAP", "gRPC", "GraphQL"],
                correctIndex: 2,
                explanation: "gRPC uses binary Protobuf over HTTP/2.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Clean API contracts allow frontend, mobile, and backend teams to evolve independently without breaking clients.",
              realWorldExamples: [
                "GitHub REST & GraphQL APIs",
                "Stripe API with versioned endpoints and idempotency keys",
              ],
              architectureDiagram:
                "[Client] --GET /v1/posts?cursor=100&limit=20--> [API Server] --> { data: [...], nextCursor: 120 }",
              useCases: ["Public developer APIs", "Mobile/Web backends", "Internal gRPC services"],
              advantages: ["Stateless, cacheable, intuitive resource model"],
              disadvantages: ["Over-fetching / under-fetching in complex nested UIs (where GraphQL shines)"],
              interviewQuestions: [
                {
                  question: "When would you choose gRPC over REST?",
                  answer: "For internal microservice-to-microservice calls needing low latency, strict schemas, and streaming.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 8,
        sprintNumber: 2,
        title: "Database Fundamentals",
        focusAreas: ["Backend & Databases"],
        topics: [
          {
            id: "sd-d8-database-fundamentals",
            goalId: "system-design",
            dayNumber: 8,
            subject: "Backend & Databases",
            title: "Database Fundamentals",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "How databases store data on disk/memory, ACID transactions, Write-Ahead Logs (WAL), connection pooling, and primary/foreign keys.",
            subtopics: [
              "ACID Transactions",
              "Write-Ahead Logging (WAL)",
              "Connection Pooling",
              "OLTP vs OLAP",
            ],
            formulasOrRules: [
              "Use OLTP (Postgres/MySQL) for user transactions; OLAP (BigQuery/Snowflake) for analytics.",
            ],
            examples: [
              {
                title: "Connection Pool",
                problem: "Why use PgBouncer / HikariCP?",
                solution: "Reuses open DB connections instead of paying TCP + auth handshake cost per query.",
              },
            ],
            mcqs: [
              {
                id: "sd-d8-q1",
                question: "Which system is optimized for fast row-level inserts and updates?",
                options: ["OLAP", "OLTP", "Data Lake", "CDN"],
                correctIndex: 1,
                explanation: "OLTP handles high-concurrency transactional workloads.",
              },
              {
                id: "sd-d8-q2",
                question: "What does Write-Ahead Logging (WAL) guarantee?",
                options: [
                  "Durability & crash recovery",
                  "Zero disk usage",
                  "Automatic sharding",
                  "No indexes needed",
                ],
                correctIndex: 0,
                explanation: "WAL records changes before applying them to data pages.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Databases are the heart of stateful applications; poor DB choices cause data loss or severe bottlenecks.",
              realWorldExamples: [
                "PostgreSQL storing financial ledger entries with strict ACID",
              ],
              architectureDiagram:
                "[App Servers] --> [Connection Pool] --> [DB Engine] --> [WAL Log + B-Tree Disk Pages]",
              useCases: ["User accounts", "Financial transactions", "Inventory tracking"],
              advantages: ["Persistent, crash-safe, concurrent data access"],
              disadvantages: ["Single DB node has vertical CPU/IOPS limits"],
              interviewQuestions: [
                {
                  question: "Explain OLTP vs OLAP.",
                  answer: "OLTP = row-oriented, fast short transactions (e.g. checkout). OLAP = column-oriented, heavy analytical aggregations.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 9,
        sprintNumber: 2,
        title: "SQL vs NoSQL Databases",
        focusAreas: ["Backend & Databases"],
        topics: [
          {
            id: "sd-d9-sql-vs-nosql",
            goalId: "system-design",
            dayNumber: 9,
            subject: "Backend & Databases",
            title: "SQL vs NoSQL Databases",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "Compare relational SQL databases (PostgreSQL, MySQL) with NoSQL families: Document (MongoDB), Key-Value (Redis/DynamoDB), Wide-Column (Cassandra), and Graph (Neo4j).",
            subtopics: [
              "Relational (SQL) Strengths",
              "4 NoSQL Types (Doc, KV, Wide-Column, Graph)",
              "Schema Flexibility vs Strict Integrity",
              "Choosing the Right DB",
            ],
            formulasOrRules: [
              "Default to SQL when relationships and ACID transactions matter; use NoSQL for massive write scale or flexible schemas.",
            ],
            examples: [
              {
                title: "DB Selection",
                problem: "Which DB for banking vs social media graph vs session cache?",
                solution: "Banking -> SQL; Social Graph -> Neo4j; Session Cache -> Redis (KV).",
              },
            ],
            mcqs: [
              {
                id: "sd-d9-q1",
                question: "Which NoSQL database type is Cassandra?",
                options: ["Document", "Wide-Column Store", "Graph", "Relational"],
                correctIndex: 1,
                explanation: "Cassandra is a distributed wide-column store optimized for high write throughput.",
              },
              {
                id: "sd-d9-q2",
                question: "When is SQL strongly preferred over NoSQL?",
                options: [
                  "Complex multi-table joins and strict ACID transactions",
                  "Storing unstructured raw logs",
                  "Simple ephemeral cache",
                  "Sensor time-series only",
                ],
                correctIndex: 0,
                explanation: "SQL excels at relational joins and ACID guarantees.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Interviewers always ask 'Why did you pick SQL or NoSQL here?'—knowing the trade-offs is mandatory.",
              realWorldExamples: [
                "Discord using Cassandra/ScyllaDB for trillions of chat messages",
                "Uber using PostgreSQL/MySQL for trip & billing records",
              ],
              architectureDiagram:
                "[Structured/ACID] -> PostgreSQL / MySQL\n[Key-Value/Cache] -> Redis / DynamoDB\n[Flexible Docs]   -> MongoDB\n[High Write Logs] -> Cassandra",
              useCases: ["Polyglot persistence in large systems"],
              advantages: ["Right tool for each access pattern"],
              disadvantages: ["Running multiple DB engines increases operational overhead"],
              interviewQuestions: [
                {
                  question: "Can NoSQL databases support ACID transactions?",
                  answer: "Yes, modern ones like MongoDB and DynamoDB support multi-document transactions, though often with higher latency than SQL.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 10,
        sprintNumber: 2,
        title: "Database Design and Data Modeling",
        focusAreas: ["Backend & Databases"],
        topics: [
          {
            id: "sd-d10-database-design-modeling",
            goalId: "system-design",
            dayNumber: 10,
            subject: "Backend & Databases",
            title: "Database Design and Data Modeling",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Design entities, 1:1 / 1:N / M:N relationships, normalization (avoid redundancy) vs denormalization (optimize read speed).",
            subtopics: [
              "1:1, 1:N, and M:N Relationships",
              "Normalization vs Denormalization",
              "UUIDs vs Auto-Increment IDs",
              "Soft Deletes & Audit Columns",
            ],
            formulasOrRules: [
              "Normalize for write integrity; denormalize selectively when read JOINs become a bottleneck.",
            ],
            examples: [
              {
                title: "M:N Schema",
                problem: "Model Students enrolling in Courses.",
                solution: "`students`, `courses`, and `enrollments(student_id, course_id, enrolled_at)`.",
              },
            ],
            mcqs: [
              {
                id: "sd-d10-q1",
                question: "Why might a high-read system intentionally denormalize a table?",
                options: [
                  "To slow down reads",
                  "To avoid expensive multi-table JOINs at read time",
                  "To eliminate primary keys",
                  "To increase disk fragmentation",
                ],
                correctIndex: 1,
                explanation: "Denormalization trades extra storage/write complexity for faster reads.",
              },
              {
                id: "sd-d10-q2",
                question: "Advantage of Snowflake/UUIDv7 IDs over sequential auto-increment IDs in distributed systems:",
                options: [
                  "Smaller than 1 byte",
                  "Can be generated independently across shards without coordination",
                  "Never need indexing",
                  "Only work in SQLite",
                ],
                correctIndex: 1,
                explanation: "Distributed IDs avoid a single central ID bottleneck.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Good data modeling makes queries fast and code clean; bad schemas cause painful migrations and slow JOINs.",
              realWorldExamples: [
                "Instagram storing `like_count` directly on the `posts` table (denormalized) instead of running `COUNT(*)` on every feed load",
              ],
              architectureDiagram:
                "[users] 1---N [orders] N---M [products]\n                  |\n            [order_items]",
              useCases: ["Designing schemas for e-commerce, social feeds, and SaaS apps"],
              advantages: ["Predictable query patterns and clean constraints"],
              disadvantages: ["Denormalized copies can drift out of sync if updates fail"],
              interviewQuestions: [
                {
                  question: "When should you denormalize data?",
                  answer: "When read-to-write ratio is very high and JOINs across millions of rows hurt p99 latency.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Sprint 3 — Scalability and Performance",
    dayStart: 11,
    dayEnd: 15,
    focusSummary:
      "Learn how systems handle massive traffic growth via Vertical vs Horizontal Scaling, Load Balancing, Caching Strategies, and CDNs.",
    days: [
      {
        dayNumber: 11,
        sprintNumber: 3,
        title: "Scalability Fundamentals",
        focusAreas: ["Scalability & Performance"],
        topics: [
          {
            id: "sd-d11-scalability-fundamentals",
            goalId: "system-design",
            dayNumber: 11,
            subject: "Scalability & Performance",
            title: "Scalability Fundamentals",
            difficulty: "Easy",
            estimatedMinutes: 60,
            explanation:
              "Scalability is a system's ability to handle growing load (users, data, QPS) by adding resources without degrading latency.",
            subtopics: [
              "Load Metrics (QPS, DAU, MAU, Storage)",
              "Read-Heavy vs Write-Heavy Systems",
              "Latency Percentiles (p50, p95, p99)",
              "Identifying Bottlenecks",
            ],
            formulasOrRules: [
              "Measure tail latency (p99), not just average latency—averages hide slow outliers.",
            ],
            examples: [
              {
                title: "Read vs Write Ratio",
                problem: "Twitter/X feed vs IoT sensor ingestion?",
                solution: "Twitter is ~100:1 read-heavy (cache heavily); IoT is write-heavy (use queues & Cassandra).",
              },
            ],
            mcqs: [
              {
                id: "sd-d11-q1",
                question: "What does p99 latency = 150ms mean?",
                options: [
                  "Average is 150ms",
                  "99% of requests complete in <= 150ms",
                  "1% of requests succeed",
                  "99% of servers are up",
                ],
                correctIndex: 1,
                explanation: "p99 represents the 99th percentile latency.",
              },
              {
                id: "sd-d11-q2",
                question: "Which bottleneck usually appears first as traffic grows?",
                options: ["CSS file size", "Database I/O and connections", "Keyboard speed", "DNS port"],
                correctIndex: 1,
                explanation: "Stateful DB nodes are harder to scale than stateless app servers.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Understanding load profiles lets you apply the right scaling tool (cache for reads, queue/sharding for writes).",
              realWorldExamples: [
                "Ticketmaster handling sudden 100× traffic spikes during concert drops",
              ],
              architectureDiagram:
                "[Traffic Spike] -> [Bottleneck Check: CPU? RAM? Network? DB IOPS?] -> [Scale Targeted Layer]",
              useCases: ["Capacity planning", "Performance tuning"],
              advantages: ["Prevents outages under growth"],
              disadvantages: ["Scaling adds infrastructure cost and architectural complexity"],
              interviewQuestions: [
                {
                  question: "Why do we care about p99 latency instead of mean latency?",
                  answer: "If 1% of requests take 5 seconds, 10,000 users out of 1M have a terrible experience even if the average is 50ms.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 12,
        sprintNumber: 3,
        title: "Vertical and Horizontal Scaling",
        focusAreas: ["Scalability & Performance"],
        topics: [
          {
            id: "sd-d12-vertical-horizontal-scaling",
            goalId: "system-design",
            dayNumber: 12,
            subject: "Scalability & Performance",
            title: "Vertical and Horizontal Scaling",
            difficulty: "Easy",
            estimatedMinutes: 55,
            explanation:
              "Vertical Scaling (Scale Up) upgrades a single machine's CPU/RAM. Horizontal Scaling (Scale Out) adds more machines behind a load balancer.",
            subtopics: [
              "Scale Up (Vertical) Pros & Limits",
              "Scale Out (Horizontal) & Auto-Scaling",
              "Stateless Requirement for Horizontal Scaling",
            ],
            formulasOrRules: [
              "Vertical scaling hits a hardware ceiling and has a single point of failure; horizontal scaling scales practically infinitely.",
            ],
            examples: [
              {
                title: "Auto-Scaling Group",
                problem: "Traffic doubles at 8 PM daily.",
                solution: "Add EC2/container instances automatically when CPU > 70%.",
              },
            ],
            mcqs: [
              {
                id: "sd-d12-q1",
                question: "Major limitation of Vertical Scaling:",
                options: [
                  "Requires a load balancer",
                  "Hardware ceiling & single point of failure",
                  "Data inconsistency across 100 nodes",
                  "Requires sharding",
                ],
                correctIndex: 1,
                explanation: "You cannot infinitely upgrade one machine, and if it fails, everything is down.",
              },
              {
                id: "sd-d12-q2",
                question: "Which is easier to scale horizontally?",
                options: [
                  "Stateless web servers",
                  "Single-node ACID database with heavy joins",
                  "Local file storage on one disk",
                  "In-memory session store",
                ],
                correctIndex: 0,
                explanation: "Stateless servers can be cloned behind a load balancer immediately.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Knowing when to scale up (simple, fast) vs out (resilient, elastic) saves money and prevents downtime.",
              realWorldExamples: [
                "StackOverflow famously scaling vertically on powerful SQL servers before adding replicas",
                "Netflix scaling horizontally across thousands of cloud instances",
              ],
              architectureDiagram:
                "Vertical:   [Small Server] ===> [Giant 128-Core Server]\nHorizontal: [Server 1] + [Server 2] + [Server 3] behind [Load Balancer]",
              useCases: ["Web tier auto-scaling", "Database upgrades"],
              advantages: ["Horizontal gives high availability and elastic cost"],
              disadvantages: ["Horizontal requires load balancing and externalized state"],
              interviewQuestions: [
                {
                  question: "Compare Vertical vs Horizontal scaling.",
                  answer: "Vertical = bigger machine (simpler, no code changes, hardware limit, SPOF). Horizontal = more machines (resilient, elastic, requires stateless design).",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 13,
        sprintNumber: 3,
        title: "Load Balancing",
        focusAreas: ["Scalability & Performance"],
        topics: [
          {
            id: "sd-d13-load-balancing",
            goalId: "system-design",
            dayNumber: 13,
            subject: "Scalability & Performance",
            title: "Load Balancing",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "A Load Balancer distributes incoming traffic across healthy backend servers using algorithms like Round Robin, Least Connections, or Consistent Hashing.",
            subtopics: [
              "L4 (Transport) vs L7 (Application) Load Balancers",
              "Algorithms: Round Robin, Least Connections, IP Hash",
              "Health Checks & Active-Passive LB Failover",
            ],
            formulasOrRules: [
              "Use L7 LB when you need URL-path routing or SSL termination; L4 LB for ultra-fast packet forwarding.",
            ],
            examples: [
              {
                title: "Path Routing",
                problem: "Route `/api/*` to API cluster and `/static/*` to web cluster.",
                solution: "Use an L7 Load Balancer (ALB / Nginx / Envoy).",
              },
            ],
            mcqs: [
              {
                id: "sd-d13-q1",
                question: "Which algorithm is best when request processing times vary widely?",
                options: ["Round Robin", "Least Connections", "Random", "Static IP"],
                correctIndex: 1,
                explanation: "Least Connections sends new requests to the server with fewest active connections.",
              },
              {
                id: "sd-d13-q2",
                question: "How does a Load Balancer avoid sending traffic to a crashed server?",
                options: ["DNS TTL", "Periodic Health Checks (heartbeat)", "Caching", "Sharding"],
                correctIndex: 1,
                explanation: "Health checks remove unhealthy instances from the pool automatically.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Prevents any single server from overloading and enables zero-downtime deployments and failover.",
              realWorldExamples: [
                "AWS ALB / NLB, Cloudflare, Nginx, HAProxy",
              ],
              architectureDiagram:
                "[Clients] --> [Load Balancer (Health Checks)] --> [Server A]\n                                              --> [Server B]\n                                              --> [Server C]",
              useCases: ["Web server clusters", "Microservice internal routing"],
              advantages: ["High availability, SSL termination, smooth rolling deployments"],
              disadvantages: ["LB itself needs redundancy (active-passive/active-active) to avoid SPOF"],
              interviewQuestions: [
                {
                  question: "What is the difference between L4 and L7 Load Balancing?",
                  answer: "L4 routes on IP/Port (TCP/UDP) without inspecting payload; L7 inspects HTTP headers, URLs, and cookies.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 14,
        sprintNumber: 3,
        title: "Caching Strategies",
        focusAreas: ["Scalability & Performance"],
        topics: [
          {
            id: "sd-d14-caching-strategies",
            goalId: "system-design",
            dayNumber: 14,
            subject: "Scalability & Performance",
            title: "Caching Strategies",
            difficulty: "Medium",
            estimatedMinutes: 70,
            explanation:
              "Caching stores hot data in fast RAM (like Redis) to cut database load and drop latency from milliseconds to sub-millisecond.",
            subtopics: [
              "Cache-Aside (Lazy Loading)",
              "Write-Through vs Write-Back",
              "Eviction Policies (LRU, LFU, TTL)",
              "Cache Stampede & Penetration",
            ],
            formulasOrRules: [
              "Cache-Aside is the most common pattern: check cache -> on miss, read DB -> populate cache -> return.",
            ],
            examples: [
              {
                title: "LRU Eviction",
                problem: "Cache is full. Which key is evicted under LRU?",
                solution: "The Least Recently Used key.",
              },
            ],
            mcqs: [
              {
                id: "sd-d14-q1",
                question: "Which caching strategy risks data loss if the cache crashes before flushing?",
                options: ["Write-Through", "Write-Back (Write-Behind)", "Cache-Aside", "Read-Through"],
                correctIndex: 1,
                explanation: "Write-Back writes to cache first and flushes to DB asynchronously.",
              },
              {
                id: "sd-d14-q2",
                question: "How do you prevent 'Cache Penetration' (repeated queries for non-existent keys)?",
                options: [
                  "Remove the cache",
                  "Cache null/empty results with short TTL or use a Bloom Filter",
                  "Increase DB size",
                  "Use Round Robin",
                ],
                correctIndex: 1,
                explanation: "Bloom filters or null-caching block invalid key lookups from hitting the DB.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "RAM is ~100× faster than SSDs; caching absorbs 80-95% of read traffic in read-heavy apps.",
              realWorldExamples: [
                "Redis caching user profiles, trending feeds, and leaderboards",
              ],
              architectureDiagram:
                "[App] --1. Get key--> [Redis Cache] (Hit -> Return)\n  | (Miss)\n  v\n[Database] --2. Fetch & Set Cache--> [Redis]",
              useCases: ["User sessions", "Hot product pages", "API rate limit counters"],
              advantages: ["Sub-ms read latency, huge DB load reduction"],
              disadvantages: ["Stale data risk, cache invalidation complexity"],
              interviewQuestions: [
                {
                  question: "Compare Write-Through vs Write-Back caching.",
                  answer: "Write-Through updates cache and DB synchronously (consistent, slower writes). Write-Back updates cache only and syncs DB later (fast writes, risk of data loss).",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 15,
        sprintNumber: 3,
        title: "CDN and Content Delivery",
        focusAreas: ["Scalability & Performance"],
        topics: [
          {
            id: "sd-d15-cdn-content-delivery",
            goalId: "system-design",
            dayNumber: 15,
            subject: "Scalability & Performance",
            title: "CDN and Content Delivery",
            difficulty: "Easy",
            estimatedMinutes: 55,
            explanation:
              "A Content Delivery Network (CDN) caches static assets (images, videos, JS/CSS) at edge servers geographically close to users.",
            subtopics: [
              "Edge PoPs vs Origin Server",
              "Push CDN vs Pull CDN",
              "Cache-Control Headers & Cache Invalidation",
            ],
            formulasOrRules: [
              "Use Pull CDN for general web traffic; Push CDN for large, rarely changing media libraries.",
            ],
            examples: [
              {
                title: "Global Video/Image Load",
                problem: "User in Tokyo loads an image hosted in Virginia.",
                solution: "Cloudflare Tokyo Edge PoP serves the cached image in ~15ms instead of ~200ms.",
              },
            ],
            mcqs: [
              {
                id: "sd-d15-q1",
                question: "In a Pull CDN, what happens on the first request for an uncached image?",
                options: [
                  "Returns 404 forever",
                  "Edge fetches from Origin, caches it, and serves the user",
                  "User uploads the file",
                  "Origin deletes the file",
                ],
                correctIndex: 1,
                explanation: "Pull CDN fetches on demand from Origin on cache miss.",
              },
              {
                id: "sd-d15-q2",
                question: "How do you immediately serve updated JS/CSS despite long CDN TTLs?",
                options: [
                  "Restart user browsers",
                  "Cache-busting with content-hashed filenames (e.g., app.a1b2c.js)",
                  "Disable HTTPS",
                  "Remove DNS",
                ],
                correctIndex: 1,
                explanation: "Content-hashed filenames create a new URL on every change.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Speed of light limits cross-continent latency; CDNs bring content physically closer to users and offload 90%+ of static bandwidth.",
              realWorldExamples: [
                "Cloudflare, AWS CloudFront, Akamai, Netflix Open Connect",
              ],
              architectureDiagram:
                "[User (India)] --> [Mumbai Edge PoP (Cache Hit: 15ms)]\n                       | (Cache Miss)\n                       v\n                [Origin S3 / Server (US)]",
              useCases: ["Images, videos, JS/CSS bundles", "DDoS protection at edge"],
              advantages: ["Lower global latency, reduced origin bandwidth cost, DDoS mitigation"],
              disadvantages: ["Cache invalidation delay; extra cost for high egress"],
              interviewQuestions: [
                {
                  question: "Push CDN vs Pull CDN—when to use each?",
                  answer: "Pull CDN fetches automatically on miss (best for dynamic sites). Push CDN requires manual upload to edge (best for large static files with low update frequency).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Sprint 4 — Database Scaling and Distributed Systems",
    dayStart: 16,
    dayEnd: 20,
    focusSummary:
      "Scale databases using Indexing, Replication, and Sharding, and master Distributed Systems fundamentals: Consistency, Availability, and CAP Theorem.",
    days: [
      {
        dayNumber: 16,
        sprintNumber: 4,
        title: "Database Indexing and Query Optimization",
        focusAreas: ["Distributed Systems"],
        topics: [
          {
            id: "sd-d16-db-indexing",
            goalId: "system-design",
            dayNumber: 16,
            subject: "Distributed Systems",
            title: "Database Indexing and Query Optimization",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Indexes (B+Tree, Hash, Inverted) let databases locate rows in O(log N) instead of full-table O(N) scans, while EXPLAIN plans diagnose slow queries.",
            subtopics: [
              "B+Tree vs Hash vs Inverted Index",
              "Composite Indexes (Leftmost Prefix Rule)",
              "Clustered vs Non-Clustered Index",
              "Read Speed vs Write Overhead",
            ],
            formulasOrRules: [
              "Composite index on (A, B, C) speeds up queries on (A), (A,B), and (A,B,C), NOT (B) alone.",
            ],
            examples: [
              {
                title: "Full-Text Search",
                problem: "Why is `LIKE '%phone%'` slow on B-Tree?",
                solution: "Leading wildcard breaks prefix ordering; use an Inverted Index (Elasticsearch/GIN).",
              },
            ],
            mcqs: [
              {
                id: "sd-d16-q1",
                question: "Trade-off of adding too many indexes on a write-heavy table:",
                options: [
                  "Reads get slower",
                  "INSERT/UPDATE/DELETE get slower and storage grows",
                  "Primary key breaks",
                  "SQL syntax changes",
                ],
                correctIndex: 1,
                explanation: "Every write must update all indexes on the table.",
              },
              {
                id: "sd-d16-q2",
                question: "Which index structure is best for range queries (`WHERE age BETWEEN 20 AND 30`)?",
                options: ["Hash Index", "B+Tree Index", "Bitmap only", "Stack"],
                correctIndex: 1,
                explanation: "B+Trees link leaf nodes in sorted order for fast range scans.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "A missing index turns a 2ms query into a 10-second full table scan under millions of rows.",
              realWorldExamples: [
                "PostgreSQL B-Tree indexes on `user_id` and `created_at`",
                "Elasticsearch inverted indexes for product search",
              ],
              architectureDiagram:
                "[Query WHERE email='a@b.com'] --> [B+Tree Root -> Branch -> Leaf] --> [Direct Row Pointer]",
              useCases: ["User lookup by email", "Sorted feed pagination", "Full-text search"],
              advantages: ["100×–1000× faster reads"],
              disadvantages: ["Slower writes and extra RAM/disk usage"],
              interviewQuestions: [
                {
                  question: "How do you debug a slow SQL query?",
                  answer: "Run EXPLAIN ANALYZE, look for Seq Scan on large tables, add targeted/composite indexes, avoid SELECT *, and paginate.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 17,
        sprintNumber: 4,
        title: "Database Replication",
        focusAreas: ["Distributed Systems"],
        topics: [
          {
            id: "sd-d17-db-replication",
            goalId: "system-design",
            dayNumber: 17,
            subject: "Distributed Systems",
            title: "Database Replication",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "Replication copies data across multiple DB nodes to scale reads, provide high availability, and survive node failures.",
            subtopics: [
              "Primary-Replica (Leader-Follower)",
              "Synchronous vs Asynchronous Replication",
              "Replication Lag & Read-Your-Writes",
              "Multi-Leader & Leaderless Replication",
            ],
            formulasOrRules: [
              "All writes go to Primary; reads scale out across Read Replicas.",
            ],
            examples: [
              {
                title: "Replication Lag",
                problem: "User updates profile, refreshes, and sees old name.",
                solution: "Read-your-own-writes from Primary for 5 seconds after update.",
              },
            ],
            mcqs: [
              {
                id: "sd-d17-q1",
                question: "Main advantage of Asynchronous over Synchronous replication:",
                options: [
                  "Zero replication lag",
                  "Lower write latency (Primary doesn't wait for replicas)",
                  "Zero data loss on Primary crash",
                  "No network needed",
                ],
                correctIndex: 1,
                explanation: "Async commits immediately on Primary.",
              },
              {
                id: "sd-d17-q2",
                question: "Primary-Replica replication primarily scales:",
                options: ["Writes", "Reads", "CSS", "DNS"],
                correctIndex: 1,
                explanation: "Multiple replicas distribute read traffic.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "A single DB node is a single point of failure and cannot handle millions of reads per second.",
              realWorldExamples: [
                "AWS RDS Multi-AZ + Read Replicas",
              ],
              architectureDiagram:
                "[App Writes] --> [Primary DB] --(Async/Sync Log)--> [Read Replica 1]\n                                               --> [Read Replica 2] <-- [App Reads]",
              useCases: ["Read-heavy apps", "Disaster recovery & failover"],
              advantages: ["High availability, scaled read throughput, automated failover"],
              disadvantages: ["Replication lag (stale reads); write throughput still limited by single Primary"],
              interviewQuestions: [
                {
                  question: "How do you solve the 'Read-Your-Own-Writes' problem with async replicas?",
                  answer: "Route the user's own reads to the Primary for a short window after they perform a write.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 18,
        sprintNumber: 4,
        title: "Database Sharding and Partitioning",
        focusAreas: ["Distributed Systems"],
        topics: [
          {
            id: "sd-d18-db-sharding",
            goalId: "system-design",
            dayNumber: 18,
            subject: "Distributed Systems",
            title: "Database Sharding and Partitioning",
            difficulty: "Hard",
            estimatedMinutes: 70,
            explanation:
              "When one database can't hold all data or handle write traffic, split tables horizontally across multiple machines (Sharding) using a Shard Key.",
            subtopics: [
              "Vertical vs Horizontal Partitioning (Sharding)",
              "Shard Key Selection & Hotspots",
              "Consistent Hashing for Resharding",
              "Cross-Shard Joins Challenge",
            ],
            formulasOrRules: [
              "Pick a high-cardinality Shard Key aligned with your most frequent query (e.g., `user_id`).",
            ],
            examples: [
              {
                title: "Celebrity Hotspot",
                problem: "Sharding by `country` overloads the US shard.",
                solution: "Shard by `user_id` hash or Consistent Hashing.",
              },
            ],
            mcqs: [
              {
                id: "sd-d18-q1",
                question: "Why does Consistent Hashing help when adding a new shard?",
                options: [
                  "Eliminates all keys",
                  "Only ~1/N of keys need to move instead of reshuffling everything",
                  "Removes need for primary keys",
                  "Enables cross-shard foreign keys",
                ],
                correctIndex: 1,
                explanation: "Consistent hashing minimizes key movement on cluster resize.",
              },
              {
                id: "sd-d18-q2",
                question: "Which operation becomes hardest after horizontal sharding?",
                options: [
                  "Single-row lookup by shard key",
                  "Cross-shard JOINs and distributed transactions",
                  "Inserting a row",
                  "Deleting by primary key",
                ],
                correctIndex: 1,
                explanation: "Cross-shard JOINs require scatter-gather across network nodes.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Replication only scales reads; Sharding is required to scale writes and storage beyond one machine.",
              realWorldExamples: [
                "Instagram sharding user photos across thousands of PostgreSQL shards",
              ],
              architectureDiagram:
                "[App / Router] --hash(user_id)--> [Shard 1 (users 0-1M)]\n                                --> [Shard 2 (users 1M-2M)]\n                                --> [Shard 3 (users 2M-3M)]",
              useCases: ["Massive write-heavy tables", "Multi-terabyte datasets"],
              advantages: ["Near-infinite write and storage scalability"],
              disadvantages: ["No native cross-shard JOINs, complex resharding, operational overhead"],
              interviewQuestions: [
                {
                  question: "How do you prevent hotspot shards?",
                  answer: "Use a uniformly distributed shard key (like hashed user_id) and virtual nodes in Consistent Hashing.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 19,
        sprintNumber: 4,
        title: "Consistency and Availability",
        focusAreas: ["Distributed Systems"],
        topics: [
          {
            id: "sd-d19-consistency-availability",
            goalId: "system-design",
            dayNumber: 19,
            subject: "Distributed Systems",
            title: "Consistency and Availability",
            difficulty: "Medium",
            estimatedMinutes: 60,
            explanation:
              "Understand Strong Consistency, Eventual Consistency, Causal Consistency, and Quorum reads/writes (N, W, R).",
            subtopics: [
              "Strong vs Eventual Consistency",
              "Quorum Formula (W + R > N)",
              "Availability Nines (99.9% vs 99.999%)",
            ],
            formulasOrRules: [
              "Strong consistency via Quorum when W + R > N (overlap guaranteed).",
            ],
            examples: [
              {
                title: "99.99% Availability",
                problem: "Max allowed downtime per year for 'four nines'?",
                solution: "~52.6 minutes per year.",
              },
            ],
            mcqs: [
              {
                id: "sd-d19-q1",
                question: "With N=3 replicas, W=2, R=2, what consistency is achieved?",
                options: [
                  "Eventual only",
                  "Strong consistency (W + R > N)",
                  "No consistency",
                  "Read-only",
                ],
                correctIndex: 1,
                explanation: "2 + 2 = 4 > 3 guarantees read overlaps with latest write.",
              },
              {
                id: "sd-d19-q2",
                question: "Which system MUST use Strong Consistency?",
                options: [
                  "YouTube view counter",
                  "Bank account balance & seat booking",
                  "Social media like count",
                  "Analytics dashboard",
                ],
                correctIndex: 1,
                explanation: "Financial balances and inventory cannot tolerate double-spending.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "Distributed replicas cannot simultaneously be instantaneously consistent and always available during network failures.",
              realWorldExamples: [
                "DynamoDB offering selectable eventually-consistent vs strongly-consistent reads",
              ],
              architectureDiagram:
                "[Write W=2] --> [Node 1 ✓] [Node 2 ✓] [Node 3]\n[Read  R=2] --> [Node 1]   [Node 2 ✓] [Node 3 ✓]  (Overlap at Node 2!)",
              useCases: ["Tuning DynamoDB / Cassandra quorum settings"],
              advantages: ["Explicitly tunable latency vs correctness"],
              disadvantages: ["Higher W/R increases request latency"],
              interviewQuestions: [
                {
                  question: "Give an example where Eventual Consistency is fine vs where Strong Consistency is required.",
                  answer: "Fine: social media likes/view counts. Required: bank transfers, ticket seat reservations.",
                },
              ],
            },
          },
        ],
      },
      {
        dayNumber: 20,
        sprintNumber: 4,
        title: "CAP Theorem and Distributed Systems",
        focusAreas: ["Distributed Systems"],
        topics: [
          {
            id: "sd-d20-cap-theorem",
            goalId: "system-design",
            dayNumber: 20,
            subject: "Distributed Systems",
            title: "CAP Theorem and Distributed Systems",
            difficulty: "Medium",
            estimatedMinutes: 65,
            explanation:
              "CAP Theorem states a distributed data store can guarantee at most two of Consistency (C), Availability (A), and Partition Tolerance (P). Since network partitions (P) are inevitable, you choose CP or AP.",
            subtopics: [
              "C, A, P Definitions",
              "CP Systems (Banking, Zookeeper, HBase)",
              "AP Systems (Cassandra, DynamoDB)",
              "PACELC Extension",
            ],
            formulasOrRules: [
              "Network Partitions (P) always happen in real networks -> real choice is CP vs AP.",
            ],
            examples: [
              {
                title: "Partition Choice",
                problem: "Link between US and EU DB nodes drops. What do CP vs AP do?",
                solution: "CP rejects writes on minority side (stays consistent); AP accepts writes on both (resolves conflicts later).",
              },
            ],
            mcqs: [
              {
                id: "sd-d20-q1",
                question: "During a network partition in a distributed database, you must choose between:",
                options: [
                  "Consistency (CP) or Availability (AP)",
                  "SQL or HTML",
                  "RAM or CPU",
                  "HTTP or HTTPS",
                ],
                correctIndex: 0,
                explanation: "P is unavoidable in distributed networks.",
              },
              {
                id: "sd-d20-q2",
                question: "What does PACELC add to CAP?",
                options: [
                  "Considers Latency (L) vs Consistency (C) even when there is no partition (E)",
                  "Replaces DNS",
                  "Removes Availability",
                  "Only applies to single-node DBs",
                ],
                correctIndex: 0,
                explanation: "Else (no partition), trade-off is between Latency and Consistency.",
              },
            ],
            codingProblems: [],
            systemDesignDetails: {
              whyNeeded:
                "CAP is the foundational lens for every distributed database and storage decision in interviews.",
              realWorldExamples: [
                "Zookeeper / etcd (CP) for distributed locks",
                "Cassandra (AP) for always-writable activity feeds",
              ],
              architectureDiagram:
                "        [Network Partition (P)]\n           /                \\\n   [CP: Reject Stale]    [AP: Serve Available]\n   (Bank / Locks)        (Social Feeds / Cart)",
              useCases: ["Choosing distributed databases and consensus stores"],
              advantages: ["Clear mental model for failure behavior"],
              disadvantages: ["Oversimplifies normal-operation latency (addressed by PACELC)"],
              interviewQuestions: [
                {
                  question: "Why can't a distributed system be CA?",
                  answer: "Networks are unreliable and partitions (P) will happen; without P, it's just a single-node system.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
];

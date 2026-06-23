const JOBS_DATA = [
  {
    id: "g-sde1",
    title: "Software Engineer I (SDE-1)",
    company: "Google",
    location: "Bangalore, India",
    type: "Full-time",
    workplace: "Hybrid",
    salary: "₹18,00,000 - ₹24,00,000 / year",
    posted: "2 days ago",
    logoBg: "linear-gradient(135deg, #4285F4, #EA4335)",
    logoChar: "G",
    description: "Google is looking for software engineers who bring fresh ideas from all areas, including information retrieval, large-scale system design, networking and data storage, security, artificial intelligence, natural language processing, UI design and mobile. As a software engineer, you will work on a specific project critical to Google’s needs.",
    requirements: [
      "Bachelor's degree in Computer Science, a related technical field, or equivalent practical experience.",
      "1-3 years of software development experience in one or more general-purpose programming languages (Java, C++, Python, JavaScript).",
      "Solid knowledge of data structures, algorithms, and software design principles.",
      "Experience with database systems, web applications, or cloud platforms is a plus."
    ],
    benefits: [
      "Competitive compensation package with equity options.",
      "Comprehensive medical, dental, and vision insurance.",
      "Free gourmet meals, snacks, and micro-kitchens.",
      "Workshops, training programs, and mentorship opportunities."
    ]
  },
  {
    id: "amz-sde",
    title: "Software Development Engineer (SDE-1)",
    company: "Amazon",
    location: "Hyderabad, India",
    type: "Full-time",
    workplace: "On-site",
    salary: "₹16,00,000 - ₹22,00,000 / year",
    posted: "Just now",
    logoBg: "linear-gradient(135deg, #FF9900, #146EB4)",
    logoChar: "A",
    description: "Amazon is seeking a Software Development Engineer to join our core retail systems team. You will participate in the design, development, implementation, testing, and documentation of large-scale distributed systems that power our global logistics and customer order routing.",
    requirements: [
      "Strong coding skills in Java, C++, or C#.",
      "Deep understanding of object-oriented design and distributed computing structures.",
      "Familiarity with REST APIs, AWS web services, or SQL databases.",
      "Strong debugging and performance profiling skills."
    ],
    benefits: [
      "Relocation support and sign-on bonuses.",
      "Health, life, and accident coverage.",
      "Employee discounts on Amazon.com and AWS credits.",
      "Generous paid time off and parental leave."
    ]
  },
  {
    id: "meta-da",
    title: "Data Engineer / Analyst",
    company: "Meta",
    location: "Remote (India)",
    type: "Full-time",
    workplace: "Remote",
    salary: "₹22,00,000 - ₹30,00,000 / year",
    posted: "3 days ago",
    logoBg: "linear-gradient(135deg, #0081FB, #00C6FF)",
    logoChar: "M",
    description: "We are seeking a Data Engineer to support products and infrastructure scaling. You will build robust data pipelines, design analytical metrics, and turn raw data into insights that shape the development of products used by billions worldwide.",
    requirements: [
      "Experience writing complex, highly optimized SQL queries.",
      "Strong scripting capability in Python, Scala, or R for data processing.",
      "Knowledge of big data stacks (Hadoop, Spark, Presto, Hive) and data modeling concepts.",
      "Ability to translate unstructured business problems into structural data specifications."
    ],
    benefits: [
      "Flexible working options and mental health support allowances.",
      "Generous health savings account and life benefits.",
      "Paid family leave and global wellness days.",
      "State-of-the-art home office setup allowance."
    ]
  },
  {
    id: "stripe-fe",
    title: "Frontend Developer (React / TS)",
    company: "Stripe",
    location: "Pune, India",
    type: "Full-time",
    workplace: "Hybrid",
    salary: "₹20,00,000 - ₹28,00,000 / year",
    posted: "1 week ago",
    logoBg: "linear-gradient(135deg, #635BFF, #80E9FF)",
    logoChar: "S",
    description: "Stripe builds financial infrastructure for the internet. We are looking for a Frontend Engineer to help us build beautiful, intuitive developer dashboards and onboarding experiences. You will design, build, and polish user interfaces that handle millions of payments daily.",
    requirements: [
      "Deep proficiency in JavaScript/TypeScript and React.",
      "A keen eye for design, typography, spacing, and smooth UI transitions.",
      "Experience with frontend testing frameworks and build tools (Webpack, Vite).",
      "Familiarity with styling architectures (CSS Modules, Tailwind, or styled-components)."
    ],
    benefits: [
      "Annual learning and development stipend.",
      "Comprehensive gym membership and wellness allowance.",
      "Top-tier laptop and workstation gear.",
      "Flexible schedule and unlimited vacation policy."
    ]
  },
  {
    id: "tcs-get",
    title: "Graduate Engineer Trainee (GET)",
    company: "TCS",
    location: "Mumbai, India",
    type: "Full-time",
    workplace: "On-site",
    salary: "₹3,60,000 - ₹7,00,000 / year",
    posted: "4 days ago",
    logoBg: "linear-gradient(135deg, #1b365d, #00bcd4)",
    logoChar: "T",
    description: "TCS is inviting applications from engineering graduates for the GET program. You will be trained in modern technology platforms (Cloud, SAP, Full Stack Development, Cyber Security) and deployed across our major client service groups.",
    requirements: [
      "B.E. / B.Tech / M.E. / M.Tech in CS/IT or allied branches with a minimum of 60% throughout academics.",
      "Basic understanding of programming languages (C, C++, Java, or Python).",
      "Strong analytical, logical, and communication skills.",
      "Willingness to work in shifts and relocate."
    ],
    benefits: [
      "Standard medical insurance and group accident benefits.",
      "Initial classroom and hands-on technology training academy.",
      "Performance-linked incentives and yearly bonuses.",
      "Structured career growth path with internal promotion examinations."
    ]
  }
];

const PREPARATION_DATA = {
  aptitude: [
    {
      id: "apt-1",
      topic: "Quantitative Aptitude - Percentages",
      question: "If 15% of 40 is 20% of a number, then what is the number?",
      options: ["20", "30", "40", "15"],
      correct: 1,
      explanation: "Let the number be x.\n15% of 40 = (15/100) * 40 = 6.\nNow, 20% of x = 6 => (20/100) * x = 6 => x = (6 * 100) / 20 = 30."
    },
    {
      id: "apt-2",
      topic: "Logical Reasoning - Blood Relations",
      question: "Pointing to a photograph, a man said, 'I have no brother or sister but that man's father is my father's son.' Whose photograph was it?",
      options: ["His own photograph", "His father's photograph", "His son's photograph", "His nephew's photograph"],
      correct: 2,
      explanation: "Since the speaker has no brother or sister, 'my father's son' must be the speaker himself. So, the statement simplifies to: 'that man's father is ME (the speaker)'. Thus, the photograph is of the man's son."
    },
    {
      id: "apt-3",
      topic: "Quantitative Aptitude - Time & Work",
      question: "A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, then what fraction of the work is left?",
      options: ["1/4", "1/10", "7/15", "8/15"],
      correct: 3,
      explanation: "A's 1-day work = 1/15, B's 1-day work = 1/20.\nCombined 1-day work = 1/15 + 1/20 = (4 + 3)/60 = 7/60.\nWork done in 4 days = 4 * (7/60) = 7/15.\nRemaining work = 1 - 7/15 = 8/15."
    },
    {
      id: "apt-4",
      topic: "Verbal Ability - Synonyms",
      question: "Choose the word which is most nearly similar in meaning to: 'ADVERSITY'",
      options: ["Crisis", "Misfortune", "Failure", "Helplessness"],
      correct: 1,
      explanation: "Adversity refers to a state or instance of serious or continued difficulty or misfortune. Therefore, 'Misfortune' is the closest synonym."
    }
  ],
  technical: [
    {
      id: "tech-1",
      topic: "Operating Systems",
      question: "Which of the following scheduling algorithms can result in starvation?",
      options: ["First In First Out (FIFO)", "Round Robin", "Shortest Job First (SJF)", "Priority Scheduling"],
      correct: 2, // SJF and Priority both do, but let's give an explanation and check the options.
      // Wait, let's make it unambiguous: "Shortest Job First (SJF)" and "Priority" can both starve, let's rewrite options
      options: ["Round Robin", "First In First Out", "Shortest Job First (SJF)", "None of the above"],
      correct: 2,
      explanation: "Shortest Job First (SJF) schedules the process with the shortest execution time next. If new short processes keep arriving, longer processes will wait indefinitely (starvation)."
    },
    {
      id: "tech-2",
      topic: "Database Management Systems (DBMS)",
      question: "Which normal form deals with multi-valued dependencies?",
      options: ["1NF", "2NF", "3NF", "4NF"],
      correct: 3,
      explanation: "A relation schema R is in Fourth Normal Form (4NF) if, for every one of its non-trivial multi-valued dependencies X ->-> Y, X is a superkey."
    },
    {
      id: "tech-3",
      topic: "Computer Networks",
      question: "Which layer in the OSI model is responsible for routing packets across networks?",
      options: ["Data Link Layer", "Network Layer", "Transport Layer", "Physical Layer"],
      correct: 1,
      explanation: "The Network Layer is responsible for packet forwarding, routing through intermediate routers, and addressing (IPv4/IPv6)."
    },
    {
      id: "tech-4",
      topic: "System Design",
      question: "What is the primary purpose of a reverse proxy in web infrastructure?",
      options: ["To cache static files in the user's browser", "To route user requests to backend servers and act as a load balancer", "To secure database tables from SQL injection directly", "To speed up local DNS queries"],
      correct: 1,
      explanation: "A reverse proxy sits in front of web servers and forwards client requests to those web servers. It is commonly used for load balancing, caching content, and security filtering."
    }
  ],
  hr: [
    {
      id: "hr-1",
      question: "Tell me about yourself.",
      category: "Introduction",
      description: "This is usually the opening question of any interview. You should highlight your education, key projects/skills, work experience (if any), and wrap up by explaining why you are excited about the specific role.",
      tips: [
        "Keep it under 2 minutes.",
        "Focus on accomplishments and skills relevant to the job.",
        "Structure: Present (what you do now), Past (projects/education), Future (goals & fit for the role)."
      ]
    },
    {
      id: "hr-2",
      question: "Why should we hire you?",
      category: "Fit & Alignment",
      description: "Explain how your skillset aligns with the job requirements and what value you can add. Highlight your problem-solving attitude and unique strengths.",
      tips: [
        "Mention specific requirements from the job description and map them to your skills.",
        "Show enthusiasm for the company's domain and mission.",
        "Discuss your ability to work collaboratively and learn quickly."
      ]
    },
    {
      id: "hr-3",
      question: "Describe a challenging project you worked on and how you handled difficulties.",
      category: "Behavioral",
      description: "Interviews often evaluate your problem-solving capacity, grit, and communication. Use the STAR (Situation, Task, Action, Result) method to answer.",
      tips: [
        "Situation: Briefly describe the context and the problem.",
        "Task: Define what your specific responsibility/goal was.",
        "Action: Detail the steps you took to address the block, write about tools or collaborations.",
        "Result: Mention the outcome, quantitative results (if any), and what you learned."
      ]
    }
  ]
};

const COMPANIES_DATA = [
  {
    id: "co-google",
    name: "Google",
    tagline: "Organize the world's information and make it universally accessible and useful.",
    difficulty: "Hard",
    eligibility: "B.Tech/M.Tech/MCA/MS in CS or related fields. Minimum 7.5 CGPA / 75% in graduation. No active backlogs.",
    pattern: [
      { round: "Round 1: Online Assessment (OA)", details: "2-3 coding questions (medium/hard) on platforms like HackerEarth or internally. Duration: 60-90 mins." },
      { round: "Round 2: Technical Interview 1 (DSA)", details: "Focuses on core data structures, algorithms, space/time complexity optimization. Typically Trees, Graphs, or DP." },
      { round: "Round 3: Technical Interview 2 (DSA)", details: "Deeper algorithmic challenges, asking to scale the solution, deal with edge cases, and design APIs." },
      { round: "Round 4: Technical Interview 3 (System/DSA)", details: "For SDE-1, includes basic system design concepts and complex coding scenarios." },
      { round: "Round 5: Googlyness & Leadership", details: "Behavioral interview focused on cultural fit, collaboration, conflict resolution, and handling ambiguity." }
    ],
    syllabus: [
      "Advanced DSA (Graphs, Dynamic Programming, Segment Trees, Trie, Segment Tree)",
      "Object-Oriented Design & System Design fundamentals",
      "Time & Space complexity analysis to the microsecond level"
    ],
    tips: "Focus on writing clean, readable, compile-ready code on a Google Doc or whiteboard. Think aloud and interact with the interviewer. Do not jump to the optimal solution immediately; explain your thought process starting from brute force."
  },
  {
    id: "co-amazon",
    name: "Amazon",
    tagline: "Earth's most customer-centric company, pioneer in e-commerce and cloud computing.",
    difficulty: "Medium-Hard",
    eligibility: "B.Tech/M.Tech/MCA degree. 60% or 6.5 CGPA in graduation. No active backlogs.",
    pattern: [
      { round: "Round 1: Online Assessment (OA)", details: "2 coding questions (medium), debugging section, and Amazon Leadership Principles behavior questionnaire. Duration: 120 mins." },
      { round: "Round 2: Technical Interview (DSA & Coding)", details: "Problem-solving on Strings, Arrays, Linked List, Heap, and Stack. Deep tie-in with Leadership Principles." },
      { round: "Round 3: Technical Interview (DSA & System Design)", details: "Focuses on Object Oriented Design (parking lot, library management) and algorithmic questions on Graphs/Greedy." },
      { round: "Round 4: Bar Raiser", details: "Conducted by an independent evaluator. Heavy emphasis on cultural fit, adaptability, and Amazon Leadership Principles, along with a coding challenge." }
    ],
    syllabus: [
      "Data Structures: Trees, Graphs, HashMaps, Heaps, Stacks, Queues",
      "Algorithms: BFS/DFS, Greedy, Dynamic Programming (Standard Knapsack, Matrix Chain Multiplication)",
      "Low-Level Design (LLD) / Object-Oriented Design patterns"
    ],
    tips: "Memorize and internalize all 16 Leadership Principles. Every technical question will be evaluated under the lens of these principles (e.g., Ownership, Customer Obsession, Invent and Simplify). Prepare STAR-method stories illustrating these values."
  },
  {
    id: "co-tcs",
    name: "TCS (Ninja & Digital)",
    tagline: "A leading global IT services, consulting, and business solutions organization.",
    difficulty: "Medium",
    eligibility: "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc. Minimum 60% throughout (10th, 12th, UG/PG). Max 1 active backlog allowed at application.",
    pattern: [
      { round: "Round 1: TCS NQT (National Qualifier Test)", details: "APTITUDE (Numerical, Verbal, Reasoning) and CODING section (1 easy, 1 medium question). Duration: 180 mins." },
      { round: "Round 2: Technical Interview", details: "Discussion on resume projects, core subjects (DBMS, OS, OOPs), and simple coding (fibonacci, palindrome, sorting)." },
      { round: "Round 3: Managerial Interview", details: "Real-world scenario-based questions, team-work evaluation, and agile methodologies discussion." },
      { round: "Round 4: HR Interview", details: "Document verification, willingness to relocate, shifts preferences, and background checks." }
    ],
    syllabus: [
      "Quantitative Aptitude (Time & Work, Profit & Loss, Percentages, Numbers)",
      "Logical Reasoning (Syllogism, Data Sufficiency, Coding-Decoding)",
      "Basic Coding (Arrays, String manipulation, Recursion) and core SQL queries"
    ],
    tips: "Strong performance in the TCS NQT coding section can upgrade you from Ninja (₹3.6 LPA) to Digital (₹7.0 LPA) profile. Revise standard database join queries and OOPs basics like Inheritance, Polymorphism."
  }
];

const DSA_SHEET_DATA = [
  {
    id: "dsa-arrays",
    topic: "Arrays",
    problems: [
      {
        id: "arr-1",
        title: "Two Sum",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/two-sum/",
        problemStatement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
        starterCode: {
          javascript: `function twoSum(nums, target) {\n    // Write your code here\n    \n    return [];\n}`,
          python: `def twoSum(nums, target):\n    # Write your code here\n    \n    return []`,
          cpp: `#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your code here\n        \n        return {};\n    }\n};`,
          java: `import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        \n        return new int[0];\n    }\n}`
        },
        testCases: [
          { input: "nums = [2,7,11,15], target = 9", expected: "[0, 1]", runCodeArgs: [[2, 7, 11, 15], 9] },
          { input: "nums = [3,2,4], target = 6", expected: "[1, 2]", runCodeArgs: [[3, 2, 4], 6] }
        ]
      },
      {
        id: "arr-2",
        title: "Max Subarray Sum (Kadane's)",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/maximum-subarray/",
        problemStatement: "Given an integer array `nums`, find the subarray with the largest sum and return its sum.",
        starterCode: {
          javascript: `function maxSubArray(nums) {\n    // Write your code here\n    \n    return 0;\n}`,
          python: `def maxSubArray(nums):\n    # Write your code here\n    \n    return 0`,
          cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Write your code here\n        \n        return 0;\n    }\n};`,
          java: `class Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your code here\n        \n        return 0;\n    }\n}`
        },
        testCases: [
          { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", expected: "6", runCodeArgs: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]] },
          { input: "nums = [5,4,-1,7,8]", expected: "23", runCodeArgs: [[5, 4, -1, 7, 8]] }
        ]
      }
    ]
  },
  {
    id: "dsa-strings",
    topic: "Strings",
    problems: [
      {
        id: "str-1",
        title: "Valid Palindrome",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/valid-palindrome/",
        problemStatement: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
        starterCode: {
          javascript: `function isPalindrome(s) {\n    // Write your code here\n    \n    return false;\n}`,
          python: `def isPalindrome(s):\n    # Write your code here\n    \n    return False`,
          cpp: `#include <string>\n#include <cctype>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isPalindrome(string s) {\n        // Write your code here\n        \n        return false;\n    }\n};`,
          java: `class Solution {\n    public boolean isPalindrome(String s) {\n        // Write your code here\n        \n        return false;\n    }\n}`
        },
        testCases: [
          { input: 's = "A man, a plan, a canal: Panama"', expected: "true", runCodeArgs: ["A man, a plan, a canal: Panama"] },
          { input: 's = "race a car"', expected: "false", runCodeArgs: ["race a car"] }
        ]
      },
      {
        id: "str-2",
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        problemStatement: "Given a string `s`, find the length of the longest substring without repeating characters.",
        starterCode: {
          javascript: `function lengthOfLongestSubstring(s) {\n    // Write your code here\n    \n    return 0;\n}`,
          python: `def lengthOfLongestSubstring(s):\n    # Write your code here\n    \n    return 0`,
          cpp: `#include <string>\n#include <unordered_map>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Write your code here\n        \n        return 0;\n    }\n};`,
          java: `import java.util.*;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your code here\n        \n        return 0;\n    }\n}`
        },
        testCases: [
          { input: 's = "abcabcbb"', expected: "3", runCodeArgs: ["abcabcbb"] },
          { input: 's = "bbbbb"', expected: "1", runCodeArgs: ["bbbbb"] }
        ]
      }
    ]
  },
  {
    id: "dsa-dp",
    topic: "Dynamic Programming",
    problems: [
      {
        id: "dp-1",
        title: "Climbing Stairs",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/climbing-stairs/",
        problemStatement: "You are climbing a staircase. It takes `n` steps to reach the top.\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
        starterCode: {
          javascript: `function climbStairs(n) {\n    // Write your code here\n    \n    return 0;\n}`,
          python: `def climbStairs(n):\n    # Write your code here\n    \n    return 0`,
          cpp: `class Solution {\npublic:\n    int climbStairs(int n) {\n        // Write your code here\n        \n        return 0;\n    }\n};`,
          java: `class Solution {\n    public int climbStairs(int n) {\n        // Write your code here\n        \n        return 0;\n    }\n}`
        },
        testCases: [
          { input: "n = 2", expected: "2", runCodeArgs: [2] },
          { input: "n = 3", expected: "3", runCodeArgs: [3] }
        ]
      },
      {
        id: "dp-2",
        title: "Coin Change",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/coin-change/",
        problemStatement: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`.",
        starterCode: {
          javascript: `function coinChange(coins, amount) {\n    // Write your code here\n    \n    return -1;\n}`,
          python: `def coinChange(coins, amount):\n    # Write your code here\n    \n    return -1`,
          cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // Write your code here\n        \n        return -1;\n    }\n};`,
          java: `import java.util.*;\n\nclass Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Write your code here\n        \n        return -1;\n    }\n}`
        },
        testCases: [
          { input: "coins = [1,2,5], amount = 11", expected: "3", runCodeArgs: [[1, 2, 5], 11] },
          { input: "coins = [2], amount = 3", expected: "-1", runCodeArgs: [[2], 3] }
        ]
      }
    ]
  }
];

// الجزء الأول: الشبكات وأمن المعلومات
const questionsBank = [
  // --- Networking Fundamentals ---
  {
    q: "What does PoP stand for?",
    options: [
      "Pre Office Protocol",
      "Post Office Protocol",
      "Protocol of Post",
      "None",
    ],
    answer: 1,
    cat: "Network",
  },
  {
    q: "What is the port number of POP3?",
    options: ["25", "43", "110", "80"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "The OSI model consists of how many layers?",
    options: ["4", "5", "7", "9"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Identify the layer which provides service to the user.",
    options: ["Session", "Application", "Presentation", "Physical"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Identify the full form of HTTP.",
    options: [
      "HyperText Transfer Protocol",
      "HyperText Transfer Package",
      "Hyper Transfer Text Package",
      "None",
    ],
    answer: 0,
    cat: "Network",
  },
  {
    q: "Identify the total versions of IP.",
    options: ["1", "2", "4", "6"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which of the following is not a networking device?",
    options: ["Switch", "Linux", "Router", "Firewall"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "A HUB is a:",
    options: [
      "Software",
      "Computing device",
      "Network device",
      "Calculating device",
    ],
    answer: 2,
    cat: "Network",
  },
  {
    q: "What is the port number of SMTP?",
    options: ["21", "23", "25", "110"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "FTP uses which ports?",
    options: ["20 & 21", "22 & 23", "80 & 443", "110"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "The Loopback address is:",
    options: ["127.0.0.1", "192.168.1.1", "10.0.0.1", "None"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "Identify the class of IP address 70.70.70.70.",
    options: ["Class A", "Class B", "Class C", "Class D"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "Which topology uses a central controller or hub?",
    options: ["Star", "Mesh", "Ring", "Bus"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "VLANs need either a router or a ... to be tied together.",
    options: ["Hub", "Layer 3 Switch", "Layer 2 Switch", "Access Point"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which layer is responsible for data encryption?",
    options: ["Application", "Presentation", "Session", "Transport"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "The modern TCP/IP model consists of how many layers?",
    options: ["4 or 5", "7", "2", "None"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "SSH uses port number:",
    options: ["21", "22", "23", "25"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Telnet uses port number:",
    options: ["21", "22", "23", "25"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "What is the benefit of Networking?",
    options: ["File Sharing", "Resource access", "Backups", "All of the Above"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "Which device connects several computers wirelessly?",
    options: ["Hub", "Switch", "Access Point", "Router"],
    answer: 2,
    cat: "Network",
  },

  // --- Computer Security (من ملف الزتونة) ---
  {
    q: "Ensuring info is not revealed to unauthorized persons is:",
    options: ["Confidentiality", "Integrity", "Availability", "Authenticity"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Integrity means assets can be modified only by authorized parties.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which malicious program replicates automatically without a host?",
    options: ["Virus", "Worm", "Trojan", "Trapdoor"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "A Virus needs a host program to replicate.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The fastest Firewall type is:",
    options: [
      "Proxy",
      "Application level",
      "Packet Filtering",
      "Stateful Inspection",
    ],
    answer: 2,
    cat: "Security",
  },
  {
    q: "The DMZ (Demilitarized Zone) is considered as the ... network.",
    options: ["Private", "Public", "Semi-public", "Closed"],
    answer: 2,
    cat: "Security",
  },
  {
    q: "Port scanning is a ... phase of attacking.",
    options: ["Active", "Passive", "UDP", "None"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "NIDS stands for Network Intrusion Detection System.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Using USB modems to connect to ISPs can ... enterprise firewall rules.",
    options: ["Strengthen", "Bypass", "Copy", "Delete"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "The main role of IDS is to .... attacks.",
    options: ["Reduce", "Stop", "Report", "Respond to"],
    answer: 2,
    cat: "Security",
  },
  {
    q: "The more restrictive Firewall must have the default ... rule.",
    options: ["Allow", "Deny", "Egress", "Ingress"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "Ensuring assets are available to authorized parties when needed is:",
    options: ["Confidentiality", "Integrity", "Availability", "Authenticity"],
    answer: 2,
    cat: "Security",
  },
  // --- Operating Systems (OS) - تكملة من ملفات الامتحانات ---
  {
    q: "The Main Memory consists of RAM (Random Access Memory) and ROM (Read Only Memory).",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "All of the secondary storages used as Output devices only for permanent storage.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Bootstrap is a framework stored in ROM contains instructions called BIOS.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Windows server 2008 and Novell Netware are batching operating systems.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "The application itself is responsible for accessing the memory variable storage.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Threads help in performing parallelism within the same process.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Interrupt vector contains the addresses for all Interrupt Service Routines (ISR).",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "A Virtual Machine has its own guest OS, which may be different from the host OS.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Process is a passive entity, i.e. program before running.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "The one program running at all times on the computer is the kernel.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "In RAM, each byte has a unique physical address.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Operating System acts as an intermediary between user and hardware.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Context switching is a systematic procedure for moving the CPU to a new process.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which of the following are CPU scheduling algorithms?",
    options: [
      "Priority scheduling",
      "Round Robin",
      "Shortest Job First",
      "All of the above",
    ],
    answer: 3,
    cat: "OS",
  },
  {
    q: "FIFO scheduling is a type of:",
    options: [
      "Pre-emptive scheduling",
      "Non-pre-emptive scheduling",
      "Deadline scheduling",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "What is compaction?",
    options: [
      "Technique for internal fragmentation",
      "Technique for external fragmentation",
      "Paging technique",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which of the following is NOT an operating system?",
    options: ["Windows", "Linux", "Oracle", "DOS"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "To access the services of OS, the interface is provided by:",
    options: ["System Calls", "API", "Library", "Assembly"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The address generated by CPU is:",
    options: [
      "Physical address",
      "Logical address",
      "Absolute address",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "UNIX is written in which language?",
    options: ["C#", "C++", "C", "Java"],
    answer: 2,
    cat: "OS",
  },

  // --- Software Testing (من ملفات OS and Testing Exam) ---
  {
    q: "Verification is: Checking that we are building the system right.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Validation is: Checking that we are building the right system.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Testing done in-house before launching is called Alpha Testing.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Beta testing is done by end users at their own sites.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Regression testing looks for unexpected side effects after changes.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Software testing activities should start as soon as possible in the lifecycle.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Faults found by users are due to:",
    options: [
      "Poor quality software",
      "Bad luck",
      "Insufficient time for testing",
      "Poor software and testing",
    ],
    answer: 3,
    cat: "Testing",
  },
  {
    q: "In which order should tests be run?",
    options: [
      "Most important first",
      "Easiest first",
      "Most difficult first",
      "Random",
    ],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "The difference between re-testing and regression testing is:",
    options: [
      "Re-testing is repeating a test, Regression looks for side effects",
      "No difference",
      "Regression is for new features",
      "None",
    ],
    answer: 0,
    cat: "Testing",
  },

  // --- Distributed Systems (من ملف Network & OS Exam) ---
  {
    q: "If one site fails in a distributed system, the remaining sites can continue.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Resource sharing is a major advantage of distributed systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  // --- Networking Advanced (تكملة من ملف الزتونة و MCQ) ---
  {
    q: "Which of these is a standard interface for serial data transmission?",
    options: ["ASCII", "RS232C", "Centronics", "None"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which topology is best suited for large businesses with central control?",
    options: ["Ring", "Local area", "Hierarchical", "Star"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "The command 'arp -a' is used to:",
    options: ["View ARP table", "Delete ARP entry", "Add static IP", "None"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "Which protocol is used to map IP addresses to MAC addresses?",
    options: ["DHCP", "DNS", "ARP", "ICMP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "The process of dividing a large network into smaller ones is:",
    options: ["Paging", "Subnetting", "Segmenting", "Routing"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "What is the size of an IPv4 address?",
    options: ["16 bits", "32 bits", "64 bits", "128 bits"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "What is the size of an IPv6 address?",
    options: ["32 bits", "64 bits", "128 bits", "256 bits"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which layer of the OSI model is responsible for routing?",
    options: ["Data Link", "Network", "Transport", "Session"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "A Bridge operates at which layer of the OSI model?",
    options: ["Physical", "Data Link", "Network", "Application"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which protocol is used to transfer files between a client and server?",
    options: ["HTTP", "SMTP", "FTP", "POP3"],
    answer: 2,
    cat: "Network",
  },

  // --- Computer Security (تكملة الزتونة - الجزء الثاني) ---
  {
    q: "A logic bomb is code embedded in a program that is triggered by a specific event.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "A Trojan horse is a program that appears useful but contains malicious code.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which attack floods a system with fake requests to make it unavailable?",
    options: [
      "Brute force",
      "Phishing",
      "DoS (Denial of Service)",
      "SQL Injection",
    ],
    answer: 2,
    cat: "Security",
  },
  {
    q: "The NIDS is a replacement for a Firewall according to DiD concept.",
    options: ["True", "False"],
    answer: 1,
    cat: "Security",
  }, // False, it's a complement not replacement
  {
    q: "Which program needs a host program to attach itself to?",
    options: ["Virus", "Worm", "Logic Bomb", "Both Virus and Logic Bomb"],
    answer: 3,
    cat: "Security",
  },
  {
    q: "The main goal of integrity is to prevent unauthorized ... of data.",
    options: ["Reading", "Modification", "Deletion", "Access"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "Phishing is an example of social engineering.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },

  // --- OS & System Calls (اللمسات الأخيرة) ---
  {
    q: "Which system call is used to create a new process in Unix?",
    options: ["exec", "fork", "wait", "exit"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "The state of a process that is waiting to be assigned to a processor is:",
    options: ["Running", "Ready", "Waiting", "Terminated"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Virtual memory allows the execution of processes that are not completely in memory.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The condition where a set of processes are blocked because each is holding a resource and waiting for another is:",
    options: ["Starvation", "Context Switching", "Deadlock", "Segmentation"],
    answer: 2,
    cat: "OS",
  },
  // --- OS Advanced & Memory Management (من ملف OS MCQ و os_exam) ---
  {
    q: "Which of the following is also known as the base register?",
    options: [
      "Relocation register",
      "Regular register",
      "Delocation register",
      "Basic register",
    ],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The mapping of logical to physical addresses is done by:",
    options: ["Memory Management Unit (MMU)", "CPU", "I/O Unit", "Compiler"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Internal fragmentation is a problem in:",
    options: [
      "Paging",
      "Segmentation",
      "Fixed partitioning",
      "Both Paging and Fixed partitioning",
    ],
    answer: 3,
    cat: "OS",
  },
  {
    q: "A process is a program in execution.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The strategy of allowing a process to be moved from one partition to another is:",
    options: ["Compaction", "Swapping", "Relocation", "Paging"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which of the following is a synchronization tool?",
    options: ["Semaphore", "Thread", "Pipe", "Socket"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The interval from the time of submission of a process to the time of completion is:",
    options: ["Waiting time", "Turnaround time", "Response time", "Throughput"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "A scheduler which selects processes from secondary storage to load them into memory is:",
    options: [
      "Short-term scheduler",
      "Long-term scheduler",
      "Medium-term scheduler",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },

  // --- Networking Details (من زتونة الشبكات) ---
  {
    q: "Which protocol is used for remote terminal connection?",
    options: ["Telnet", "FTP", "HTTP", "RARP"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "The 'ping' command uses which protocol?",
    options: ["TCP", "UDP", "ICMP", "ARP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which of the following is a private IP address?",
    options: ["11.0.0.1", "172.16.0.1", "192.169.1.1", "172.33.1.1"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "What is the default subnet mask for Class C?",
    options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which device divides a network into different collision domains but same broadcast domain?",
    options: ["Hub", "Switch", "Router", "Repeater"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "MAC address is also known as:",
    options: [
      "Logical address",
      "Physical address",
      "IP address",
      "Network address",
    ],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which layer is responsible for flow control and error recovery?",
    options: ["Network", "Data Link", "Transport", "Physical"],
    answer: 2,
    cat: "Network",
  },

  // --- Security & Threats (تكملة الزتونة) ---
  {
    q: "The process of verifying the identity of a user is:",
    options: ["Authorization", "Authentication", "Accounting", "Auditing"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "Which of the following is an encryption algorithm?",
    options: ["AES", "HTTP", "FTP", "HTML"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Firewall can be implemented in:",
    options: [
      "Hardware only",
      "Software only",
      "Both Hardware and Software",
      "None",
    ],
    answer: 2,
    cat: "Security",
  },
  {
    q: "A 'Backdoor' is a type of security breach that allows access to a system by bypassing normal authentication.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which type of attack involves capturing and record sensitive info like passwords?",
    options: ["Sniffing", "Spoofing", "Spamming", "None"],
    answer: 0,
    cat: "Security",
  },
  // --- Memory Allocation Strategies (من ملف OS MCQ) ---
  {
    q: "Which memory allocation strategy is generally faster?",
    options: ["First fit", "Best fit", "Worst fit", "Next fit"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the smallest hole that is big enough?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the largest hole?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The strategy of 'First fit' is better than 'Best fit' in terms of speed.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },

  // --- Networking Protocols & Details (من زتونة الشبكات) ---
  {
    q: "Which protocol is connection-oriented and reliable?",
    options: ["UDP", "IP", "TCP", "HTTP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which protocol is connectionless and fast (Best-effort)?",
    options: ["UDP", "TCP", "FTP", "SSH"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "What is the purpose of the 'Wait' system call in OS?",
    options: [
      "To stop the CPU",
      "To let parent wait for child to finish",
      "To pause the clock",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "In which topology is every node connected to every other node?",
    options: ["Star", "Mesh", "Bus", "Ring"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which device operates at the Network Layer of OSI?",
    options: ["Switch", "Bridge", "Hub", "Router"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "Which layer handles the physical cable and bit transmission?",
    options: ["Data Link", "Physical", "Network", "Transport"],
    answer: 1,
    cat: "Network",
  },

  // --- Distributed & Security (اللمسات الفنية الأخيرة) ---
  {
    q: "Resource sharing is a major advantage of distributed systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "In distributed systems, the failure of one site leads to the failure of the whole system.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "A 'Honeypot' is a trap set to detect or deflect unauthorized use of information systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which attack involves redirecting a user to a fake website to steal credentials?",
    options: ["Phishing", "Spoofing", "Sniffing", "Logic Bomb"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The 'Defense in Depth' concept means using multiple layers of security.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },

  // --- Software Testing (تكملة) ---
  {
    q: "Which testing is done to ensure the fixed bugs didn't break other parts?",
    options: [
      "Unit Testing",
      "Acceptance Testing",
      "Regression Testing",
      "Integration Testing",
    ],
    answer: 2,
    cat: "Testing",
  },
  {
    q: "Static testing is done without executing the code.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Dynamic testing involves executing the software.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  // --- Memory Allocation Strategies (من ملف OS MCQ) ---
  {
    q: "Which memory allocation strategy is generally faster?",
    options: ["First fit", "Best fit", "Worst fit", "Next fit"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the smallest hole that is big enough?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the largest hole?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The strategy of 'First fit' is better than 'Best fit' in terms of speed.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },

  // --- Networking Protocols & Details (من زتونة الشبكات) ---
  {
    q: "Which protocol is connection-oriented and reliable?",
    options: ["UDP", "IP", "TCP", "HTTP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which protocol is connectionless and fast (Best-effort)?",
    options: ["UDP", "TCP", "FTP", "SSH"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "What is the purpose of the 'Wait' system call in OS?",
    options: [
      "To stop the CPU",
      "To let parent wait for child to finish",
      "To pause the clock",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "In which topology is every node connected to every other node?",
    options: ["Star", "Mesh", "Bus", "Ring"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which device operates at the Network Layer of OSI?",
    options: ["Switch", "Bridge", "Hub", "Router"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "Which layer handles the physical cable and bit transmission?",
    options: ["Data Link", "Physical", "Network", "Transport"],
    answer: 1,
    cat: "Network",
  },

  // --- Distributed & Security (اللمسات الفنية الأخيرة) ---
  {
    q: "Resource sharing is a major advantage of distributed systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "In distributed systems, the failure of one site leads to the failure of the whole system.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "A 'Honeypot' is a trap set to detect or deflect unauthorized use of information systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which attack involves redirecting a user to a fake website to steal credentials?",
    options: ["Phishing", "Spoofing", "Sniffing", "Logic Bomb"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The 'Defense in Depth' concept means using multiple layers of security.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },

  // --- Software Testing (تكملة) ---
  {
    q: "Which testing is done to ensure the fixed bugs didn't break other parts?",
    options: [
      "Unit Testing",
      "Acceptance Testing",
      "Regression Testing",
      "Integration Testing",
    ],
    answer: 2,
    cat: "Testing",
  },
  {
    q: "Static testing is done without executing the code.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Dynamic testing involves executing the software.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  // --- Memory Allocation Strategies (من ملف OS MCQ) ---
  {
    q: "Which memory allocation strategy is generally faster?",
    options: ["First fit", "Best fit", "Worst fit", "Next fit"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the smallest hole that is big enough?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the largest hole?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The strategy of 'First fit' is better than 'Best fit' in terms of speed.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },

  // --- Networking Protocols & Details (من زتونة الشبكات) ---
  {
    q: "Which protocol is connection-oriented and reliable?",
    options: ["UDP", "IP", "TCP", "HTTP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which protocol is connectionless and fast (Best-effort)?",
    options: ["UDP", "TCP", "FTP", "SSH"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "What is the purpose of the 'Wait' system call in OS?",
    options: [
      "To stop the CPU",
      "To let parent wait for child to finish",
      "To pause the clock",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "In which topology is every node connected to every other node?",
    options: ["Star", "Mesh", "Bus", "Ring"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which device operates at the Network Layer of OSI?",
    options: ["Switch", "Bridge", "Hub", "Router"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "Which layer handles the physical cable and bit transmission?",
    options: ["Data Link", "Physical", "Network", "Transport"],
    answer: 1,
    cat: "Network",
  },

  // --- Distributed & Security (اللمسات الفنية الأخيرة) ---
  {
    q: "Resource sharing is a major advantage of distributed systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "In distributed systems, the failure of one site leads to the failure of the whole system.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "A 'Honeypot' is a trap set to detect or deflect unauthorized use of information systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which attack involves redirecting a user to a fake website to steal credentials?",
    options: ["Phishing", "Spoofing", "Sniffing", "Logic Bomb"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The 'Defense in Depth' concept means using multiple layers of security.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },

  // --- Software Testing (تكملة) ---
  {
    q: "Which testing is done to ensure the fixed bugs didn't break other parts?",
    options: [
      "Unit Testing",
      "Acceptance Testing",
      "Regression Testing",
      "Integration Testing",
    ],
    answer: 2,
    cat: "Testing",
  },
  {
    q: "Static testing is done without executing the code.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Dynamic testing involves executing the software.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  // --- Memory Allocation Strategies (من ملف OS MCQ) ---
  {
    q: "Which memory allocation strategy is generally faster?",
    options: ["First fit", "Best fit", "Worst fit", "Next fit"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the smallest hole that is big enough?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "Which strategy allocates the largest hole?",
    options: ["First fit", "Best fit", "Worst fit", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The strategy of 'First fit' is better than 'Best fit' in terms of speed.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },

  // --- Networking Protocols & Details (من زتونة الشبكات) ---
  {
    q: "Which protocol is connection-oriented and reliable?",
    options: ["UDP", "IP", "TCP", "HTTP"],
    answer: 2,
    cat: "Network",
  },
  {
    q: "Which protocol is connectionless and fast (Best-effort)?",
    options: ["UDP", "TCP", "FTP", "SSH"],
    answer: 0,
    cat: "Network",
  },
  {
    q: "What is the purpose of the 'Wait' system call in OS?",
    options: [
      "To stop the CPU",
      "To let parent wait for child to finish",
      "To pause the clock",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "In which topology is every node connected to every other node?",
    options: ["Star", "Mesh", "Bus", "Ring"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which device operates at the Network Layer of OSI?",
    options: ["Switch", "Bridge", "Hub", "Router"],
    answer: 3,
    cat: "Network",
  },
  {
    q: "Which layer handles the physical cable and bit transmission?",
    options: ["Data Link", "Physical", "Network", "Transport"],
    answer: 1,
    cat: "Network",
  },

  // --- Distributed & Security (اللمسات الفنية الأخيرة) ---
  {
    q: "Resource sharing is a major advantage of distributed systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "In distributed systems, the failure of one site leads to the failure of the whole system.",
    options: ["True", "False"],
    answer: 1,
    cat: "OS",
  },
  {
    q: "A 'Honeypot' is a trap set to detect or deflect unauthorized use of information systems.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which attack involves redirecting a user to a fake website to steal credentials?",
    options: ["Phishing", "Spoofing", "Sniffing", "Logic Bomb"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The 'Defense in Depth' concept means using multiple layers of security.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },

  // --- Software Testing (تكملة) ---
  {
    q: "Which testing is done to ensure the fixed bugs didn't break other parts?",
    options: [
      "Unit Testing",
      "Acceptance Testing",
      "Regression Testing",
      "Integration Testing",
    ],
    answer: 2,
    cat: "Testing",
  },
  {
    q: "Static testing is done without executing the code.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  {
    q: "Dynamic testing involves executing the software.",
    options: ["True", "False"],
    answer: 0,
    cat: "Testing",
  },
  // --- OS: Memory & Addressing (من ملف os_exam_inake_44) ---
  {
    q: "The address generated by the CPU is a:",
    options: [
      "Physical Address",
      "Logical Address",
      "MAC Address",
      "Port Address",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "The address seen by the memory unit is a:",
    options: ["Physical Address", "Logical Address", "Virtual Address", "None"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The run-time mapping from virtual to physical addresses is done by:",
    options: ["CPU", "MMU (Memory Management Unit)", "Compiler", "Linker"],
    answer: 1,
    cat: "OS",
  },

  {
    q: "In Paging, the logical memory is divided into blocks of the same size called:",
    options: ["Frames", "Segments", "Pages", "Partitions"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "In Paging, the physical memory is divided into fixed-size blocks called:",
    options: ["Frames", "Pages", "Blocks", "Clusters"],
    answer: 0,
    cat: "OS",
  },

  // --- OS: Process Control & Scheduling ---
  {
    q: "The 'Context Switch' time is pure overhead because the system does no useful work while switching.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which scheduler selects which processes should be brought into the ready queue?",
    options: ["Short-term", "Medium-term", "Long-term", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The 'Dispatcher' module gives control of the CPU to the process selected by the short-term scheduler.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which algorithm can suffer from 'Starvation'?",
    options: ["Round Robin", "Priority Scheduling", "FIFO", "All of the above"],
    answer: 1,
    cat: "OS",
  },

  // --- Security & Networks (اللمسات الأخيرة من ملف الزتونة) ---
  {
    q: "Which of the following describes 'Phishing'?",
    options: [
      "Spam emails",
      "Attempting to acquire sensitive info by masquerading as a trustworthy entity",
      "Flooding a network with data",
      "Bypassing a firewall",
    ],
    answer: 1,
    cat: "Security",
  },
  {
    q: "A 'Denial of Service (DoS)' attack is an attempt to make a machine or network resource unavailable to users.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which protocol is used for securely logging into a remote machine?",
    options: ["Telnet", "SSH", "FTP", "HTTP"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "The port number for HTTPS is:",
    options: ["80", "443", "22", "21"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which layer of OSI model is responsible for data compression and encryption?",
    options: ["Application", "Presentation", "Session", "Transport"],
    answer: 1,
    cat: "Network",
  },
  // --- OS: Memory & Addressing (من ملف os_exam_inake_44) ---
  {
    q: "The address generated by the CPU is a:",
    options: [
      "Physical Address",
      "Logical Address",
      "MAC Address",
      "Port Address",
    ],
    answer: 1,
    cat: "OS",
  },
  {
    q: "The address seen by the memory unit is a:",
    options: ["Physical Address", "Logical Address", "Virtual Address", "None"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The run-time mapping from virtual to physical addresses is done by:",
    options: ["CPU", "MMU (Memory Management Unit)", "Compiler", "Linker"],
    answer: 1,
    cat: "OS",
  },

  {
    q: "In Paging, the logical memory is divided into blocks of the same size called:",
    options: ["Frames", "Segments", "Pages", "Partitions"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "In Paging, the physical memory is divided into fixed-size blocks called:",
    options: ["Frames", "Pages", "Blocks", "Clusters"],
    answer: 0,
    cat: "OS",
  },

  // --- OS: Process Control & Scheduling ---
  {
    q: "The 'Context Switch' time is pure overhead because the system does no useful work while switching.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which scheduler selects which processes should be brought into the ready queue?",
    options: ["Short-term", "Medium-term", "Long-term", "None"],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The 'Dispatcher' module gives control of the CPU to the process selected by the short-term scheduler.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "Which algorithm can suffer from 'Starvation'?",
    options: ["Round Robin", "Priority Scheduling", "FIFO", "All of the above"],
    answer: 1,
    cat: "OS",
  },

  // --- Security & Networks (اللمسات الأخيرة من ملف الزتونة) ---
  {
    q: "Which of the following describes 'Phishing'?",
    options: [
      "Spam emails",
      "Attempting to acquire sensitive info by masquerading as a trustworthy entity",
      "Flooding a network with data",
      "Bypassing a firewall",
    ],
    answer: 1,
    cat: "Security",
  },
  {
    q: "A 'Denial of Service (DoS)' attack is an attempt to make a machine or network resource unavailable to users.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "Which protocol is used for securely logging into a remote machine?",
    options: ["Telnet", "SSH", "FTP", "HTTP"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "The port number for HTTPS is:",
    options: ["80", "443", "22", "21"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which layer of OSI model is responsible for data compression and encryption?",
    options: ["Application", "Presentation", "Session", "Transport"],
    answer: 1,
    cat: "Network",
  },
  // --- Special OS Concepts (من صور امتحانات Intake 44) ---
  {
    q: "Which scheduler is responsible for controlling the 'Degree of Multiprogramming'?",
    options: [
      "Short-term scheduler",
      "Medium-term scheduler",
      "Long-term scheduler",
      "I/O scheduler",
    ],
    answer: 2,
    cat: "OS",
  },
  {
    q: "The 'Priority Inversion' problem can be solved by which protocol?",
    options: [
      "Priority Inheritance Protocol",
      "Paging Protocol",
      "CSMA/CD",
      "None",
    ],
    answer: 0,
    cat: "OS",
  },
  {
    q: "A 'Critical Section' is a segment of code where shared resources are accessed.",
    options: ["True", "False"],
    answer: 0,
    cat: "OS",
  },
  {
    q: "The 'Banker's Algorithm' is used for:",
    options: [
      "Deadlock Prevention",
      "Deadlock Avoidance",
      "Deadlock Detection",
      "None",
    ],
    answer: 1,
    cat: "OS",
  },

  // --- Networking Fine Details (من زتونة الامتحانات) ---
  {
    q: "The maximum data rate of a channel is limited by which law?",
    options: ["Newton's Law", "Nyquist/Shannon Theorem", "Ohm's Law", "None"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "What is the purpose of the 'Frame Check Sequence' (FCS)?",
    options: ["Routing", "Error Detection", "Encryption", "Addressing"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "Which field in the IPv4 header is used to prevent packets from looping indefinitely?",
    options: ["Source IP", "Time to Live (TTL)", "Checksum", "Version"],
    answer: 1,
    cat: "Network",
  },
  {
    q: "The 'Port Number' 53 is dedicated to which service?",
    options: ["HTTP", "FTP", "DNS", "SMTP"],
    answer: 2,
    cat: "Network",
  },

  // --- Security Extra (اللمسات الأخيرة) ---
  {
    q: "A 'Zombie' in computer security is a hijacked computer used for DDoS attacks.",
    options: ["True", "False"],
    answer: 0,
    cat: "Security",
  },
  {
    q: "The process of converting ciphertext back into plaintext is:",
    options: ["Encryption", "Decryption", "Hashing", "Encoding"],
    answer: 1,
    cat: "Security",
  },
  {
    q: "Which type of firewall monitors the state of active connections?",
    options: [
      "Packet Filter",
      "Stateful Inspection Firewall",
      "Proxy Server",
      "None",
    ],
    answer: 1,
    cat: "Security",
  },
];

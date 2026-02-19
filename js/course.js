// ─── COURSE DATA ───────────────────────────────────────────────────────────────
const COURSE = {
  title: "Claude Code for Professionals",
  modules: [
    {
      id: "m1",
      title: "The New Way to Work",
      lessons: [
        {
          id: "m1l1",
          title: "What Claude Code Actually Is",
          duration: "8 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 1 — The New Way to Work</div>
              <h1 class="lesson-title">What Claude Code Actually Is</h1>
              <p class="lesson-intro">Most people think of AI as a chatbot you ask questions. Claude Code is something fundamentally different — it's an AI that can read your files, run commands, and ship work. Here's what that actually means.</p>
            </div>
            <div class="lesson-body">
              <h2>The chatbot vs the agent</h2>
              <p>When you ask ChatGPT to help you write an email, it gives you words. When you ask Claude Code to help you prepare a quarterly report, it can <strong>open your data files, analyze them, write the report, and save it</strong> — all without you touching a keyboard.</p>
              <p>That's the shift. Claude Code is not a conversational tool. It's a work execution tool that happens to speak English.</p>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>The mental model that matters</strong>
                  Think of Claude Code as a brilliant new analyst who can type 1,000 words per minute, never gets tired, and actually reads the documentation before starting.
                </div>
              </div>
              <h2>What it can touch</h2>
              <p>Claude Code operates on your actual machine. It can:</p>
              <ul>
                <li><strong>Read and write files</strong> — reports, spreadsheets, documents, code</li>
                <li><strong>Run terminal commands</strong> — install tools, run scripts, process data</li>
                <li><strong>Browse the web</strong> — research, check documentation, pull live data</li>
                <li><strong>Call APIs</strong> — connect to Slack, Notion, GitHub, your internal tools</li>
              </ul>
              <p>None of this requires you to know how to code. You describe what you want in plain English, and Claude figures out the how.</p>
              <h2>Why this is different from hiring a freelancer</h2>
              <p>A freelancer needs a brief, asks clarifying questions, disappears for a week, and sends back something 60% right. Claude Code starts in 3 seconds, asks clarifying questions immediately, and iterates in real time until the output is exactly what you need.</p>
              <div class="callout warning">
                <span class="callout-icon">⚠️</span>
                <div class="callout-body">
                  <strong>It still needs direction</strong>
                  Claude Code is powerful but not psychic. The quality of its output is directly proportional to the quality of your instructions. This course teaches you that skill.
                </div>
              </div>
              <h2>What you'll be able to do by the end of this course</h2>
              <ul>
                <li>Automate repetitive work that currently takes you hours</li>
                <li>Build tools for your team without writing code</li>
                <li>Research and synthesize information 10x faster</li>
                <li>Create systems that run on their own while you sleep</li>
              </ul>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Audit Your Weekly Work</span>
                </div>
                <div class="exercise-body">
                  <p>Before the next lesson, write down every recurring task you did this week that felt tedious or mechanical. Don't filter — just list them.</p>
                  <div class="exercise-prompt">Examples: formatting reports, copying data between tools, summarizing emails, updating tracking sheets, researching competitors, drafting the same type of message over and over.</div>
                  <p>This list is your automation backlog. By the end of this course, at least half of it will be off your plate.</p>
                  <button class="reveal-btn" onclick="revealAnswer(this)">Show what good candidates look like</button>
                  <div class="exercise-reveal">
                    <div class="exercise-reveal-label">High-value candidates for Claude Code</div>
                    <ul>
                      <li>Weekly status reports from multiple data sources</li>
                      <li>Formatting data from one system for another</li>
                      <li>Drafting outreach emails from a template</li>
                      <li>Researching companies or contacts before meetings</li>
                      <li>Summarizing long documents or threads</li>
                      <li>Creating slide decks from notes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m1l2",
          title: "Installing Claude Code (No Coding Required)",
          duration: "5 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 1 — The New Way to Work</div>
              <h1 class="lesson-title">Installing Claude Code (No Coding Required)</h1>
              <p class="lesson-intro">This looks scarier than it is. You're going to install one thing, and you'll be done in under 10 minutes. Here's the exact sequence.</p>
            </div>
            <div class="lesson-body">
              <h2>Step 1: Install Node.js</h2>
              <p>Claude Code runs on Node.js — a free piece of software that lets programs run on your computer. You don't need to know what it does, just that it needs to be there.</p>
              <p>Go to <strong>nodejs.org</strong>, download the LTS version (the one labeled "Recommended For Most Users"), and run the installer. Click through all the defaults.</p>
              <div class="callout info">
                <span class="callout-icon">ℹ️</span>
                <div class="callout-body">
                  <strong>Mac users:</strong> You may get a security warning. Go to System Settings → Privacy & Security → scroll down and click "Open Anyway".
                </div>
              </div>
              <h2>Step 2: Install Claude Code</h2>
              <p>Open your Terminal (Mac) or Command Prompt (Windows). Copy and paste this exactly:</p>
              <div class="code-block">
                <div class="code-block-header">
                  <span class="code-lang">Terminal</span>
                  <button class="copy-btn" onclick="copyCode(this)">Copy</button>
                </div>
                <pre><code>npm install -g @anthropic-ai/claude-code</code></pre>
              </div>
              <p>Press Enter. You'll see a bunch of text scroll by — that's normal. Wait until you see your cursor again.</p>
              <h2>Step 3: Connect your account</h2>
              <p>Type this and press Enter:</p>
              <div class="code-block">
                <div class="code-block-header">
                  <span class="code-lang">Terminal</span>
                  <button class="copy-btn" onclick="copyCode(this)">Copy</button>
                </div>
                <pre><code>claude</code></pre>
              </div>
              <p>Claude Code will open and ask you to log in with your Anthropic account. Follow the browser prompts — it works like signing into any other service.</p>
              <h2>Step 4: Verify it works</h2>
              <p>Once logged in, type this and press Enter:</p>
              <div class="code-block">
                <div class="code-block-header">
                  <span class="code-lang">Claude Code</span>
                  <button class="copy-btn" onclick="copyCode(this)">Copy</button>
                </div>
                <pre><code>What files are in my current directory?</code></pre>
              </div>
              <p>If Claude responds with a list of files, you're set. That's it — you're installed.</p>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>Bookmark the terminal</strong>
                  Pin your Terminal (Mac) or Command Prompt (Windows) to your taskbar. You'll be opening it often, and it should be as easy to reach as your browser.
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m1l3",
          title: "Your First Real Task",
          duration: "10 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 1 — The New Way to Work</div>
              <h1 class="lesson-title">Your First Real Task</h1>
              <p class="lesson-intro">Forget "hello world." We're going to do something actually useful in the next 10 minutes.</p>
            </div>
            <div class="lesson-body">
              <h2>The scenario</h2>
              <p>You have a folder of files — meeting notes, reports, whatever. You want a single summary document that gives you the key points from all of them. This would take you an hour to do manually. Claude Code does it in 30 seconds.</p>
              <h2>Navigate to your folder</h2>
              <p>In Terminal, type <code>cd</code> followed by a space, then drag your folder into the Terminal window. The path fills in automatically. Press Enter.</p>
              <div class="code-block">
                <div class="code-block-header">
                  <span class="code-lang">Terminal — example</span>
                  <button class="copy-btn" onclick="copyCode(this)">Copy</button>
                </div>
                <pre><code>cd ~/Documents/Q4-Reports</code></pre>
              </div>
              <p>Then start Claude Code:</p>
              <div class="code-block">
                <div class="code-block-header">
                  <span class="code-lang">Terminal</span>
                  <button class="copy-btn" onclick="copyCode(this)">Copy</button>
                </div>
                <pre><code>claude</code></pre>
              </div>
              <h2>Give it a real instruction</h2>
              <p>Type something like this — in plain English, no special syntax:</p>
              <div class="exercise-prompt">Read all the documents in this folder and create a single summary file called "summary.md". For each document, include the filename, a 2-sentence summary of the key points, and any action items mentioned. Format it cleanly so I can skim it fast.</div>
              <p>Watch what happens. Claude will read each file, process them, and write the summary. You'll see it work in real time.</p>
              <h2>What just happened</h2>
              <p>You gave a natural language instruction. Claude:</p>
              <ol>
                <li>Listed the files in your folder</li>
                <li>Read each one</li>
                <li>Extracted what you asked for</li>
                <li>Created a new formatted document</li>
              </ol>
              <p>That's the loop. <strong>You describe what you want. Claude does the work. You review and refine.</strong> The rest of this course teaches you how to get that third step right more often, faster.</p>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>The refine loop</strong>
                  If the output isn't exactly right, don't start over. Just say what's wrong: "Make the summaries shorter" or "Add a section at the top with just the action items." Claude remembers the full context.
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: "m2",
      title: "Prompting That Actually Works",
      lessons: [
        {
          id: "m2l1",
          title: "Why Vague Prompts Get Mediocre Results",
          duration: "8 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 2 — Prompting That Actually Works</div>
              <h1 class="lesson-title">Why Vague Prompts Get Mediocre Results</h1>
              <p class="lesson-intro">The single biggest difference between people who love Claude Code and people who are "meh" about it is prompt quality. Not intelligence — prompt quality. This lesson explains why.</p>
            </div>
            <div class="lesson-body">
              <h2>The analogy that makes this click</h2>
              <p>Imagine hiring a brilliant new employee on their first day. You walk up and say: <em>"Handle the Johnson account."</em></p>
              <p>They'll do something. But without context — what the account is, what "handle" means, what the expected output looks like, what they should avoid — the result will be generic at best.</p>
              <p>Now imagine instead you said: <em>"The Johnson account is our biggest client. They're unhappy with our Q3 delivery. Write them an email that acknowledges the delay, explains what changed, and proposes a recovery timeline. Keep it under 150 words. Tone: professional but warm. Don't mention the engineering team issues."</em></p>
              <p>Same person. Completely different output.</p>
              <h2>The four elements of a strong prompt</h2>
              <ol>
                <li><strong>Context</strong> — Who are you? What's the situation? What does Claude need to know to care about this the way you do?</li>
                <li><strong>Task</strong> — What specifically should Claude produce? A document, a list, a decision, a script?</li>
                <li><strong>Constraints</strong> — Format, length, tone, what to avoid, what to include</li>
                <li><strong>Verification</strong> — How will Claude know if it got it right? Give it a way to check itself.</li>
              </ol>
              <h2>Side by side: weak vs strong</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Weak prompt</span></div>
                <pre><code>Summarize my emails</code></pre>
              </div>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Strong prompt</span></div>
                <pre><code>Read the emails in /emails/inbox.
Create a priority summary with three sections:
1. Needs response today (with sender and one-sentence summary)
2. FYI only (no action needed)
3. Can wait until next week

Flag anything from Sarah Chen or about the product launch as high priority.
Format as a clean markdown list. Max 300 words total.</code></pre>
              </div>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Rewrite the Weak Prompt</span>
                </div>
                <div class="exercise-body">
                  <p>Take this weak prompt and rewrite it using the four-element framework:</p>
                  <div class="exercise-prompt">"Write a report on our sales."</div>
                  <p>Think about: What data exists? Who reads this report? What decisions does it drive? What format works best?</p>
                  <button class="reveal-btn" onclick="revealAnswer(this)">Show an example answer</button>
                  <div class="exercise-reveal">
                    <div class="exercise-reveal-label">Strong version</div>
                    <div class="code-block">
                      <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                      <pre><code>Read the sales data in /data/q4-sales.csv.
Write a 1-page executive report for our VP of Sales covering:
- Total revenue vs target (with % variance)
- Top 3 and bottom 3 reps by quota attainment
- Best and worst performing product lines
- One key risk and one key opportunity for Q1

Tone: direct, data-driven. No filler sentences.
Include a simple table for the rep rankings.
Flag any rep below 70% attainment in red text.</code></pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m2l2",
          title: "The Verification Loop",
          duration: "7 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 2 — Prompting That Actually Works</div>
              <h1 class="lesson-title">The Verification Loop</h1>
              <p class="lesson-intro">The single biggest separator between average and expert Claude Code users: always give Claude a way to verify its own work.</p>
            </div>
            <div class="lesson-body">
              <h2>Why Claude needs a checksum</h2>
              <p>Claude is a language model. It predicts what good output looks like — it doesn't have an internal sense of whether the output is actually correct. That means if you don't define "correct," you'll get output that <em>looks</em> right but might not be.</p>
              <p>When you give Claude a way to verify its own work, you close that loop. Claude can check itself before handing you something wrong.</p>
              <h2>Practical verification patterns</h2>
              <h3>Pattern 1: The count check</h3>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>After writing the summary, tell me how many source
documents you read and how many action items you found.
I should have 8 documents and expect 15-20 action items.</code></pre>
              </div>
              <h3>Pattern 2: The self-review</h3>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Before you finish, re-read the output and verify:
- Every number has a source
- No section is longer than 3 sentences
- Tone is neutral, not promotional
Tell me if any of these fail.</code></pre>
              </div>
              <h3>Pattern 3: The edge case prompt</h3>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>When you're done, check for edge cases:
What happens if a row has no data? What if a name
appears twice? Handle these gracefully and tell me
how you handled them.</code></pre>
              </div>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>The golden rule</strong>
                  If you can't describe what "done correctly" looks like, Claude can't get it right. Define success before you hit Enter.
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m2l3",
          title: "Context Windows and When to /clear",
          duration: "6 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 2 — Prompting That Actually Works</div>
              <h1 class="lesson-title">Context Windows and When to /clear</h1>
              <p class="lesson-intro">Claude has a memory — but it's not infinite. Understanding how it works prevents mysterious quality drops mid-session.</p>
            </div>
            <div class="lesson-body">
              <h2>What the context window is</h2>
              <p>Every Claude Code session has a "context window" — a limit on how much text (your prompts + Claude's responses + file contents) the model can actively consider. Think of it like RAM: once it's full, older stuff gets dropped.</p>
              <p>When the context fills up, Claude loses access to your earlier instructions and context. You'll notice the quality subtly degrading — it starts making the kinds of mistakes you explicitly told it not to make.</p>
              <h2>Signs your context is getting full</h2>
              <ul>
                <li>Claude forgets constraints you mentioned early on</li>
                <li>Responses become more generic</li>
                <li>It repeats itself</li>
                <li>You see a "context limit approaching" warning</li>
              </ul>
              <h2>The three commands that manage this</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Commands</span></div>
                <pre><code>/compact   — Summarizes the session so far, freeing space
/clear     — Wipes the context entirely (fresh start)
/rename    — Names your session so you can resume it later</code></pre>
              </div>
              <h3>When to use each</h3>
              <ul>
                <li><strong>/compact</strong> — Long working session on the same project. Keeps the thread but compresses it.</li>
                <li><strong>/clear</strong> — Switching to a completely different task. Never carry old context into a new job.</li>
                <li><strong>/rename</strong> — Any session you might want to come back to. Name it something descriptive.</li>
              </ul>
              <div class="callout warning">
                <span class="callout-icon">⚠️</span>
                <div class="callout-body">
                  <strong>The biggest mistake beginners make</strong>
                  Using one session for everything, all day. Your morning email task and your afternoon report task should be different sessions. Use /clear between unrelated jobs.
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: "m3",
      title: "Real Work Workflows",
      lessons: [
        {
          id: "m3l1",
          title: "Research and Synthesis at Scale",
          duration: "12 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 3 — Real Work Workflows</div>
              <h1 class="lesson-title">Research and Synthesis at Scale</h1>
              <p class="lesson-intro">The work that takes knowledge workers the most time is reading and summarizing. Here's how to cut that from hours to minutes.</p>
            </div>
            <div class="lesson-body">
              <h2>The research problem</h2>
              <p>Before a big meeting, you need to understand a competitor. That means: read their website, scan their press releases, check their LinkedIn, review any news coverage, summarize it all into a briefing doc. Manually: 2-3 hours. With Claude Code: 8 minutes.</p>
              <h2>The competitor brief workflow</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>I have a sales meeting with a prospect who currently uses
Salesforce. Research the following and compile a 1-page
competitive briefing:

1. Salesforce's current pricing for mid-market (500-2000 seat companies)
2. Their most common user complaints (check G2, Capterra, Reddit)
3. Their recent product announcements (last 6 months)
4. 3 specific questions I could ask to expose gaps our product solves

Format: executive brief, scannable, bullets where possible.
Max 400 words. Flag anything you're uncertain about.</code></pre>
              </div>
              <h2>Processing your own documents</h2>
              <p>Got a 200-page RFP to review? A 50-page contract? A year of meeting notes?</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Read the RFP in /documents/rfp-acme-2024.pdf.
Extract:
1. All requirements labeled "mandatory" — list them verbatim
2. Evaluation criteria and their weights
3. Submission deadline and format requirements
4. Any red flags (unusual terms, tight timelines, vague scope)
5. The 3 requirements that best match our core capabilities

Output as a structured brief. Quote page numbers for each point.</code></pre>
              </div>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>Quote page numbers</strong>
                  Always ask Claude to cite where it found information. This lets you verify the important stuff without re-reading the whole document.
                </div>
              </div>
              <h2>Multi-source synthesis</h2>
              <p>The most powerful workflow: combine multiple sources into one coherent picture.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>I have three sources in /research/:
- analyst-report.pdf (industry analysis)
- customer-interviews.docx (12 customer conversations)
- competitor-pricing.xlsx (pricing comparison data)

Synthesize these into a market positioning document that:
1. States our strongest differentiated value props (from customer interviews)
2. Shows where we're priced vs market (from the pricing data)
3. Identifies the 2 biggest market opportunities (from analyst report)
4. Recommends our go-to-market emphasis for Q1

Back every claim with a specific source. Flag contradictions
between sources.</code></pre>
              </div>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Build Your Own Research Brief</span>
                </div>
                <div class="exercise-body">
                  <p>Pick an upcoming meeting, decision, or project that requires research. Write a prompt that asks Claude to produce a briefing document for it. Use the four-element framework from Module 2.</p>
                  <div class="exercise-prompt">Think about: What sources exist? What format serves the reader? What decisions does this brief need to enable? What would make it wrong or incomplete?</div>
                  <button class="reveal-btn" onclick="revealAnswer(this)">See the checklist for a great research prompt</button>
                  <div class="exercise-reveal">
                    <div class="exercise-reveal-label">Research prompt checklist</div>
                    <ul>
                      <li>Specified the sources (files, URLs, or research areas)</li>
                      <li>Defined exactly what to extract or find</li>
                      <li>Set output format and length constraints</li>
                      <li>Named the reader (who will use this brief)</li>
                      <li>Asked Claude to flag uncertainty or contradictions</li>
                      <li>Included a verification step (page numbers, source citations)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m3l2",
          title: "Automating Reports and Documents",
          duration: "11 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 3 — Real Work Workflows</div>
              <h1 class="lesson-title">Automating Reports and Documents</h1>
              <p class="lesson-intro">If you produce the same type of document repeatedly — status reports, meeting notes, performance summaries — you should only build it once. Here's how.</p>
            </div>
            <div class="lesson-body">
              <h2>The CLAUDE.md trick for documents</h2>
              <p>Every project can have a CLAUDE.md file — a persistent instruction set that Claude reads automatically when it starts in that folder. For report automation, this is your template.</p>
              <p>Create a folder for your reports. Add a CLAUDE.md that describes your standard format. Now every time you run Claude in that folder, it already knows the format.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">CLAUDE.md — Weekly Status Report</span></div>
                <pre><code># Weekly Status Report Template

## Format
All reports use this structure:
1. **Executive Summary** (2-3 sentences, what happened this week)
2. **Key Metrics** (table: metric | this week | last week | delta)
3. **Wins** (bullet list, max 5, start with impact not activity)
4. **Blockers** (bullet list, owner and deadline for each)
5. **Next Week** (3 priorities only)

## Tone
- Direct and data-driven
- No passive voice
- Numbers over adjectives ("23% increase" not "significant increase")
- Write for someone reading on their phone

## Data Sources
- Metrics live in /data/weekly-metrics.csv
- Project updates in /projects/*.md
- Always pull actual numbers, never estimate</code></pre>
              </div>
              <p>Now your weekly prompt is just:</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Generate this week's status report using the data in /data/.</code></pre>
              </div>
              <h2>The data-to-document pipeline</h2>
              <p>Raw data in → formatted document out. This is the most common corporate use case.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Read /data/sales-nov.csv. Generate a board-ready summary with:

- Revenue: actual vs budget (this month and YTD)
- A clean table: top 10 deals closed, rep name, amount, close date
- Pipeline health: deals by stage, total value, average age
- One paragraph "CEO narrative" explaining the month's story

Save as /reports/nov-board-summary.md
After saving, verify the totals in the table match the raw data.</code></pre>
              </div>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>Save the output, not just the chat</strong>
                  Always tell Claude to save its output to a file. The chat disappears when you close it. The file doesn't.
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m3l3",
          title: "Email and Communication at Scale",
          duration: "9 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 3 — Real Work Workflows</div>
              <h1 class="lesson-title">Email and Communication at Scale</h1>
              <p class="lesson-intro">Writing emails isn't the bottleneck — thinking about what to say and how to say it is. Claude handles both.</p>
            </div>
            <div class="lesson-body">
              <h2>The context-rich email prompt</h2>
              <p>Generic prompts produce generic emails. The trick is loading context — who this person is, the history, what you want them to do, what you want to avoid.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Write an email to James Park, VP of Procurement at Acme Corp.

Context:
- We've been in a pilot with them for 3 months
- The pilot went well but they've gone quiet for 6 weeks
- Their Q1 budget cycle closes Jan 31
- Our champion is Lisa Chen (she's CC'd on our previous threads)
- We have a competing offer from a rival expiring on our end Jan 15

Objective: Re-engage, create urgency without being pushy,
get a meeting on the calendar before Jan 20.

Constraints:
- Under 150 words
- Don't mention the competing offer directly
- Warm but professional tone
- Specific ask: 30-min call next week

Write 2 versions: one more direct, one more relationship-focused.
I'll pick the one that fits the moment.</code></pre>
              </div>
              <h2>Processing inbound email</h2>
              <p>If you export your inbox (or paste in a batch of emails), Claude can triage and draft responses.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                <pre><code>Read the emails in /inbox/monday.txt.
For each email:
1. One-line summary of what they want
2. Priority: urgent / normal / can wait
3. Draft a response (if response needed)

Flag anything that needs my personal judgment before sending.
Format each entry as:
FROM: [sender]
SUMMARY: [one line]
PRIORITY: [level]
DRAFT: [response or "No response needed"]</code></pre>
              </div>
              <div class="callout warning">
                <span class="callout-icon">⚠️</span>
                <div class="callout-body">
                  <strong>Always review before sending</strong>
                  Claude drafts, you approve. Never set up a workflow where Claude sends emails autonomously without your review. Your name is on it.
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: "m4",
      title: "Building Tools Without Code",
      lessons: [
        {
          id: "m4l1",
          title: "What 'Building a Tool' Actually Means",
          duration: "8 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 4 — Building Tools Without Code</div>
              <h1 class="lesson-title">What "Building a Tool" Actually Means</h1>
              <p class="lesson-intro">You don't need to understand code to direct Claude to build things for you. You just need to understand what you want the tool to do.</p>
            </div>
            <div class="lesson-body">
              <h2>The shift in mindset</h2>
              <p>Most people think building software requires learning to code. That's no longer true. What it requires is understanding the <em>problem</em> clearly enough to explain it to someone who can implement it. Claude can implement it.</p>
              <p>Your job is to think like a product manager: define what the tool does, what the inputs are, what the outputs are, what the edge cases are. Claude writes the code.</p>
              <h2>Examples of tools non-technical people have built with Claude Code</h2>
              <ul>
                <li>A script that watches a shared Dropbox folder and sends a Slack message when new files appear</li>
                <li>A weekly tool that reads a CSV of leads, looks up each company online, and scores them by fit</li>
                <li>A document formatter that takes messy client input and outputs a clean proposal template</li>
                <li>A dashboard that reads from three internal spreadsheets and produces one summary view</li>
                <li>An email parser that extracts specific data from incoming vendor invoices into a tracking sheet</li>
              </ul>
              <h2>The tool-building prompt structure</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Template</span></div>
                <pre><code>Build a tool that [does X].

Input: [what it receives — files, a folder, user input, etc.]
Output: [what it produces — a file, a message, a report]
Process: [the steps it takes, in order]

Edge cases to handle:
- [what if the input is empty or wrong]
- [what if a file doesn't exist]

When it's done, test it with [specific test case] and
show me the output. Then explain how to run it in 2 sentences.</code></pre>
              </div>
              <div class="callout info">
                <span class="callout-icon">ℹ️</span>
                <div class="callout-body">
                  <strong>The "explain how to run it" step is critical</strong>
                  Always ask Claude to give you a simple 2-sentence explanation of how to use whatever it built. You shouldn't need to read code to operate your own tools.
                </div>
              </div>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Design a Tool for Your Workflow</span>
                </div>
                <div class="exercise-body">
                  <p>Think of one repetitive task in your work that follows a consistent pattern. Write the tool-building prompt for it using the template above — without worrying about whether it's technically possible. It almost certainly is.</p>
                  <button class="reveal-btn" onclick="revealAnswer(this)">See a worked example</button>
                  <div class="exercise-reveal">
                    <div class="exercise-reveal-label">Worked example: meeting notes processor</div>
                    <div class="code-block">
                      <div class="code-block-header"><span class="code-lang">Prompt</span></div>
                      <pre><code>Build a tool that processes raw meeting notes into
a structured follow-up document.

Input: A text file of messy meeting notes (path provided by user)
Output: A formatted .md file saved to /output/ with the same name

Process:
1. Extract attendees (lines starting with names/initials)
2. Extract decisions made (look for "decided", "agreed", "confirmed")
3. Extract action items (look for "will", "to do", "action:")
4. Write an executive summary (2 sentences)
5. Structure output: Summary → Attendees → Decisions → Actions

Edge cases:
- If no action items found, say "No action items recorded"
- If notes are under 100 words, flag as possibly incomplete

Test it with any .txt file in my current folder.
Then explain how to run it in 2 sentences.</code></pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m4l2",
          title: "Automations That Run Themselves",
          duration: "10 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 4 — Building Tools Without Code</div>
              <h1 class="lesson-title">Automations That Run Themselves</h1>
              <p class="lesson-intro">The most powerful Claude Code setups don't require you to be there. Here's how to build workflows that run on a schedule.</p>
            </div>
            <div class="lesson-body">
              <h2>Headless mode: Claude without the chat</h2>
              <p>Claude Code has a mode called headless mode — you can pass it a prompt and it runs, produces output, and exits. No interface, no interaction. This lets you schedule it like any other program.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Terminal</span></div>
                <pre><code>claude -p "Read /data/leads.csv, score each lead by fit
criteria in /config/scoring.md, and save the scored list
to /output/scored-$(date +%Y-%m-%d).csv"</code></pre>
              </div>
              <p>Run that on a schedule and you have an automatic daily lead-scoring system. No engineering team required.</p>
              <h2>Scheduling on Mac (cron)</h2>
              <p>Ask Claude to set this up for you:</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt to Claude</span></div>
                <pre><code>Set up a cron job that runs this command every weekday at 8am:
claude -p "Read /reports/data.csv and generate /reports/daily-summary.md"

Walk me through each step. Check if cron is already configured
on my system first.</code></pre>
              </div>
              <h2>Scheduling on Windows (Task Scheduler)</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt to Claude</span></div>
                <pre><code>Help me set up a Windows Task Scheduler task that runs
a Claude Code command every Monday at 9am.
The command is: claude -p "[your prompt here]"
Walk me through the Task Scheduler UI steps.</code></pre>
              </div>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>Start simple</strong>
                  Build one scheduled task, run it manually first to confirm the output, then schedule it. Don't automate something you haven't verified works correctly.
                </div>
              </div>
              <h2>What's worth automating</h2>
              <p>The sweet spot for scheduled automation: tasks that are <strong>predictable in structure, variable in content</strong>.</p>
              <ul>
                <li>Daily data pulls from a consistent source</li>
                <li>Weekly summary reports from accumulating logs</li>
                <li>Regular monitoring and alerting ("email me if X happens")</li>
                <li>Nightly cleanup and organization of a shared folder</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "m5",
      title: "Power Features",
      lessons: [
        {
          id: "m5l1",
          title: "Plan Mode: Think Before You Act",
          duration: "7 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 5 — Power Features</div>
              <h1 class="lesson-title">Plan Mode: Think Before You Act</h1>
              <p class="lesson-intro">For complex tasks, you don't want Claude to start doing things immediately. You want it to think first, show you the plan, and only proceed when you approve.</p>
            </div>
            <div class="lesson-body">
              <h2>What Plan Mode does</h2>
              <p>When you activate Plan Mode (press <strong>Shift+Tab</strong> twice), Claude analyzes your request and produces a step-by-step plan before touching anything. You see exactly what it's going to do, in what order, to which files. You approve, then it executes.</p>
              <p>This is critical for any task where a mistake is costly or hard to reverse.</p>
              <h2>When to use it</h2>
              <ul>
                <li>Any time Claude will modify many files</li>
                <li>Before running automations for the first time</li>
                <li>When the task is complex enough that you're not sure what "done" looks like</li>
                <li>When the stakes are high (client-facing outputs, financial data)</li>
              </ul>
              <h2>How to activate it</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Keyboard</span></div>
                <pre><code>Shift + Tab  →  cycles through: Normal → Plan Mode → Auto-Accept</code></pre>
              </div>
              <p>You'll see "Plan Mode" appear in the interface. Now describe your task — Claude will respond with a plan, not actions. Review it, ask questions, refine it. When you're satisfied, press Shift+Tab again to exit Plan Mode and Claude will execute.</p>
              <div class="callout warning">
                <span class="callout-icon">⚠️</span>
                <div class="callout-body">
                  <strong>Don't skip this for big tasks</strong>
                  The 2 minutes you spend reviewing a plan saves the 20 minutes you'd spend fixing an unexpected result. Use it liberally.
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m5l2",
          title: "Custom Commands: Your Personal Shortcuts",
          duration: "8 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 5 — Power Features</div>
              <h1 class="lesson-title">Custom Commands: Your Personal Shortcuts</h1>
              <p class="lesson-intro">Any prompt you run more than twice should become a slash command. Here's how to build your own library.</p>
            </div>
            <div class="lesson-body">
              <h2>What a custom command is</h2>
              <p>A slash command is a reusable prompt stored in a file. Instead of typing (or copy-pasting) a long prompt every time, you type <code>/weekly-report</code> and Claude knows exactly what to do.</p>
              <h2>Creating your first command</h2>
              <p>Create a file in <code>.claude/skills/</code> with a <code>.md</code> extension. The filename becomes your command name.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">.claude/skills/weekly-report.md</span></div>
                <pre><code>---
name: weekly-report
description: Generate the weekly status report from current data
---

Read all files in /data/weekly/.
Generate the weekly status report following the format in CLAUDE.md.
Save output to /reports/week-of-$DATE.md.
After saving, confirm the file was created and show me the first 5 lines.</code></pre>
              </div>
              <p>Now in any Claude Code session, type <code>/weekly-report</code> and it runs.</p>
              <h2>Commands that take arguments</h2>
              <p>Use <code>$ARGUMENTS</code> in your command file to accept input:</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">.claude/skills/brief.md</span></div>
                <pre><code>---
name: brief
description: Generate a research brief on any company
---

Research $ARGUMENTS and produce a 1-page competitive brief.
Include: company overview, key products, pricing if public,
recent news, and 3 questions to ask in a sales conversation.
Save to /briefs/$ARGUMENTS.md</code></pre>
              </div>
              <p>Usage: <code>/brief Salesforce</code> or <code>/brief "Acme Corp"</code></p>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Build Your Command Library</span>
                </div>
                <div class="exercise-body">
                  <p>List 3 prompts you use (or would use) repeatedly. Convert each into a <code>.claude/skills/</code> file. Start with the one that would save you the most time this week.</p>
                  <button class="reveal-btn" onclick="revealAnswer(this)">See a starter library</button>
                  <div class="exercise-reveal">
                    <div class="exercise-reveal-label">Useful starting commands for knowledge workers</div>
                    <ul>
                      <li><code>/daily-summary</code> — summarize today's notes and emails into action items</li>
                      <li><code>/meeting-prep [person]</code> — research a person before a meeting</li>
                      <li><code>/review-doc [file]</code> — review a document for clarity, gaps, and action items</li>
                      <li><code>/draft-email [context]</code> — draft an email with full context prompt loaded</li>
                      <li><code>/weekly-report</code> — generate your standard weekly report</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m5l3",
          title: "MCP: Connecting Claude to Your Tools",
          duration: "10 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 5 — Power Features</div>
              <h1 class="lesson-title">MCP: Connecting Claude to Your Tools</h1>
              <p class="lesson-intro">Claude can connect directly to the tools your team already uses — Slack, Notion, GitHub, Jira, Google Drive. Here's how.</p>
            </div>
            <div class="lesson-body">
              <h2>What MCP is</h2>
              <p>MCP (Model Context Protocol) is a standard that lets Claude connect to external services. Once connected, Claude can read from and write to those services as naturally as it reads local files.</p>
              <p>Instead of exporting a Notion page to a file so Claude can read it, Claude just reads it directly. Instead of Claude drafting a Slack message that you copy-paste, Claude can post it directly (with your approval).</p>
              <h2>Adding an MCP server</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Terminal — adding GitHub</span></div>
                <pre><code>claude mcp add --transport http github https://api.githubcopilot.com/mcp/</code></pre>
              </div>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Terminal — adding Notion</span></div>
                <pre><code>claude mcp add notion npx -y @notionhq/notion-mcp-server</code></pre>
              </div>
              <p>Each MCP server will walk you through authentication — usually you create an API key in the service and paste it in.</p>
              <h2>What you can do once connected</h2>
              <p><strong>With Notion:</strong></p>
              <ul>
                <li>"Read our product requirements page and identify all unresolved questions"</li>
                <li>"Create a new project page using our standard template"</li>
                <li>"Update the status of all items in the Q1 roadmap to 'In Review'"</li>
              </ul>
              <p><strong>With GitHub:</strong></p>
              <ul>
                <li>"Summarize all open PRs assigned to me"</li>
                <li>"Find all issues labeled 'bug' opened in the last 7 days"</li>
                <li>"Review PR #247 and comment on any obvious issues"</li>
              </ul>
              <p><strong>With Slack:</strong></p>
              <ul>
                <li>"Summarize what happened in #product-updates today"</li>
                <li>"Draft a message to the #sales channel about the new pricing"</li>
              </ul>
              <div class="callout info">
                <span class="callout-icon">ℹ️</span>
                <div class="callout-body">
                  <strong>Check the MCP registry</strong>
                  There are hundreds of pre-built MCP servers. Run <code>claude mcp search [toolname]</code> to see if your tool already has one.
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: "m6",
      title: "Working Smarter",
      lessons: [
        {
          id: "m6l1",
          title: "Building Your Personal CLAUDE.md",
          duration: "9 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 6 — Working Smarter</div>
              <h1 class="lesson-title">Building Your Personal CLAUDE.md</h1>
              <p class="lesson-intro">The highest-leverage thing you can do is build a CLAUDE.md that makes Claude deeply familiar with who you are and how you work. Here's the framework.</p>
            </div>
            <div class="lesson-body">
              <h2>Two levels of CLAUDE.md</h2>
              <p>There are two places your CLAUDE.md can live:</p>
              <ul>
                <li><strong>~/.claude/CLAUDE.md</strong> — global, applies to every session you run</li>
                <li><strong>./CLAUDE.md</strong> — project-level, applies when you're in that specific folder</li>
              </ul>
              <p>Your global CLAUDE.md should capture who you are and how you think. Your project CLAUDE.md captures everything specific to that project.</p>
              <h2>What belongs in your global CLAUDE.md</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">~/.claude/CLAUDE.md — template</span></div>
                <pre><code># About Me
- Role: [your job title and what you actually do]
- Industry: [your industry and company type]
- Key stakeholders: [who you present to, what they care about]

# Communication Preferences
- Tone: [how you like to communicate: direct / formal / casual]
- Length: [how long you like responses to be]
- Format: [bullet points / prose / tables / your preference]

# How I Work
- I prefer options over one answer when there are tradeoffs
- Always tell me if you're uncertain about something
- Flag when you need more information before proceeding

# What I Don't Want
- No filler phrases ("Great question!", "Certainly!")
- Don't over-explain things I already understand
- Don't add warnings I didn't ask for</code></pre>
              </div>
              <h2>What belongs in a project CLAUDE.md</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">./CLAUDE.md — project template</span></div>
                <pre><code># Project: [Name]

## Context
[2-3 sentences about what this project is, why it matters]

## Key Files
- /data/ — raw source data (never modify originals)
- /output/ — all generated files go here
- /templates/ — standard formats to follow

## Output Rules
[Your specific formatting and style requirements]

## Things Claude Should Always Do
- [Project-specific rules]

## Things to Never Do
- [Project-specific restrictions]</code></pre>
              </div>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>The test for a good CLAUDE.md line</strong>
                  If Claude would do the right thing without a line, delete it. Every line should prevent a real mistake or enforce a real preference. Keep it lean.
                </div>
              </div>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Exercise</span>
                  <span class="exercise-title">Write Your Global CLAUDE.md</span>
                </div>
                <div class="exercise-body">
                  <p>Open Terminal, run <code>claude</code>, and say: "Help me write my global CLAUDE.md. Ask me questions about how I like to work, what my role is, and what frustrates me about AI output. Then draft it."</p>
                  <p>Let Claude interview you. The result will be a personalized instruction set that makes every future session better.</p>
                </div>
              </div>
            </div>
          `
        },
        {
          id: "m6l2",
          title: "Putting It All Together: Your First System",
          duration: "15 min",
          content: `
            <div class="lesson-header">
              <div class="lesson-module-label">Module 6 — Working Smarter</div>
              <h1 class="lesson-title">Putting It All Together: Your First System</h1>
              <p class="lesson-intro">Everything you've learned in this course connects into a single repeatable workflow. Let's build it.</p>
            </div>
            <div class="lesson-body">
              <h2>The system</h2>
              <p>We're going to build a personal intelligence system that:</p>
              <ol>
                <li>Runs every Monday morning</li>
                <li>Reads your notes from last week</li>
                <li>Generates a priority brief: wins, open loops, and this week's focus</li>
                <li>Sends it to a file you review over coffee</li>
              </ol>
              <p>This is a 20-minute build that gives you a meaningful ritual back every week.</p>
              <h2>Step 1: Create your notes folder</h2>
              <p>Create a folder structure: <code>~/work/notes/</code> for daily notes, <code>~/work/output/</code> for generated reports.</p>
              <h2>Step 2: Create the project CLAUDE.md</h2>
              <p>In <code>~/work/</code>, create a CLAUDE.md with your weekly review format.</p>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">~/work/CLAUDE.md</span></div>
                <pre><code># Weekly Review System

## Output Format
Generate a "Weekly Intelligence Brief" with:

**LAST WEEK**
- 3 biggest wins (be specific, include impact)
- Open loops (anything unresolved that needs to move)
- Things I said I'd do that I didn't (honest)

**THIS WEEK**
- Top 3 priorities (in order of importance, not urgency)
- Meetings that need prep
- One thing to protect time for

## Rules
- Be direct. No soft language.
- If notes are sparse, say so — don't pad.
- Max 400 words total.
- Highlight anything that seems urgent in bold.</code></pre>
              </div>
              <h2>Step 3: Create the slash command</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">~/work/.claude/skills/weekly-review.md</span></div>
                <pre><code>---
name: weekly-review
description: Generate weekly intelligence brief from notes
---

Read all files in ~/work/notes/ modified in the last 7 days.
Generate my Weekly Intelligence Brief following the CLAUDE.md format.
Save to ~/work/output/brief-$(date +%Y-%m-%d).md.
Print the brief after saving.</code></pre>
              </div>
              <h2>Step 4: Schedule it</h2>
              <div class="code-block">
                <div class="code-block-header"><span class="code-lang">Prompt to Claude — one time setup</span></div>
                <pre><code>Set up a cron job that runs every Monday at 7:30am:
cd ~/work && claude -p "$(cat .claude/skills/weekly-review.md)"

Walk me through setting this up on my system.</code></pre>
              </div>
              <h2>Step 5: Maintain the system</h2>
              <p>The system compounds. The more consistently you take notes, the more useful the brief becomes. The more you refine the CLAUDE.md format, the more it matches how you think.</p>
              <div class="callout tip">
                <span class="callout-icon">💡</span>
                <div class="callout-body">
                  <strong>Start this week</strong>
                  Don't wait for perfect notes. Start with 3 bullet points a day. The system works even with minimal input — and it gets better as the habit compounds.
                </div>
              </div>
              <div class="exercise-card">
                <div class="exercise-header">
                  <span class="exercise-badge">Final Exercise</span>
                  <span class="exercise-title">Your 30-Day Challenge</span>
                </div>
                <div class="exercise-body">
                  <p>For the next 30 days: every time you do something manually that Claude could do, stop. Build the prompt or command instead. Log what you automate.</p>
                  <p>At the end of 30 days, calculate the time you've reclaimed. Most people find 3-6 hours per week.</p>
                  <div class="exercise-prompt">Your challenge: Identify one thing today — right now — that you'll never do manually again. Build the prompt for it before this window closes.</div>
                </div>
              </div>
            </div>
          `
        }
      ]
    }
  ]
};

// ─── STATE ─────────────────────────────────────────────────────────────────────
const state = {
  currentLesson: null,
  completed: new Set(JSON.parse(localStorage.getItem('completed') || '[]')),
  allLessons: []
};

// Flatten all lessons
COURSE.modules.forEach(m => m.lessons.forEach(l => state.allLessons.push(l)));

// ─── INIT ──────────────────────────────────────────────────────────────────────
function initCourse() {
  renderSidebar();
  const savedLesson = localStorage.getItem('currentLesson') || state.allLessons[0].id;
  loadLesson(savedLesson);
}

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  let html = '';
  COURSE.modules.forEach((mod, mi) => {
    html += `<div class="sidebar-section"><div class="sidebar-section-label">Module ${mi + 1} — ${mod.title}</div></div>`;
    mod.lessons.forEach(lesson => {
      const isDone = state.completed.has(lesson.id);
      html += `
        <button class="sidebar-lesson ${isDone ? 'done' : ''}"
                id="nav-${lesson.id}"
                onclick="loadLesson('${lesson.id}')">
          <span class="lesson-icon">${isDone ? '✓' : '○'}</span>
          <span class="lesson-title-text">${lesson.title}</span>
          <span class="lesson-duration">${lesson.duration}</span>
        </button>`;
    });
  });
  nav.innerHTML = html;
  updateProgress();
}

function updateProgress() {
  const total = state.allLessons.length;
  const done = state.completed.size;
  const pct = Math.round((done / total) * 100);

  const fill = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `${done}/${total} lessons`;
}

// ─── LOAD LESSON ───────────────────────────────────────────────────────────────
function loadLesson(lessonId) {
  const lesson = state.allLessons.find(l => l.id === lessonId);
  if (!lesson) return;

  state.currentLesson = lessonId;
  localStorage.setItem('currentLesson', lessonId);

  // Update sidebar active state
  document.querySelectorAll('.sidebar-lesson').forEach(el => el.classList.remove('active'));
  const navEl = document.getElementById('nav-' + lessonId);
  if (navEl) {
    navEl.classList.add('active');
    navEl.scrollIntoView({ block: 'nearest' });
  }

  // Find module for breadcrumb
  let modTitle = '';
  COURSE.modules.forEach(m => {
    if (m.lessons.find(l => l.id === lessonId)) modTitle = m.title;
  });

  // Render breadcrumb
  const breadcrumb = document.getElementById('topbar-breadcrumb');
  if (breadcrumb) breadcrumb.innerHTML = `<span>${modTitle}</span> › ${lesson.title}`;

  // Render content
  const content = document.getElementById('course-content');
  if (content) {
    content.innerHTML = lesson.content + renderLessonNav(lessonId);
    content.scrollTop = 0;
  }

  // Update complete button
  const completeBtn = document.getElementById('complete-btn');
  if (completeBtn) {
    completeBtn.textContent = state.completed.has(lessonId) ? '✓ Completed' : 'Mark Complete';
    completeBtn.className = 'mark-complete-btn' + (state.completed.has(lessonId) ? ' done' : '');
  }
}

function renderLessonNav(lessonId) {
  const idx = state.allLessons.findIndex(l => l.id === lessonId);
  const prev = state.allLessons[idx - 1];
  const next = state.allLessons[idx + 1];

  return `
    <div class="lesson-nav">
      <div>
        ${prev ? `<button class="lesson-nav-btn" onclick="loadLesson('${prev.id}')">← ${prev.title}</button>` : '<div></div>'}
      </div>
      ${next ? `<button class="lesson-nav-btn next" onclick="markCompleteAndNext()">Next: ${next.title} →</button>` : '<button class="lesson-nav-btn next" onclick="markComplete()">Finish Course ✓</button>'}
    </div>`;
}

// ─── COMPLETION ────────────────────────────────────────────────────────────────
function markComplete() {
  if (!state.currentLesson) return;
  state.completed.add(state.currentLesson);
  localStorage.setItem('completed', JSON.stringify([...state.completed]));
  renderSidebar();
  loadLesson(state.currentLesson);
}

function markCompleteAndNext() {
  markComplete();
  const idx = state.allLessons.findIndex(l => l.id === state.currentLesson);
  const next = state.allLessons[idx + 1];
  if (next) setTimeout(() => loadLesson(next.id), 150);
}

// ─── UTILITIES ─────────────────────────────────────────────────────────────────
function copyCode(btn) {
  const code = btn.closest('.code-block').querySelector('code');
  navigator.clipboard.writeText(code.innerText).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
  });
}

function revealAnswer(btn) {
  const reveal = btn.nextElementSibling;
  reveal.classList.toggle('visible');
  btn.textContent = reveal.classList.contains('visible') ? 'Hide answer' : btn.dataset.originalText || 'Show answer';
  if (!btn.dataset.originalText) btn.dataset.originalText = btn.textContent;
}

// ─── CURRICULUM ACCORDIONS (landing page) ──────────────────────────────────────
function toggleModule(el) {
  const item = el.closest('.module-item');
  item.classList.toggle('open');
}

// ─── LANDING PAGE SCROLL TO COURSE ─────────────────────────────────────────────
function startCourse() {
  window.location.href = 'course.html';
}

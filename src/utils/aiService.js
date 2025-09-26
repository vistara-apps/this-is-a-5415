import OpenAI from 'openai'

// Initialize OpenAI with environment variable or demo mode
const openai = process.env.NODE_ENV === 'production' && process.env.VITE_OPENAI_API_KEY 
  ? new OpenAI({
      apiKey: process.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true
    })
  : null

// Demo responses for when API is not available
const demoResponses = {
  ideas: `🎯 BLOG POST IDEAS:

1. "The Ultimate Guide to [Niche] for Beginners: What I Wish I Knew Starting Out"
2. "5 Common [Niche] Mistakes That Are Costing You Results (And How to Fix Them)"
3. "From Zero to Hero: My Personal Journey in [Niche] and What It Taught Me"
4. "The Hidden Psychology Behind [Niche]: What Experts Don't Tell You"
5. "Weekly [Niche] Habits That Changed My Life (30-Day Challenge)"

📱 SOCIAL MEDIA POST IDEAS:

1. Quick tip carousel: "3 Things I Learned About [Niche] This Week"
2. Behind-the-scenes: "My morning routine for [niche success]"
3. Question post: "What's your biggest challenge with [niche]? Let's solve it together!"
4. Myth-busting reel: "Common [niche] myths vs. reality"
5. Before/after transformation post with lessons learned

🎥 VIDEO SCRIPT CONCEPTS:

1. "Reacting to My Own [Niche] Content From 1 Year Ago"
2. "Following [Niche Expert]'s Advice for 30 Days - Here's What Happened"
3. "5-Minute [Niche] Challenge: Beginners vs. Experts"
4. "Reading Hate Comments About [Niche] and Responding Constructively"
5. "Day in the Life of Someone Obsessed with [Niche]"`,

  repurpose: `📱 TWITTER/X THREADS:

🧵 Thread: Key insights from your content (1/7)

1/ The biggest misconception about [topic] is that it's complicated. Here's why it's actually simpler than you think:

2/ Most people focus on the wrong metrics. Instead of [common approach], try [better approach]

3/ The game-changer for me was realizing that [key insight from your content]

4/ Here's a simple framework you can use starting today: [simplified version]

5/ Pro tip: [actionable advice from your content]

6/ The results speak for themselves: [specific outcome or benefit]

7/ What's your experience with [topic]? Drop your thoughts below! 👇

📸 INSTAGRAM POSTS:

Carousel Post (5 slides):
Slide 1: Hook - "The [topic] mistake 90% of people make"
Slide 2: The Problem - [main issue from your content]
Slide 3: The Solution - [your approach/method]
Slide 4: The Results - [benefits/outcomes]
Slide 5: Call to Action - "Save this post and try it today!"

Caption: "I used to struggle with [topic] until I discovered this simple truth... [condensed version of your main point] Which tip will you try first? Comment below! 💬"

💼 LINKEDIN VERSION:

"After years in [industry/field], I've learned that [main insight from your content].

Most professionals think [common belief], but the data shows [your perspective].

Here's what actually works:

→ [Key point 1]
→ [Key point 2]  
→ [Key point 3]

The bottom line: [main takeaway]

What's been your experience with [topic]? I'd love to hear your thoughts in the comments.

#[RelevantHashtag] #[Industry] #[Topic]"

🎵 TIKTOK/YOUTUBE SHORTS SCRIPT:

Hook (0-3s): "POV: You just discovered the [topic] secret that experts don't want you to know"

Problem (3-10s): "Everyone tells you to [common advice], but here's why that doesn't work..."

Solution (10-25s): "[Your main solution/insight] and here's exactly how to do it..."

Proof (25-30s): "I tried this and [result/outcome]"

CTA: "Follow for more [niche] tips that actually work!"`,

  prompts: `💬 ENGAGEMENT PROMPTS FOR YOUR CONTENT:

🔥 CONVERSATION STARTERS:
• "What's your biggest takeaway from this? Let me know in the comments!"
• "Have you experienced this too? Share your story below!"
• "Which point resonated with you most? Comment 1, 2, or 3!"
• "What would you add to this list? Drop your suggestions! 👇"
• "Tag someone who needs to see this!"

❓ THOUGHT-PROVOKING QUESTIONS:
• "What's one thing you wish you knew about [topic] when you started?"
• "If you could only choose one tip from this post, which would it be and why?"
• "What's been your experience with [specific aspect of your content]?"
• "How has your perspective on [topic] changed over time?"
• "What's the biggest challenge you're facing with [topic] right now?"

🎯 POLL-STYLE PROMPTS:
• "Team A or Team B? Let me know where you stand!"
• "Quick poll: Do you prefer [option 1] or [option 2]? Vote in the comments!"
• "Rate this advice from 1-10 and tell me why!"
• "What percentage of people do you think actually do this? Guess below!"

💡 ACTIONABLE PROMPTS:
• "Try this today and report back! I want to hear your results!"
• "Save this post and let me know when you've implemented tip #3!"
• "Comment 'DONE' when you've completed the first step!"
• "Who's going to join me in trying this challenge? Say 'I'M IN!'"
• "Screenshot this and share your progress in your stories - tag me!"

🤝 COMMUNITY BUILDING:
• "Let's help each other out! Share your [topic] win from this week!"
• "Drop your best [topic] tip below to help fellow creators!"
• "What's one resource that changed your [topic] game? Share it!"
• "Who's your [topic] inspiration? Tag them and share why!"
• "Let's create a thread of [topic] advice - add yours below!"

🔄 FOLLOW-UP PROMPTS:
• "Want me to dive deeper into point #2? Let me know!"
• "Should I make a full tutorial on this? Comment YES!"
• "What aspect of [topic] should I cover next?"
• "Any questions about this process? Ask away!"
• "Would you like a part 2 to this post? Tell me what to include!"`
}

export async function generateIdeas({ keywords, targetAudience, contentType }) {
  // Use demo response if no API key available
  if (!openai) {
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay
    return demoResponses.ideas.replace(/\[Niche\]/g, keywords).replace(/\[niche\]/g, keywords.toLowerCase())
  }

  try {
    const prompt = `Generate creative content ideas for the niche: "${keywords}"
    ${targetAudience ? `Target audience: ${targetAudience}` : ''}
    Content type focus: ${contentType}
    
    Please provide:
    - 5 blog post titles that would engage this audience
    - 5 social media post ideas 
    - 5 video script concepts
    
    Make the ideas specific, actionable, and tailored to the niche. Focus on providing value and solving real problems.`

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
      max_tokens: 1000,
      temperature: 0.8,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to generate ideas')
  }
}

export async function repurposeContent({ content, platforms }) {
  // Use demo response if no API key available
  if (!openai) {
    await new Promise(resolve => setTimeout(resolve, 2500)) // Simulate API delay
    return demoResponses.repurpose
  }

  try {
    const platformList = platforms.join(', ')
    const prompt = `Take this long-form content and repurpose it for ${platformList}:

"${content}"

Please create platform-specific versions optimized for:
${platforms.map(p => `- ${p.charAt(0).toUpperCase() + p.slice(1)}`).join('\n')}

For each platform, consider:
- Character limits and format constraints
- Platform-specific audience behavior
- Optimal engagement tactics
- Visual content suggestions where relevant

Make each version unique and optimized for maximum engagement on that specific platform.`

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
      max_tokens: 1500,
      temperature: 0.7,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to repurpose content')
  }
}

export async function generateCommentPrompts({ topic, contentType }) {
  // Use demo response if no API key available
  if (!openai) {
    await new Promise(resolve => setTimeout(resolve, 1800)) // Simulate API delay
    return demoResponses.prompts.replace(/\[topic\]/g, topic)
  }

  try {
    const prompt = `Generate engaging comment prompts for content about: "${topic}"
    Content type: ${contentType}
    
    Create prompts that will:
    - Encourage meaningful discussion
    - Boost engagement and comments
    - Build community
    - Generate valuable user-generated content
    
    Include different types:
    - Questions that spark conversation
    - Call-to-action prompts
    - Poll-style engagement
    - Community building prompts
    - Follow-up questions
    
    Make them specific to the topic and content type, and ensure they're genuinely interesting to the audience.`

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
      max_tokens: 1200,
      temperature: 0.8,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to generate comment prompts')
  }
}
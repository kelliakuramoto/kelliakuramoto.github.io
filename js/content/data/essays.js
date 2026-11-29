// =====================================================
// ESSAYS  (kind: 'article'; the URL kind stays "article" so old #mymind/article/... links keep working)
// Add an essay: copy an entry, give it a unique `id`, write blocks. That is all.
//   id, title, subheader, date (YYYY-MM-DD)
//   links?: ['definition:x', 'book:y', ...]  explicit connections (optional)
//   locked?: true   opening the essay asks for the password (js/knowledge/access.js); stays open until the page is reloaded
//   blocks: paragraph | heading | subheading | quote | underline | image | divider | list | numbered-list | thought | transcript
//   A `transcript` block is one line of a conversation, in Geist Mono on the same grey as a thought or quote:
//     { type: 'transcript', speaker: 'Steve', text: '...' }   laid out as "Steve:" in a column with the words beside it.
//     (no `speaker`: the words alone, lined up under the others. "\n\n" in `text` starts a new paragraph for the same speaker.)
//   Consecutive transcript blocks sit together in one card. Inside a thought's `blocks` it works the same way (see thoughts.js).
//   For notes, put the same `list` / `numbered-list` blocks inside a thought's `blocks`: they show in handwriting on the grey card.
//   A `thought` block is a thought card written right here (the same card as on the Consume page, see thoughts.js):
//     { type: 'thought', text: 'what you wrote', date: '2026-11-25' }
//     { type: 'thought', date: '2026-11-25', blocks: [ { type: 'quote', text: '...', highlight: '...', url: 'https://...' },
//                                                      { type: 'paragraph', text: '...' } ] }
//   (use `text` OR `blocks`; `date` is optional. It belongs to this essay only and does not appear anywhere else.)
//   width: 'half' | 'three-quarters' | 'full' (optional, default 'half') on an `image` or `thought` block: 'half' is one Consume column wide, centered in the text; 'three-quarters' is three quarters of the text, centered; 'full' fills the text.
//
// Linking from inside text (works in every `text` and list item):
//   [[definition:free-bread]]      -> the item with that kind and id (always write the kind, like `parent` and `links`)
//   [[book:letters-to-a-young-poet|Letters to a Young Poet]]   -> custom link words (media is written by its `type`)
//   [[url:https://example.com|the words]]   -> a link to any web page (opens in a new tab; http and https only)
//   [[article:life-is-a-sprint#INVEST in your life|the words]]   -> an essay or experiment opened at one of its headings (a `heading` or `subheading` block; capitals and punctuation don't matter)
// Bold and italic (every `text` and list item): **bold words**  and  *italic words*  (on one line; links can go inside)
// Every [[kind:id]] link is two-way: the target automatically lists this essay too. A [[url:...]] link connects nothing.
// =====================================================
export const ESSAYS = [
    // Love, trust, and hostage situations
    {
      id: 'love-and-hostage-situations',
      title: 'I want to go on a run',
      subheader: 'Love can look a lot like a hostage situation',
      date: '2026-11-28',
      locked: true,
      blocks: [
        { type: 'paragraph', text: 'One of my best friends (let’s call her Rei) recently [[question:cc0719e5-c7f4-45e5-8302-ac77f3349c8e|asked her boyfriend what her fatal flaw was]]. This concept had never occurred to me before and I thought it was a really good question. I don’t have a boyfriend, so I asked her.' },
        { type: 'paragraph', text: 'We were walking through Prospect Park on the last weekend of October, the air felt like the first bite of a honeycrisp apple from the local farmers market and there was an unusual number of Jewish Orthodox families taking professional family portraits regardless of where we were in the park. Honestly, I can’t blame them, it was a beautiful day in New York City.' },
        { type: 'paragraph', text: 'Rei paused for a second and then said, “I think your fatal flaw is that you don’t value yourself the same as the people in your life”. I immediately responded with “That’s a cop out, that’s a cop out”. I told her my fatal flaw was that I’m too nosy. This has downstream effects where I can’t seem to walk away even if I know how things will end because I have to see for myself, I have to play the tape to the end. While this urge is very much real, the more time that has passed, the more I think she’s right.' },
        { type: 'paragraph', text: 'Later that night we were walking back from dinner and she asked if I still wanted to go on a run the next morning. She then followed up with the statement “I would like to get 8 hours of sleep”.  I didn’t realize this until after, but in that moment my [[definition:operating-system|operating system]] had run a program of my assumptions, which resulted in my interpretation of her statement of “I would like to get 8 hours of sleep” as “I don’t want to go on a run”.' },
        { type: 'paragraph', text: 'We then spent the next 30 minutes in a silted, one way volley of her trying to ask what I wanted and me being stubborn and withholding about the fact that I did indeed want to go on a run; but not wanting to tell her because I was afraid that my wants would conflict with hers. And so I thought it was just best for everyone if I didn’t say anything at all.' },
        { type: 'paragraph', text: 'I know that this is not a healthy form of communication, I’m just recounting what was happening in my brain.' },
        { type: 'paragraph', text: 'This conversation continued even after we got home and there was one point where I asked Rei “How did we even get here?”. She then proceeded to reverse the Russian nesting doll of our entire conversation up until that point, and yet we both felt like the question had not truly been answered.' },
        { type: 'paragraph', text: 'I knew that I was withholding what I wanted because Rei was right: I don’t value myself the same as others, and I don’t place my wants on the same level as the people I love. And Rei wasn’t the only one of my friends to point this out. Earlier this year for my birthday, almost all of my friends, in their cards to me said something along the lines of “We love you for who you are, I hope you can see yourself the way we do someday”.' },
        { type: 'paragraph', text: 'This past year, I had become increasingly aware of the negative effects of always putting other’s needs above my own and I knew this wasn’t a behaviour I wanted to persist anymore. I remember listening to this [[url:https://open.spotify.com/episode/0wtffMCkSWvPluetaGaY1P?si=XyRTWCU6R5Km1gRajfsrDg|Andrew Huberman podcast with Martha Beck]] where she uses a “spider love” metaphor. She explains that “If you say to a spider, how do you feel about flies? It would say, oh, I love them. And it expresses that love by immobilizing them, wrapping them up and injecting them with poison and then sucking out their life force whenever it needs them. [...]. And when you are a fly and you meet a spider, and you give your whole self to this person, you find yourself starved of your own validation. Your kindness to your true self. And you’ve given it all to the other person, and that’s when it will not work.” ' },
        { type: 'paragraph', text: 'And after hearing this (I was on a walk at the time), I stopped in the middle of the sidewalk because I realized: I am the fly.' },
        { type: 'quote', text: 'You are one of those people who loves so deeply. That you want the joy of the beloved more than you want your own joy. And that is not love. That is a hostage situation.' },
        { type: 'paragraph', text: 'For my whole life I had created this model in my mind that if I could give everyone that I loved whatever they needed, they would never leave me. But what’s even more irrational is that I don’t even view the way I receive love in this manner. I would never expect anyone to continually give me anything in order for me to stay. I stay because I love them, not because they give me something in return. And in the wise words of my therapist: **Why are you any different?**' },
        { type: 'paragraph', text: 'I can remember the moment in the conversation when I thought to myself **"Nothing changes, if nothing changes”**. So I took a breath, I told myself “Mama didn’t raise a bitch” and I told Rei, “I would like to go on a run”. Within 2 minutes we had come up with a plan that met both of our needs and as it turns out, my assumption that Rei didn’t want to go on a run wasn’t even true.' },
        { type: 'paragraph', text: 'Afterwards when we were [[article:life-is-a-sprint-2|running a retrospective]] on what had just happened, and I told her that I felt really stupid because it was actually really hard for me to tell her what I wanted. She paused for a second and then, “No I understand, I get like that too. When I was younger, my sister told me that I should never say how I really felt because all that mattered was how my mom felt. That taught me that it wasn’t safe for me to tell people that I love what I needed”.' },
        { type: 'paragraph', text: 'You know that meme where there’s 4 images of a brain and they’re all just increasing until it finally blows up. That’s what this moment felt like where everything about how I viewed love suddenly made sense. Because when you grow up attuning to the needs of a parent, always scanning to sense any changes to their moods, seeing if you need to diffuse the situation, you learn that love is being a fly to the spider who is your parent.' },
        { type: 'paragraph', text: 'But I don’t want this definition of love, not for myself at least. And after this realization I asked Rei why she kept the conversation going. I think most people who have just given up and gone to bed and I wouldn’t have even blamed them. But Rei said simply “I kept asking questions because I didn’t have the answers, I didn’t know you wanted.” I chucked and said “Yeah that’s because I wasn’t giving it to you”.' },
        { type: 'paragraph', text: 'Rei then asked me if there’s anything she could do in the future to make it easier for me to voice my needs and I sat there staring at this beautiful human, grateful that I get to call her my best friend and I said **“No, but thank you for continually asking questions because you cared enough to know what I wanted.”**' },
        { type: 'paragraph', text: 'I’m still working on not being a fly. I’m still bad at having hard conversations with friends because I’m afraid that if I tell them how I feel they’ll decide that’s too much and leave. I’m still bad at not jumping to fix any little inconvenience in my mother’s life because I’m still desperate for her love, even after all these years.' },
        { type: 'paragraph', text: 'And I know that 24 years of running the same program on loop won’t get overridden in a day. But I’m grateful that at least I’m aware of it now and I’m even more grateful that I have people in my life who care enough to help me rewrite a new path.' },
      ],
    },
    // Some infinites are bigger than other infinities
    {
      id: 'my-meaning-in-life',
      title: 'Some infinites are bigger than other infinities',
      subheader: 'How I defined the  meaning of life',
      date: '2026-11-27',
      blocks: [
        { type: 'paragraph', text: 'If you were a book nerd born in the early 2000s (like me) you’ve probably read [[url:https://www.goodreads.com/en/book/show/25856606-the-fault-in-our-stars|The Fault in our Stars]] by John Green. There’s a famous line that has been reposted many times on Tumblr and Instagram and Pinterest and it goes' },
        { type: 'quote', text: 'Some infinities are bigger than other infinities' },
        // { type: 'image', src: 'images/Writing/some-infinities-are-bigger.jpg', alt: 'Some infinites are bigger than other infinities' },
        { type: 'paragraph', text: 'Growing up I was obsessed with this quote but to be completely honest I had no idea what it meant. I could tell that it was supposed to be metaphorical and poetic, but my 12 year old brain couldn’t quite decrypt Green’s secret message' },
        { type: 'paragraph', text: 'I sit before you, 12 years later, and can confidently say that I’ve finally cracked the code.' },
        { type: 'heading', text: 'Part 1: Noticing' },
        { type: 'paragraph', text: 'When I first moved to the city post-graduation, I was riding the high of never having to submit an assignment on Canvas again and basking in the freedom of being able to order an overpriced cappuccino anytime I wanted. That lasted about a month. And what I was left with was this singular, dreadful feeling: **Is this it?**' },
        { type: 'paragraph', text: 'Initially I was confused, I kept asking myself: Isn’t this what I had worked for my entire life? To graduate college, become financially independent, live in my own apartment, and work a “big girl” job in the city?' },
        { type: 'paragraph', text: 'And yet, it just didn’t feel right.' },
        { type: 'paragraph', text: 'On top of all of this, the two core pieces of my identity that had defined me for the last 21 years ceased to exist: I was no longer a student and I was no longer an athlete. So not only was I doubting every decision I had made up until this point, but I wasn’t even sure who “I” was anymore. I really hoped that this was just a phase, but it kept gnawing at my mind every couple months and eventually I couldn’t ignore the questions anymore' },
        { type: 'quote', text: 'Who am I? What is the meaning of life?' },
        { type: 'heading', text: 'Part 2: Questioning' },
        { type: 'paragraph', text: 'During this time, I started listening to a ton of podcasts and reading a bunch of books, but the information I was consuming was a bit too abstract, a bit too far removed. I wanted to know what people around me were thinking. It was almost like an impulse, I couldn’t stop myself from asking, I needed to know.' },
        { type: 'paragraph', text: 'What I found interesting was that many people had the same feeling of “Is this it?”. Somehow we had all arrived at this similar sense of aimlessness in our lives, but when I probed further, curious about how they defined their identity or what their goals in life were, I was almost always met with shoulder shrugs or media trained responses like “Make a lot of money”.' },
        { type: 'thought', width: 'three-quarters', text: 'As I was asking people about their goals and what successes look like, I started to notice patterns in the answers and the clear association with corporate-business-like KPI metrics. I wanted to plot their responses visually and I think seeing where my answer was in comparison to others gave me my first indication that what I want out of life might be different than those around me. \n\nMy answer at the time (and still is), If you believe that [[project:photobook|you are the average of the five people you spend the most time with]], then I want to be in the top 5 of as many of the people I love.' },
        { type: 'paragraph', text: 'After a couple months of asking the question [[thought:ben-okri-quote|“What does success mean to you?”]] I was growing impatient with my method of crowdsourcing, none of the answers ever tasted quite right in my mouth. I think it was around this time when I stumbled across [[url:https://vanschneider.com/quotes|Tobias van Schneider]]’s website and one of the quotes that stuck out to me was by Carl Jung' },
        { type: 'quote', text: 'The world will ask you who you are, and if you don’t know, the world will tell you' },
        { type: 'heading', text: 'Part 3: Investigating' },
        { type: 'paragraph', text: 'And so I started compiling a list of answers to the question “Who am I?”. At first it was mostly a list of values that I had inherited from my parents but overtime this list grew the longer I spent thinking about [[quote:maybe-fulfillment|what really mattered to me.]]' },
        // { type: 'image', src: 'images/Writing/who-am-i.jpg', alt: 'List of things I believe and who I want to be' },
        { type: 'paragraph', text: 'I remember listening to Trevor Noah’s podcast with [[podcast:brooks-are-we-happy-yet|Arthur C. Brooks: Why Humans Are So Bad at Being Happy]], specifically when they talk about the differences between East versus West philosophy and how that influenced the art they created, but really their meaning in life, about success. He said that westerners think of things as starting from nothing, a blank canvas and through their own initiative they come into existence. Westerners think that if you’re going to have enough, add more, add more, add more. But in the east, they understand that things are already in existence and it’s their job to chip away the last piece of Jade until it’s perfect to reveal what’s been inside the whole time. And that means they take away. They are subtracting.' },
        { type: 'paragraph', text: 'I was quite struck by this eastern philosophy and I decided I wanted to experiment with all the things I could chip away in my own life. So I just slowly started subtracting things: conveniences, assumptions, opinions, trying to test if their absence had any lasting effect.' },
        { type: 'paragraph', text: 'At the same time, AI was becoming increasingly prevalent at my work but I found myself somewhat resistant to using it at first. I kept thinking about this talk from a design conference I had attended the year before, [[podcast:designing-for-play|Designing for play and friction in a fast-paced world with Michelle Lee]]. Lee’s main message was that a slower, counterintuitive approach against designing for algorithmic efficiency can create more meaningful and joyful experiences. [[question:11333350-c29d-429e-9445-cda3acdc50d1|**Meaning is constructed from the process of doing]], from complexity, ambiguity, time, and effort.**' },
        { type: 'heading', text: 'Part 4: Grappling' },
        { type: 'paragraph', text: 'At this point if you’re wondering how this all relates to The Fault In Our Stars, I promise it comes around. About a month ago my roommate asked me, "Do you think you would be satisfied if you died tomorrow?" And I thought about it for a second, and I said “Yes”. Her immediate response was “Why?”' },
        { type: 'paragraph', text: 'As I was responding I realized that I could confidently state what mattered to me. Over the course of this year, I had been subtracting, and subtracting, and subtracting. And what I was left with was a few things that I could hold in the palm of my hand, that I believed to be the [[quote:essence-of-something|essence of who I am]].' },
        { type: 'paragraph', text: 'I want to strive to be the best daughter, the best friend, and the best version I can be. I want to help people. **I want to do something extraordinary in this world, not to be remembered, but simply because I have the opportunity and responsibility to at least try.**' },
        { type: 'paragraph', text: 'And the beautiful thing about all of these is that they cannot be checked off like an item on my to do list. They are [[poem:life-is-not-a-race|frameworks for who I want to be, forever ongoing]]. If I were to die tomorrow I would be content because I know that I had lived my life in constant pursuit of these goals. The only real question is when is my time up? Hopefully the longer time I spend on this earth, the more I am able to fulfill my intentions, but as John Green already knew “Some infinites are bigger than other infinites”. Every life holds an infinite, immeasurable amount of depth and value, no matter how long it existed.' },
        { type: 'heading', text: 'Part 5: Reckoning' },
        { type: 'paragraph', text: 'A couple days later, I was sitting at work and I don’t know even know what triggered it, maybe my [[definition:operating-system|operating system]]’s compiler finally turned on, but it was as if every single piece of media that I had consumed, every thought I ever wrote down, every question I ever had was translated into an output that I could finally understand' },
        { type: 'quote', text: 'There is no meaning of life, there is only *my* meaning in *my* life' },
        { type: 'paragraph', text: 'I am deeply grateful for the [[quote:perhaps-pursue-that|ability and privilege to decide how I want to define my life]]. I hope to have the courage to live this life. I hope to make my parents proud.' },
        { type: 'paragraph', text: 'If you’ve read up until this point, I want to thank you for being generous with your time. I know that it is finite and it means a lot that you would spend any amount of it reading the inner workings of my mind. And so I present to you:' },
        { type: 'paragraph', text: 'My meaning in life' },
        { type: 'list', items: [
          'Experimenting and gathering as much data as you can',
          'Identifying what you were encoded to do',
          'Finding people who speak your language',
          'Showing up and cheering on the people you love',
          'Exploring all the ways you can be generous',
          'Being honest with yourself and with others',
          'Trying to believe what others already know to be true',
          ] 
        }, 
        { type: 'paragraph', text: 'but also, [[poem:the-gardener|don’t forget about the little things]]' },
        { type: 'list', items: [
          'Long walks in the park on a sunny day',
          'Simmered kabocha in dashi and soy sauce',
          'Little free libraries',
          'Working out with my dad at the YMCA',
          'Greek yogurt with overripe persimmon',
          'Calling long distance friends to catch up',
          ] 
        },
      ],
    },
    // Writing for the reader
    {
      id: 'writing-for-the-reader',
      title: 'Writing for the reader',
      subheader: 'Who am I writing for?',
      date: '2026-11-12',
      blocks: [
        { type: 'paragraph', text: 'When I was in New York a couple weeks ago, my friend took me to the Strangers Project. It’s a collection of letters written in response to the question: What’s it like being you? It started during the pandemic and has been popping up in various spots around the city. After 20 minutes I had already laughed (physically out loud), cried, and related to many of the letters that I read.' },
        { type: 'paragraph', text: 'Over time I noticed a theme, people answered to this question in very similar ways:' },
        { type: 'list', items: [
          'a journal entry, time stamping that exact moment in their life',
          'a confession of their greatest fears',
          'a celebration of their biggest accomplishment',
          ] 
        }, 
        { type: 'paragraph', text: 'But surprisingly the most common letter was **advice or pre-requisitely, learnings from their own life.**' },
        { type: 'paragraph', text: 'One person went as far to say: “I’m wondering what to write that will have the most impact for the readers” and that felt very “breaking the 4th wall”-esque. I thought it was quite an odd response when asked about yourself and it made me a bit sad to realize that this urge to impart wisdom- to create a legacy or sense of permanence- was probably born out of a feeling of disconnectedness from their own lives. I remember walking out of the exhibit and my friend asked me if I wanted to write a letter. I responded with “No, the people who matter to me know how I feel about them.”' }, 
        { type: 'thought', width: 'three-quarters', text: 'I think if she had asked me this question a couple months earlier my response might have been different, but I had just recently had made a [[project:photobook|photobook of thank you notes to the people in my life]] and shared it with them. I can honestly say there’s nothing I’m more proud of than that and I plan to make one every year for as long as I can.' },
        { type: 'paragraph', text: 'The reason I brought this project up is because I’m starting to publish my writing on the internet (not that anyone is reading it but still) and I’m not sure who I’m writing for anymore. Writing for me has always been this private act, mainly to just calm the voices in my head and for future versions of myself to look back on and glimpse into a memory of who I used to be. Sometimes I write conversationally, as if I’m writing a letter to a version of myself that’s different from who I am today and sometimes I write quite factually, as a way to record-keep a memory that I’m worried I might forget. But lately I’ve been finding myself [[question:57db1e83-a04d-4bd9-8e77-134da6c4c23f|editing my mind and writing for the reader]], adding in generic shared experiences to seem more relatable, or structuring my essays in a way that connect the intro paragraph to some life altering conclusion.' },
        { type: 'paragraph', text: 'I just keep thinking to myself: [[question:57db1e83-a04d-4bd9-8e77-134da6c4c23f|**Who am I writing for?**]]' },
        { type: 'paragraph', text: 'I don’t edit my writing, the same way that I don’t edit my photos, or edit my appearance: because I’m lazy; but also because, as my father so aptly described me “take me as I am”. I tell my friends all the time, I don’t think I’m going to wear makeup on my wedding day, because it just wouldn’t feel like me. And if I’m not willing to edit my appearance on what everybody deems “the happiest day of your life.” I sure as shit am not going to edit my writing for hypothetical readers that I may or may not know, who may or may not read it.' },
        { type: 'paragraph', text: 'I will not deny that there is benefit in writing for the reader and I myself have read many articles that I have found propounding moving or sparked an engaging conversation between my friends. [[thought:ben-okri-quote|But I kind of think it’s something that’s a byproduct of the process]], rather than the reason to do it. I think there is a greater beauty in craft, in finding your voice, one that is truly yours, and if people happen to speak your language then it’s [[definition:free-bread]].' },
        { type: 'paragraph', text: 'I cannot write for everyone, I can only write for myself and hope that I have spoken in a way that is heard by those who want to listen. [[article:my-meaning-in-life#part-5-reckoning|Maybe life is just a long process of finding people who speak your language]]. It’s not the worst way to live.' },
      ],
    },
  // I don’t believe in giving advice
  {
    id: 'no-advice',
    title: 'I don’t believe in giving advice',
    subheader: 'My response when asked: What should I do?',
    date: '2026-09-24',
    blocks: [
      { type: 'heading', text: 'What should I do?' },
      { type: 'paragraph', text: 'If you ask me what you should do in any situation my answer will always be the same, you should do what you want to do.' },
      { type: 'paragraph', text: 'Before, when my friends came to me for advice, I used to think deeply about what I thought was the best course of action given all of the conditions of the situation . But after a while, I noticed that I was always left with this sour and unsatisfying taste in my mouth. I later recognized this to be the result of my friend’s utter lack of acknowledgement of my advice, and indeed doing the complete opposite of what I said to do.' },
      { type: 'paragraph', text: 'I want to pause here and recognize two things. First, I no longer believe in "telling people what to do" and that was a mismatched expectations on my part. I now intentionally frame everything as a suggestion and they can take or leave as much as they want. I do not presume to have the respect or authority over anybody to tell what to do. Second, I have 100% in the past and probably will in the future, asked for "advice" from my friends and completely ignored what they said. I know my sister can definitely attest to this. This is all to say that I am not immune to the same actions that I get annoyed with in others. But I am trying to communicate what I need in any situation, even if most of the time it’s just for someone to listen.' },
      { type: 'paragraph', text: 'Going back to the original thread, I stopped giving advice because what I realized was that my friends weren’t asking for advice, but for assurance. They wanted permission to do what they want to do, and more often than not, they wanted permission to continue persisting the behavior that got them into the predicament in the first place. And so, I give them it.' },
      { type: 'paragraph', text: 'I do so because sometimes you win and sometimes you learn. Sometimes you have to play the tape to the very end to know that this wasn’t the path for you. As Rainier Maria Rilke said in "[[book:letters-to-a-young-poet|Letters to a Young Poet]]"'},
      { type: 'quote', text: 'Do not now seek the answers, which cannot be given you because you would not be able to live them. And the point is, to live everything. Live the questions now.' },
      { type: 'paragraph', text: 'Hindsight will always be 20/20 and you can’t blame your past self for “not knowing better”. You quite literally could not have known. Just because you have a hypothesis, doesn’t mean that you shouldn’t run the experiment. In fact, it is probably an huge indicator that you should.'},
      { type: 'paragraph', text: 'All that we can do in life is make the best decisions we can, with the most amount of information that we have at the time. And the only way to get more information in life is by living it.' },
      { type: 'heading', text: 'What would you do?' },
      { type: 'paragraph', text: 'Now, if someone were to ask me what I would do in that situation, I still don’t believe in giving advice.' },
      { type: 'paragraph', text: 'Growing up, I always asked my dad for advice. And honestly, I would have done whatever he told me. He could have told me to drive my car off a cliff and I would have done it. But whenever I asked him what I should do, he never gave me a straight answer.' },
      { type: 'paragraph', text: 'Instead, my dad would always walk me through his framework of thinking, what factors he considered, why something was more important than another, and how that led to his ultimate decision in that situation. He taught me how to think, not what to think, and that is one of the most important lessons I’ve learned from him to this day.' },
      { type: 'paragraph', text: 'My father understood much earlier than I did that you cannot tell anyone what to do. There is a subtle but importance difference between mimicking a behavior and embodying it: you can always tell when someone’s heart isn’t in it.'},
      { type: 'paragraph', text: 'I’ve found my life to be a lot less mystifying the less advice that I gave and the more support I offered. I think at the end of the day, all most of us want in life is know that we’re not crazy, we’re not alone, and that we’re allowed to mess up sometimes.' },
      { type: 'paragraph', text: 'I really believe that any decision that you can learn from, will be the right decision for you.' },
      { type: 'quote', text: 'Sometimes you win, sometimes you learn.' },
    ],
  },
  // Life is a sprint (part 2)
  {
  id: 'life-is-a-sprint-2',
  title: 'Life is a sprint (part 2)',
  subheader: 'Running a retrospective on my decisions',
  date: '2026-10-28',
  blocks: [
    { type: 'paragraph', text: 'If there’s one thing I’m passionate about in life its walking. And naturally I get a lot of questions about what I do on my walks.' },
    { type: 'paragraph', text: 'For reference, I walk anywhere between 6-10 miles on the weekdays and 12-15 miles on the weekends; which as I’m saying this out loud sounds like a lot but trust me it’s not as hard as you think if you live in a city with poor public transport and get motion sick easily.' },
    { type: 'paragraph', text: 'Anyways, I usually respond with either listening to a podcast, calling a friend to catch up, or figuring out the logistics of my day which actually takes up a surprising amount of time.' },
    { type: 'thought', width: 'three-quarters', text: 'For example, let’s say I know that I have to be at this place at this time and it takes me 17 minutes to walk a mile; How far are the two places from each other? What is the route with the least amount of hills? Do I need to stop for food on the way because I know I’m going to be hungry… you get the idea.' },
    { type: 'paragraph', text: 'But my favorite thing to think about is when I’m walking back from hanging out with my friends and I run a retrospective of our hang out.' },
    { type: 'paragraph', text: 'If you don’t know what a retrospective is, that’s probably a good thing but essentially it’s a meeting where people come together and look back on the complete work during a set period of time, evaluate what went well, what failed, and how to improve for the future. It’s like mindfulness, but for tech companies.' },
    { type: 'paragraph', text: 'But in my case, instead trying to figure out how to be more efficient, I ask myself questions like:' },
    { type: 'list', items: [
      'How do I feel after hanging out with them?',
      'Do I think I showed up as a good friend that day?',
      'Did my actions align with my beliefs and values?',
    ] }, 
    { type: 'paragraph', text: 'And if any of the answers are no, I execute a root cause analysis and ask myself the 5 why’s? Which is a UX research method where when someone gives you an answer, you respond with why, and then when they answer, you respond with why again and this keeps going until you’ve identity the root cause (I know crazy where the name comes from).' },
    { type: 'paragraph', text: 'If this all sounds a bit weird in theory, let me give you a good example. So one day my friends and I were doing the Crosstown Trail and every mile, we made a letter of the word with our bodies, so that at the end we could collage them together. During this walk, I was telling one of my friends that the day before I was dancing in public and my other friend told me to stop, which annoyed me for a couple reasons' },
    { type: 'numbered-list', items: [
      'Just because he might have felt embarrassed doesn’t mean that I should feel embarrassed too',
      'I don’t like being told what to do and more importantly [[article:no-advice|I don’t believe that you should tell someone what to do]] especially if it’ not harming anyone, which my dancing wasn’t',
    ] }, 
    { type: 'paragraph', text: 'So about 20 minutes go by and its now time for us to make the “W” in Crosstown and we weren’t quite sure how we were going to make the letter or how many people we would need. So my friend (the original one I was telling the story about dancing in public to) started to ask this couple nearby if they could take the photo for us. In that moment I had a very immediate reaction when I said “No, don’t do that, we can take the photo ourselves”.' },
    { type: 'paragraph', text: 'Afterwards, I felt quite bad about the whole thing and I spent a long time trying to figure out why I reacted that way. I was aware that it was extremely contradictory for me to tell my friend not to do something after just telling them that I get upset when someone tells me what to do.' },
    { type: 'paragraph', text: 'So I ran a retrospective.' },
    { type: 'paragraph', text: 'I asked myself why I believed that it was wrong to tell other people what to do and after confirming that is still what I believed, I asked myself why I think I responded in that way: Was it because of embarrassment? Was it because I didn’t want to burden a stranger by asking them to take our photo? Was it because I had already figured out that we had enough people to to take the photo and didn’t need to ask anyone else?' },
    { type: 'paragraph', text: 'I think in the end I concluded that I probably just felt embarrassed, but what was more important was that in the process of deconstructing this whole interaction I was able to confirm one of my core beliefs, identify when I acted contradictory, store data of how I felt when I act against them, and create a trigger in my [[definition:operating-system|operating system]] for the next time I feel embarrassed to take a second and think about why, instead of immediately acting so that I can guard against in the future.' },
    { type: 'paragraph', text: 'After writing all of that, I know it sounds like a lot but what I can say is that I’ve found this practice to be extremely helpful in the moments when I feel like my life isn’t my own and I feel like I’m sitting in the passenger seat of a car that is my life, watching the streets go by, heading towards some [[article:life-is-a-sprint#invest-in-your-life|pre-programmed destination that I’m not really sure is where I even want to end up at.]]' },
    { type: 'paragraph', text: 'Because if we both agree that your life is the sum of all the decisions you’ve ever made, I’d like to at least know why I’m making the decisions that I’m making. So that at the end of it, even if I don’t accomplish everything I wanted to or everything I think I should have done, I can at least say that it was mine.' },
  ],
  },
  // Life is a sprint
  {
  id: 'life-is-a-sprint',
  title: 'Life is a sprint',
  subheader: 'What UX design has taught me about life',
  date: '2025-08-15',
  blocks: [
    { type: 'paragraph', text: 'Whenever someone asks me what I do for work I’m a bit reluctant to give them my actual job title because as soon as I say “designer” they immediately think that I can draw or paint or do anything remotely artistic (which would be super cool) but then I have to quickly explain that I’m not an artist in the traditional sense and instead of drawing characters, I design experiences.' },
    { type: 'heading', text: 'Copy and paste' },
    { type: 'paragraph', text: 'One of the main roles in my job description is designing the end to end experience of a digital product. Immediately, my first 2 questions are: **What problem are we trying to solve? And where does the experience begin?**' },
    { type: 'paragraph', text: 'There’s quite a bit of problem solving involved in my day to day that most people would be surprised to hear. I spend a lot of time thinking about different ways a bad actor could leverage a feature for harm; or how a good actor might get lost in their journey and ensuring the experience is architected in a way that’s intuitive for them all of them to find their way to their end goal. The most gratifying feeling of my job is knowing that you created something that helped someone, no matter how small.' },
    { type: 'paragraph', text: 'And after 2 years what I didn’t realize is how much of what I do at work has been copied and pasted into my life without me even realizing,' },
    { type: 'list', items: [
      'Continually asking myself “What problem are we trying to solve” has helped me to view all obstacles in this manner. Approaching disagreements not from the perspective of whose to blame, but rather from a place of collaboration. I really believe that we can work together and reach an end state that enables both of us to achieve our goals, even if that solution might not be obvious at first.',
      'Thinking through the entire flow of an experience and begging the question of where does this begin has enabled me to question the origin of my decisions. Knowing which core value has shaped my decision and being able to identify when there is a disconnectedness has been extremely important as I try to tackle this larger question of who am I?',
      'Helping my team’s QA engineer uncover all of the edge cases within a feature has led me to stress test all of the possible outcomes of a decision. I have felt more confident in the decisions I make because I know that all perspectives were taken into account.',
      'Deciding what and how much information to display on a screen during  a user’s journey has sharpened my ability to think about when and how to have tough conversations with friends. Sometimes more information isn’t always a good thing and sensing when someone might not be receptive to feedback can save a lot of energy.',
      'Presenting my work to be critiqued each week with product managers, other designers, or business stakeholders has taught me to release my ego and attachment to the work. Understanding how to digest feedback and improve is an iterative process that I continue to do both in my work and in life. I believe that there’s always room to grow, even if you’re growing sideways. ',
    ] }, 
    { type: 'paragraph', text: 'This whole process has made me think about transferability of skills and I wonder: **How many other parts of myself that I’ve inherited from the other identities that I hold?**' },
    { type: 'heading', text: 'INVEST in your life' },
    { type: 'paragraph', text: 'Apart from skills that I’ve integrated, another thing I didn’t anticipate was how the structure of my work mirrored the way I structured my life. ' },
    { type: 'paragraph', text: 'In many tech companies teams work in sprints, which are a fixed time period during which engineers are assigned user stories that build to features, which make up epics, and eventually roll up to an entire product. User stories are defined as the smallest unit of work in Agile software development and they often follow a framework called INVEST. Independent, Negotiation, Valuable, Estimable, Small and Testable. The details don’t really matter, but the reason that this method was so widely adopted was because engineers saw the benefits of Agile: flexibility, adaptability, and continuous rapid feedback.' },
    { type: 'paragraph', text: 'I think one of the biggest realizations I had was this one moment, maybe 2 months post graduation, and I was sitting in my apartment in San Francisco with my "big girl" tech job and on the surface I had achieved everything I had ever wanted. But as I sat there, I was overcome with this frightening thought that [[article:my-meaning-in-life#part-1-noticing|this didn’t feel anything like how I thought it would.]] I realized I had spent so much time laser focused on sticking to my 8 year roadmap with no detours, from freshman year of high school to college graduation, that I never stopped to consider what happens after.' },
    { type: 'paragraph', text: 'I knew that if I wanted to make changes in my life, I needed to start small and keep iterating.' },
    { type: 'quote', text: 'If something feels too hard to do, it just means the first step isn’t small enough.' },
    { type: 'paragraph', text: 'I learned that if you don’t break your life into bite size chunks then, you’re making roadmaps for 5 years out and there’s room to modify your goals, adjust based on feedback, or even stop and take a step back to ask yourself: Is that what I want?' },
    { type: 'paragraph', text: 'There’s another quote that has stuck with me, I can’t remember where I heard it first but it says.' },
    { type: 'quote', text: 'I don’t know where I’m going, but I know how to get there.' },
    { type: 'paragraph', text: 'I’ve tried to reframe my mindset around goals from specific items to check off a list to [[article:my-meaning-in-life#part-4-grappling|following a framework]] that enables me to experience as many things as I want and allowing the feedback guide my next step. [[thought:tim-cook-quote|I’m not sure what my life is going to look like in 5 or 10 years]], but I know that I will have learned a lot, I hope you do too.' },
  ],
  },
];

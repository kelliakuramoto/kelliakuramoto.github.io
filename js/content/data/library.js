// =====================================================
// LIBRARY  (kind: 'media'; the Consume board)
// Add, remove or reorder items. Layout and book colours are automatic.
//   book:    { type, title, by, image?, color? }
//   podcast: { type, show, episode, minutes, progress?, image? }
//   poem:    { type, title, by, image }
//   quote:   { type, text, highlight?, by }
// Every item may have:
//   id      every item has one: a short, stable name that links use ('<type>:<id>', e.g. 'book:letters-to-a-young-poet'). Give each new item one,
//           and don't change it once something links to it.
//   url     external link (not for quotes)
//   description  a sentence or two on why it is here, shown under the item on its Consume detail page
//   links   ['definition:operating-system', 'article:no-advice', ...] connect it to anything.
//           Essays that write [[book:this-id]] (the item's own `type`) are connected automatically; you don't repeat them here.
// WHAT CONNECTIONS DO ON THE CONSUME BOARD
//   An item with anything attached (quotes, definitions, thoughts, questions, essays, experiments) gets:
//     - HOVER: small sticky notes slide out from behind the cover on the top, right and left edges, one per attached item
//              coloured by kind: quote yellow, definition blue, thought pink, question orange, essay green, a book/podcast/poem purple.
//     - CLICK: a Consume detail page (header CONSUME) with everything attached, in random order, on the 4-column board.
//              Definitions, questions and essays on that page open their Knowledge page.
//              [ VIEW ] next to the title opens the item's own `url`.
//   `parent: '<type>:<id>'` on any item (a quote, book, podcast, poem) says "I belong to that item": it is NOT on the board,
//   it shows as a card on the parent's detail page, and the parent shows on its page too. One parent per item.
//   Write a parent/child relationship on the CHILD, pointing at its parent; never list children on the parent. A child can be any media (quote, book, podcast, poem), a thought or a definition.
//   To bring it back onto the board later, change the word `parent` to `links` (a plain two-way link, still on the board).
//   An item with nothing attached is a plain card that links to its `url`.
//   Attach things by adding `links: [...]` here, by linking to this item from a thought (see thoughts.js),
//   or by writing [[book:this-id]] in an essay or definition.
// =====================================================
export const LIBRARY = [
  {
    type: 'podcast',
    id: 'what-now',
    description: 'One of my favorite podcasts for when I’m on a long walk, I want a good laugh, and something for my mind to chew on.\n\nI am in awe at the ease to which Trevor is able to distill his guests down to their essence and his ability to translate complex concepts into moments from everyday life. I strive to embody these characteritics one day. ',
    show: 'Trevor Noah',
    episode: 'What Now? With Trevor Noah',
    image: 'images/Consume/what-now.png',
    url: 'https://www.youtube.com/channel/UChGkulntbV_b0FPYSLBXWNg',
  },
  {
    parent: 'podcast:what-now',
    type: 'podcast',
    id: 'boroditsky-language-changes-personality',
    show: 'What Now? With Trevor Noah',
    episode: 'Lera Boroditsky: How Language Secretly Changes Your Personality',
    minutes: 111,
    progress: 21,
    image: 'images/Consume/what-now.png',
    url: 'https://youtu.be/UVhAceBQmpY?si=Xk2LRWulUE9_W7gx',
    links: ['definition:cost-of-translation']
  },
  {
    parent: 'podcast:what-now',
    type: 'podcast',
    id: 'brooks-are-we-happy-yet',
    show: 'What Now? With Trevor Noah',
    episode: 'Arthur C. Brooks: Why Humans Are So Bad at Being Happy',
    minutes: 127,
    progress: 98,
    image: 'images/Consume/what-now.png',
    url: 'https://www.youtube.com/watch?v=xHZmw3JhT48',
  },
  {
    parent: 'podcast:what-now',
    type: 'book',
    id: 'born-a-crime',
    title: 'Born a Crime: Stories from a South African Childhood',
    by: 'Trevor Noah',
    color: '#1d3a2b',
    image: 'images/Consume/born-a-crime.jpg',
    url: 'https://www.goodreads.com/book/show/29780253-born-a-crime',
  },
  {
    type: 'book',
    id: 'everything-is-tuberculosis',
    title: 'Everything is Tuberculosis',
    by: 'John Green',
    color: '#1d3a2b',
    image: 'images/Consume/everything-is-tuberculosis.jpg',
    url: 'https://www.goodreads.com/book/show/220341389-everything-is-tuberculosis',
  },
  {
    type: 'podcast',
    id: 'art-of-learning',
    show: 'Huberman Lab',
    episode: 'The Art of Learning & Living Life | Josh Waitzkin',
    minutes: 197,
    progress: 62,
    image: 'images/Consume/huberman-lab.png',
    url: 'https://www.youtube.com/watch?v=wAnDWfEIwoE'
  },
  {
    type: 'quote',
    id: 'strong-opinions-loosely-held',
    text: 'Strong opinions, loosely held.',
    highlight: 'loosely held',
    by: 'Unknown'
  },
  {
    parent: 'podcast:radical-neighbouring',
    type: 'poem',
    id: 'sun-never-says',
    title: 'Sun Never Says',
    by: 'Hafiz',
    image: 'images/Consume/the-sun-never-says.webp',
  },
  {
    type: 'poem',
    id: 'the-gardener',
    description: 'A poem that asks whether I’ve lived enough. It’s linked to the quote I turn to when life feels unbearable, and to my essay on how I defined the meaning of life.',
    title: 'The Gardener',
    by: 'Mary Oliver',
    image: 'images/Consume/the-gardener.png',
    url: 'https://www.instagram.com/p/DNnpayAODMo/',
    links: ['quote:life-feels-unbearable'],
  },
  {
    type: 'quote',
    id: 'not-sure-i-exist',
    text: 'I am not sure that I exist, actually. I am all the writers that I have read, all the people that I have met, all the women that I have loved; all the cities I have visited.',
    highlight: 'I am not sure that I exist, actually',
    by: 'Jorge Luis Borges',
    parent: 'quote:life-feels-unbearable',
  },
  {
    type: 'quote',
    id: 'life-feels-unbearable',
    description: 'I’ve had this quote hanging up on my desk since the summer of 2022, back when my thoughts seemed to eclipse my mind and therefore my view of the world.\n\nLife isn’t as unbearable now but I still keep it up as a reminder everyday that whatever overwhelming or horrible thing I think is happening to me right now will not last forever. I can choose which program to run, I can choose how I perceive inputs of information, and at the end of the day if things still suck, life really isn’t that long anyway.\n\n "Taking my big ideas to big places to feel small" - Huarui Lai.',
    text: 'When life feels unbearable, I remind myself that I am not a person, I am a piece of software running on the brain of a random ape for a few decades. It’s not the worst brain to run on.',
    highlight: 'I am not a person, I am a piece of software',
    by: 'Joscha Bach',
    links: ['definition:operating-system']
  },
  {
    type: 'book',
    id: 'the-score',
    title: 'The Score',
    by: 'C. Thi Nguyen',
    color: '#1d3a2b',
    image: 'images/Consume/the-score.jpeg',
    url: 'https://www.goodreads.com/en/book/show/231363343-the-score'
  },
  {
    type: 'podcast',
    id: 'radical-neighbouring',
    show: 'Mattias Olsson',
    episode: 'Radical Neighbouring',
    minutes: 19,
    progress: 96,
    image: 'images/Consume/radical-neighbouring.jpg',
    url: 'https://www.youtube.com/watch?v=dynQV-oKM0E&t=843s'
  },
    {
    type: 'podcast',
    id: 'designing-for-play',
    show: 'Michelle Lee',
    episode: 'Designing for play and friction in a fast-paced world',
    minutes: 20,
    progress: 87,
    image: 'images/Consume/design-for-play.png',
    url: 'https://www.youtube.com/watch?v=nIq4pHAIEeU'
  },
  {
    parent: 'podcast:designing-for-play',
    type: 'book',
    id: 'tomorrow-tomorrow-tomorrow',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    by: 'Gabrielle Zevin',
    color: '#1d3a2b',
    image: 'images/Consume/tomorrow-tomorrow-tomorrow.jpg',
    url: 'https://www.goodreads.com/en/book/show/58784475-tomorrow-and-tomorrow-and-tomorrow'
  },
  {
    type: 'podcast',
    id: 'agarwal-less-productive',
    description: 'In the wise words of Neal Agarwal, "I think everyone should have a personal website".',
    show: 'Humans with Hank',
    episode: 'Neal Agarwal Wants to Make You Less Productive',
    minutes: 55,
    progress: 67,
    image: 'images/Consume/humans-with-hank.jpeg',
    url: 'https://www.youtube.com/watch?v=2Qvx6jpQLME',
    links: ["podcast:designing-for-play"]
  },
  {
    type: 'book',
    id: 'this-is-water',
    description: 'My friend and I were recommended this speech from another hiker on the same trail as us in Banff. The next day, we’re hovering over my phone trying to listen to the youtube video as it cuts out every 5 minutes while waiting for the bus to take us to Johnston Canyon. I’ve listened to it probably 4 more times since that trip and I think I can say with confidence that nothing has changed my view of the world more than these words. So I ask you, what is your water?',
    title: 'This is Water',
    by: 'David Foster Wallace',
    color: '#1d3a2b',
    image: 'images/Consume/this-is-water.jpg',
    url: 'https://www.goodreads.com/book/show/5986375-this-is-water'
  },
  {
    type: 'book',
    id: 'beartown',
    title: 'Beartown',
    by: 'Fredrik Backman',
    color: '#1d3a2b',
    image: 'images/Consume/beartown.jpg',
    url: 'https://www.goodreads.com/book/show/33413128-beartown'
  },
  {
    type: 'book',
    id: 'american-hagwon',
    description: 'One of my best friend’s favorite book is [[url:https://www.goodreads.com/book/show/40727626-free-food-for-millionaires|Free Food for Millionaries]] and another’s favorite author is [[url:https://www.goodreads.com/author/show/378209.Min_Jin_Lee|Min Jin Lee]]. This is all to say that I was very excited when I was able to attend a book talk hosted by [[url:https://www.litquake.org/|Litquake]] where she spoke about this novel.\n\nAs she explained her writing process, I admired her commitment and diligence to researching, interviewing, and understanding Korean communities and their expereinces. It made me realize that anyone could be a scientist, gathering data to try and answer a question. The only difference between her and the "traditional" scientist is what the output looks like.\n\n I am striving to be scientist: noticing, questioning, investigating, grappling, and recknowing with everything I experience in life. I wonder what my output will.',
    title: 'American Hagwon',
    by: 'Min Jin Lee',
    color: '#1d3a2b',
    image: 'images/Consume/american-hagwon.jpg',
    url: 'https://www.goodreads.com/book/show/245886309-american-hagwon'
  },
  {
    type: 'quote',
    id: 'essence-of-something',
    description: 'My PM recommended I listen to [[url:https://www.youtube.com/watch?v=Dkfijg7s76o&t=1s|Brian’s conversation with Dylan Fields at Config in 2023]]. Normally I’m a bit weary of listening to interviews with founders because I’m not super interested in that side of business, but I was pleasantly suprised when I learned that Brian studied as RISD and was first and foremost a designer.\n\nI’ve come to enjoy listening to his perspective on how to run business, but more importantly, I’ve come to understand that **you can design anything**. In fact, you should design everything. Because software is not just a hodgepodge of features, but an entire string of experiences carefully woven together to help a person achieve their goal. I hope to have the confidence and knowledge to call myself an *experience architect* one day, where the experience can be anything I want it to be.',
    text: 'People think simplifying is removing things, and it’s not. Simplifying is understanding something so deeply that you can get to the essence of something.',
    highlight: 'understanding something so deeply that you can get to the essence',
    by: 'Brian Chesky',
    links: ["podcast:designing-for-play"]
  },
  {
    parent: 'quote:essence-of-something',
    type: 'podcast',
    id: 'design-led-company',
    show: 'Brian Chesky and Dylan Fields',
    episode: 'Leading through uncertainty: A design-led company',
    minutes: 28,
    progress: 82,
    image: 'images/Consume/design-led-company.png',
    url: 'https://www.youtube.com/watch?v=Dkfijg7s76o',
  },
  {
    type: 'quote',
    id: 'maybe-fulfillment',
    text: 'Maybe fulfillment is not about what you get out, but how much of yourself you put in.',
    highlight: 'how much of yourself you put in',
    by: 'Unknown'
  },
  {
    type: 'poem',
    id: 'if-i-had-my-life-over',
    description: 'In the moments when I feel paralyzed by the circularity that often comes with living in my head instead of living in my life, I take a deep breath and I tell myself "I should pick more daises".\n\nLife is about the little moments as well.',
    title: 'If I Had My Life Over - I’d Pick More Daisies',
    by: 'Nadine Stair',
    image: 'images/Consume/if-i-had-my-life-over.jpeg',
  },
  {
    parent: 'poem:if-i-had-my-life-over',
    type: 'quote',
    id: 'more-actual-troubles',
    text: 'I would perhaps have more actual troubles, but I’d have fewer imaginary ones.',
    highlight: 'more actual troubles',
  },
  {
    parent: 'poem:if-i-had-my-life-over',
    type: 'quote',
    id: 'more-moments',
    text: 'Oh, I’ve had my moments, and if I had to do it over again, I’d have more of them. In fact, I’d try to have nothing else.',
  },
  {
    type: 'book',
    id: 'think-again',
    title: 'Think Again',
    by: 'Adam Grant',
    color: '#1d3a2b',
    image: 'images/Consume/think-again.jpeg',
    url: 'https://www.goodreads.com/book/show/55539565-think-again'
  },
  {
    type: 'book',
    id: 'the-anthropologists',
    title: 'The Anthropologists',
    by: 'Ayşegül Savaş',
    color: '#1d3a2b',
    image: 'images/Consume/the-anthropologists.jpg',
    url: 'https://www.goodreads.com/book/show/195391751-the-anthropologists'
  },
  {
    type: 'poem',
    id: 'life-is-not-a-race',
    description: 'In highschool, I distinctly remember feeling like I being was forced to run a race that I didn’t even want to compete in. I didn’t even want to sit in the bleachers, I wanted to leave the entire stadium. But comparison is an [[thought:everybody-worships|easy thing to worship]], and on the days when it starts to win, I take a deep breathe and ask myself: **How deeply am I here?**',
    title: 'Life is Not a Race',
    by: 'Alan Watts',
    image: 'images/Consume/life-is-not-a-race.jpg',
    url: 'https://www.instagram.com/p/DZyN6miE1Am/?img_index=2',
    links: ['quote:encoded-to-do', 'poem:if-i-had-my-life-over'],
  },
  {
    type: 'quote',
    id: 'encoded-to-do',
    text: 'An acorn never berates itself for not being an oak tree, and yet it continues to grow. Because that is what it was encoded to do.',
    highlight: 'what it was encoded to do',
    by: 'James Clear'
  },
  {
    parent: 'quote:encoded-to-do',
    type: 'podcast',
    id: 'build-better-habits',
    show: 'Huberman Lab',
    episode: 'Best Ways to Build Better Habits & Break Bad Ones | James Clear',
    minutes: 51,
    progress: 155,
    image: 'images/Consume/huberman-lab.png',
    url: 'https://www.youtube.com/watch?v=bdsc3Spm6Sw'
  },
  {
    type: 'book',
    id: 'letters-to-a-young-poet',
    description: 'Rilke’s advice to live the questions now. It’s the source for my essay on why I don’t believe in giving advice.',
    title: 'Letters to a Young Poet',
    by: 'Rainer Maria Rilke',
    color: '#7a2a33',
    image: 'images/Consume/letters-to-a-young-poet.jpeg',
    url: 'https://www.goodreads.com/en/book/show/46199.Letters_to_a_Young_Poet',
  },
  {
    parent: 'book:letters-to-a-young-poet',
    type: 'quote',
    id: 'do-not-now-seek-the-answers',
    text: 'Do not now seek the answers, which cannot be given you because you would not be able to live them. And the point is, to live everything. Live the questions now.',
    highlight: 'Live the questions now.',
    by: 'Rainer Maria Rilke',
  },
  {
    type: 'poem',
    id: 'letters-to-a-young-creator',
    description: 'I’m embarrassed to admit the reason I found these letters was because at the beginning of 2026 I learned that Steve Jobs had died (Did you know that?) and when I googled him they appeared in the results. I was really drawn to [[thought:laurene-powell-quote|Laurene’s opening letter]] and I started a writing ritual where everyday I would read a new letter and write a response.\n\n I’ve never really considered myself an artist or a creator, but I found comfort in their words, in the themes I saw emerge across multiple creators, and it gave me a bit more confidence that the way I’m defining my life has been gone down before.',
    title: 'Letters to a Young Creator',
    by: 'Steve Jobs Archive',
    image: 'images/Consume/letters-to-a-young-creator.png',
    url: 'https://letters.stevejobsarchive.com/',
  },
  {
    type: 'quote',
    id: 'circular-economy',
    description: 'My roommate is very interested in climate-tech and during dinner we would chat about the different companies she was researching and the problems they were trying to solve. One night, the idea of a circular economy came up and I was immediately intrigued because I saw the direct parallels between designing UI components and design systems and designing a circlar economy.\n\n To design a system you must think about the end, and how the end is the begging of that same system, and how to [[quote:essence-of-something|find the essence of the components]] so that they bend but do not break.',
    text: 'I often found that people are very receptive and open to this idea that we can innovate our way out of a problem through technology, and they’re much more conservative about the idea that we can do things differently.',
    highlight: 'idea that we can do things differently',
    by: 'Wen-Yu Weng, Ellen MacArthur Foundation’s Critical Minerals Lead'
  },
  {
    parent: 'quote:circular-economy',
    type: 'podcast',
    id: 'critical-minerals-crunch',
    show: 'The Circular Economy Show Podcast',
    episode: 'The critical minerals crunch: How do we secure the future of clean energy?',
    minutes: 18,
    progress: 23,
    image: 'images/Consume/critical-minerals-crunch.png',
    url: 'https://www.ellenmacarthurfoundation.org/podcasts/the-critical-minerals-crunch-how-do-we-secure-the-future-of-clean-energy'
  },
  {
    type: 'quote',
    id: 'perhaps-pursue-that',
    description: 'This quote is from [[url:https://letters.stevejobsarchive.com/mona-simpson|Mona’s letter]] in Letters to a Young Creator but I wanted to seperate it out because I am scared.\n\nI am scared that I do not have the courage to live the life I imagine. And in the many moments throughout my days when my courage starts to water down, I force myself to think "perphaps you should pursue that".',
    text: 'If you can imagine any other possible thing to do, perhaps you should pursue that.',
    highlight: 'perhaps you should pursue that',
    by: 'Mona Simpson',
    links:['poem:letters-to-a-young-creator'],
  },
  {
    parent: 'quote:perhaps-pursue-that',
    type: 'quote',
    id: 'create-my-whole-world',
    text: 'Had I not created my whole world, I would certainly have died in other people’s',
    highlight: 'created my whole world',
    by: 'Anais Nin',
  },
  {
    parent: 'quote:perhaps-pursue-that',
    type: 'quote',
    id: 'walk-my-own-way',
    text: 'I have the nerve to walk my own way, however hard, in my search for reality, rather than climb upon the rattling wagon of wishful illlusions.',
    highlight: 'nerve to walk my own way, however hard',
    by: 'Zora Neale Hurston',
  },
  {
    parent: 'quote:circular-economy',
    type: 'book',
    id: 'cradle-to-cradle',
    title: 'Cradle to Cradle: Remaking the Way We Make Things',
    by: 'William McDonough and Michael Braungart',
    color: '#1d3a2b',
    image: 'images/Consume/cradle-to-cradle.jpg',
    url: 'https://www.goodreads.com/en/book/show/5571.Cradle_to_Cradle',
  },
];

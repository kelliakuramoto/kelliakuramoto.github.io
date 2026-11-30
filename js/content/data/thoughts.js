// =====================================================
// THOUGHTS  (kind: 'thought'; written on white paper on a Consume detail page)
//   text    what you wrote. "\n" makes a line break.
//   blocks  instead of `text`, when a thought mixes kinds of writing: the same blocks as an essay, in order.
//             { type: 'paragraph', text: '...' }   your handwriting
//             { type: 'quote',     text: '...', highlight: '...', url: 'https://...' }   a quote, in the quote card's type
//                                                  `highlight` (optional): the exact words to mark green, as on a quote card
//                                                  `url` (optional): clicking the quote opens this page in a new tab
//             { type: 'transcript', speaker: 'Steve', text: '...' }   a line of conversation: Geist Mono, "Steve:" in a column with the words beside it
//             { type: 'list' | 'numbered-list', items: ['...', '...'] }   the essay's bulleted / numbered list, in handwriting
//           (use `text` OR `blocks`, not both)
//           [[kind:id|words]] links work in a thought written inside an essay or experiment (they connect it like any other link).
//           They work on a Consume detail page too, where a thought's [[links]] open their pages.
//   date    ISO date (YYYY-MM-DD)
//   width   optional, 'half' (default), 'three-quarters' or 'full': on a Consume detail page 'full' spans both columns instead of one (for a long thought) and 'three-quarters' spans them at three quarters of the width, centered.
//           Written inside an essay or experiment, 'half' is one Consume column and 'full' fills the text; the block takes `width` too (see essays.js)
//   id      optional. Gives the thought a name to link to from an essay: [[thought:my-id|words]]. The link shows the whole thought on hover.
//           A `quote` block can have its own id too: [[thought:that-quote-id|words]] shows only that quote on hover.
//           Either way, clicking the link opens the detail page of the media the thought belongs to (its `parent`), like a link to a quote does.
//           Ids must be unique across thoughts and their quotes.
//   stacked optional, true: the thoughts of one detail page marked stacked sit in one messy pile instead of separate cards, as wide as the first of them.
//           Clicking the pile lifts the top thought away and slips it under the bottom, so it loops forever. Not stacked (or only one stacked) stays a card.
//   parent  the media this thought belongs to, e.g. 'book:letters-to-a-young-poet' (media is written by its `type`). A book / podcast / poem with a
//           thought attached to it opens a detail page on the Consume board. Add `id` only if you link to it by hand.
//   links   (optional) other things it is merely related to, e.g. ['definition:operating-system']
// Thoughts never appear on the main Consume board. They show only on a detail page, and as a pink sticky note on the card of what they link to.
// TO ADD ONE:  copy an entry below, change text (or blocks) / date / parent, then run:  node scripts/check-content.mjs
// The two below are placeholders: replace them with your own.
// =====================================================
// What a thought says, as essay-style blocks: `blocks` as written, or `text` as a single paragraph.
export const thoughtBlocks = thought => thought.blocks || [{ type: 'paragraph', text: thought.text }];

export const THOUGHTS = [
  {
    text: 'What if the same way you could scan a nutrition label and understand the impact on your health, you could scan physical products and understand the material impact on the environment?',
    parent: 'quote:circular-economy',
  },
  {
    blocks: [
    { type: 'quote', text: '[[url:https://open.spotify.com/episode/2t1YI6s91irWaxKh9LyrNc?si=tl6BapzGQGi409-C-KNndQ|Tina Friml]]\n\nLife is eight decades of realizing things about yourself that other people pick up on in eight minutes.', id: "eight-decades" }  ,
    { type: 'paragraph', text: 'Maybe life is trying to believe things about yourself that other people already know to be true.', }, ],
    parent: 'podcast:what-now',
  },
  {
    blocks: [
    { type: 'quote', text: 'My favorite quote on communication is the biggest problem with communication is the illusion that it has taken place.', highlight:'biggest problem with communication is the illusion that it has taken place', id: "communication-illusion" } , ],
    parent: 'podcast:boroditsky-language-changes-personality',
  },
  { blocks: [
      { type: 'paragraph', text: 'My friends and I had attended the Min Jin Lee: American Hagwon event, hosted by [[url:https://www.litquake.org/|Litquake]], San Francisco’s Literary Festival. I loved the confidence in which Min Jin Lee spoke about her process and intention to answer, what she calls these "wedding cake sized" questions in life. \n\nI was on the bus ride back when I ran into another friend and I asked her what she thought of the talk. She showed me what she had written down', },
      { type: 'quote', text: 'It’s not about if you have debt, it’s about if you feel the pain of paying it.\n - [[url:https://www.yoursemily.com/studio|Emily Liu]]', 
        highlight: 'feel the pain of paying it', },
      { type: 'paragraph', text: 'I was extremely moved by this observation, as someone who has felt the pain of having to "repay my parents" for everything that they have done for me, it challenged my assumption and forced me to ask myself [[question:e9d316d3-ab72-4f6f-afa5-2170c3950059|maybe all this pain has been constructed by my own head?]]', }, ],
    parent: 'book:american-hagwon',
    width: 'full',
  },
  { blocks: [
      { type: 'quote', text: 'What do you want to be loved for?', }, ],
    parent: 'book:american-hagwon',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: 'But in saving us time and energy, what are we losing? Is there value that we’re missing out on by making things too convenient?', highlight: 'making things too convenient' ,}, ],
    parent: 'podcast:designing-for-play',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: 'Where should we instead be designing for deliberate friction, perhaps making our lives a little bit slower and maybe even more challenging?', highlight: 'designing for deliberate friction'}, ],
    parent: 'podcast:designing-for-play',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: 'What if we were more mindful of where technology should help us be more efficient? What if we honor the places we actually need to slow down?' }, ],
    parent: 'podcast:designing-for-play',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: 'Because your language has told you that blame has to be assigned, you then assume that blame is necessary.\n\nIf you show a video of a ball rolling onto the screen and it knocks into a vase and the vase falls, you ask English speakers to describe it they’ll say someone rolled a ball into a vase. There’s no someone on the screen at all.', highlight: 'assume that blame is necessary',},
      { type: 'paragraph', text: 'In her newest book, [[book:american-hagwon|American Hagwon]], Min Jin Lee stated in an interview that she wanted to answer the question "Why do bad things happen to good people?" The more I think about this, the more I’m convinced that they are seperate statements: Bad things happen. Good people exist. Our assumption that casuality is a requirement for actions is one that I am still grappling with, but want to work to dismantle because maybe things just happen and people happen to be nearby.', }, ],
    parent: 'podcast:boroditsky-language-changes-personality',
    date: '2026-11-12',
    width: 'half',
  },
  // {
  //   text: 'I heard this poem for the first time at a [[url:https://www.yuz-sf.org/|Young Urban Zen]] talk at the [[url:https://www.sfzc.org/|San Francisco Zen Center]]. The talk was centered around generosity',
  //   parent: 'poem:sun-never-says',
  // },
  {
    text: 'I’ve had this quote hanging up on my desk since the summer of 2022, back when my thoughts seemed to eclipse my mind and therefore my view of the world.\n\nLife isn’t as unbearable now but I still keep it up as a reminder everyday that whatever overwhelming or horrible thing I think is happening to me right now will not last forever. I can choose which program to run, I can choose how I perceive inputs of information, and at the end of the day if things still suck, life really isn’t that long anyway.\n\n "Taking my big ideas to big places to feel small" - Huarui Lai',
    parent: 'quote:life-feels-unbearable',
    width: 'half',
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/laurene-powell-jobs|Laurene Powell Jobs]]\n\nAmong the books that mattered to Steve was Rilke’s Letters to a Young Poet. I’m struck by this line from its pages: “Live the questions for now. Perhaps then you will gradually, without noticing it, live your way into the answer, one distant day in the future.”', highlight: 'Live the questions for now', },
    { type: 'paragraph', text: 'When I read this for the first time back in February I wasn’t quite sure what Laurene or Rilke meant. I couldn’t grasp the idea that to answer my questions all I had to do was live, but not in the way I had previously defined it. To live meant to truly become an active participant in the discussion, not to theorize or think, but to act.\n\nFor most of my life I was convinced that in order to solve a problem, I first had to understand how it worked, I had to understand the why. This led me to spend most of my days thinking, thinking about why my [[definition:operating-system|operating system]] was engineered in this way, thinking about why my emotions felt so overwhelming, thinking, thinking, thinking. And I remember thinking (what a surprise) what was the point of all this expended energy if I still didn’t have the answers.\n\nI can’t remember the exact catalyst, but I can remember how exhausted I felt. It was like my brain had been pulled and prodded, stretched and squeezed in every direction you could imagine and all I knew was that I couldn’t do it anymore, I couldn’t think.\n\nSo I started tweaking bits and pieces of my life. Not knowing what would happen but knowing that anything had to be better than the paralyzing circularity that often comes with [[quote:more-actual-troubles|living in your mind, instead of living in your life]].\n\n As I sit here 8 months later, glancing at my notebook from when I first read this quote, I can’t help but chuckle at the sentence "I’m not quite sure that its working but I have to give it my best try."\n\nI am grateful to the past version of myself who had to courage to try, and I hope the future versions never forget to.' },],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/ed-catmull|Ed Catmull]]\n\nI learned two great lessons while in school. [...] The second was that the culture I was in was extraordinarily supportive, and this was the kind of culture I wanted to experience for the rest of my life. [...] a magical mix of supportive and selfless collaborators.', highlight: 'a magical mix of supportive and selfless collaborators', },
    { type: 'paragraph', text: 'I really enjoyed Ed’s letter and this only reinforced one of my strongly held beliefs that people are essential in this life. Whenever anyone asks me about my time at CMU, I always tell them that it was a privilege to be surrounded by so many people, across so many disciplines, who truly believed in the saying "my heart is in the work". I’m lucky to have built a community of like-minded people in San Francisco (and in my life in general), I hope that I never stop meeting them.\n\nThey’re like infinity stones, I just want to keep collecting them all hehe.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/tim-cook|Tim Cook]]\n\nAnd so when you imagine your future, and the winding path that is laid before you, remember the question you should ask is not “What will happen?” but “Who will I be when it does?".', highlight: 'Who will I be when it does?', id: 'tim-cook-quote', },
    { type: 'paragraph', text: 'I referenced this quote in an another essay I wrote [[article:life-is-a-sprint|Life is a Sprint]], it says "I don’t know where I’m going, but I know how to get there". Tim’s quote reminded me of this and my intention to define my life by a [[article:my-meaning-in-life|set of frameworks to help me become the type of person I want to be]].\n\nI’m not really sure I believe in setting external, tangible measures of success anymore, at least not for myself. I feel like they’re more like by products in life, produced in my pursuit of becoming who I hope to be.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/peter-docter|Peter Docter]]\n\nI’m trying to find ideas from beneath— or beyond, or wherever they come from— so that when I’m done with what I’m making I have found something greater than what I already knew.', highlight: 'find ideas from beneath— or beyond, or wherever they come from', },
    { type: 'paragraph', text: 'Peter’s letter reinforces one of my other strongly held beliefs that there are no original thoughts. There are simply translations of ideas in different languages with assumptions and insights woven into the words we choose, all based on everything we’ve ever experienced. And that seemingly random string of words can be understood by a range of people, from a single soul to the whole world.\n\nI’m no longer convinced that original thoughts are necessary, I think, like Peter said, what’s important is finding something greater than what you already knew.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/jony-ive|Jony Ive]]\n\nOur curiosity begs that we learn. And for Steve, wanting to learn was far more important than wanting to be right.', highlight: 'wanting to learn was far more important than wanting to be right', },
    { type: 'paragraph', text: 'One of my friends told me once that they admire how often I respond to questions with "I don’t know". At first I gave her a funny face because I didn’t understand what she was admiring. I thought to myself "Why would give I give someone an answer if I truly didn’t know?".\n\nThrough this conversation I realized that some people are more afraid of seeming dumb than being wrong; but this also never made any sense to me because even if you don’t know the answer, are you not simply someone who doesn’t know, why do you have to be dumb? In fact, this is quite an easy problem to solve, because you can just learn what you don’t know. I think it’s much worse to be ignorantly wrong than currently unknowing, but maybe that’s just me.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/jon-m-chu|Jon Chu]]\n\nDon’t be me. I am still working on me. Just be you. You’ll be the best version of that. And it might just work. Maybe. Who knows.', highlight: 'Don’t be me. I am still working on me', },
    { type: 'paragraph', text: 'I was quite struck by the tone of Jon’s letter, most of the other letters held a sense of expertise and mentorship, which is definitely justified but it’s also comforting to know that even someone as successful as Jon Chu (who I admire greatly, partly because he’s from my hometown) is unsure of himself somedays and just wants to be a dad and play robots with his kids. Maybe work isn’t everything, maybe you don’t need to be like your heroes, maybe it’s okay to just be me.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/es-devlin|Es Devlin]]\n\nAnd, in a collaboration, I recognise that my self is continuous with my collaborators and everything around them. As Jorge Luis Borges said, “I am not sure that I exist, actually. I am all the writers that I have read, all the people that I have met, all the women that I have loved; all the cities I have visited.”', highlight: 'I am not sure that I exist, actually', },
    { type: 'paragraph', text: 'I really resonate with Borges’ sentiment about existence. I really do believe that [[project:photobook|you are the average of the five people you spend the most time with]]. I think it’s unnecessary to try and tease out who you are apart from them, why wouldn’t I want to be like the people I love?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/davis-guggenheim|Davis Guggenheim]]\n\nSo I wish you failure. The real kind. And the courage to overcome it.', highlight: 'I wish you failure', },
    { type: 'paragraph', text: 'I’m curious how the word failure came to be so closely associated with it’s negative connotation. I’ve noticed that when we use certain words they have a positive or negative charge that we automatically attach to the meaning, but I’m trying to decouple these two and interrupt words as they are. As Guggenheim points out, "Failure isn’t a pitfall- it’s the ground we walk on." Trying to avoid it would be like playing a life long game of The Floor is Lava and that just seems like it would get really tiring after a while.\n\nI’ve tried to start defining failure as simply an unexpected result, one that we can learn from. Sometimes you win, sometimes you learn.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/hans-ulrich-obrist|Hans Ulrich Obrist]]\n\nGenerosity is at the core of everything. Generosity as a medium…', id:'hans-ulrich-obrist-quote'},
    { type: 'paragraph', text: 'I think generosity for me, is most closely associated with monetary or tangible gifts. I remember when I was in elementary school we saw my teacher at the restaurant we were having dinner at and the end of the meal they came up to our table and thanked my father for paying. He was never the type of man to flaunt his wealth, but he was extremely generous with what we had.\n\nI’ve tried to embody this characteristic throughout my life and expand how I can be generous. Can you be generous with your time? your patience? your knowledge?\n\nWhat are all the ways you can be generous?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/ben-okri|Ben Okri]]\n\nIn fact, success should not be your goal. Only mastery and the joy of the doing, the challenge and the surprise and the growth of the spirit during the long development of the life’s work. The best and truest success is always internal. It is within. It is between you and the work done and the secret pleasure of those who resonate with it now or in the future.', highlight: 'the secret pleasure of those who resonate with it now or in the future', id: 'ben-okri-quote' ,}, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/arthur-rock|Arthur Rock]]\n\nI put a value on things that can’t be measured in dollars. Fire in the belly, intelligence, integrity, and intellectual honesty—the ability to see things as they are, not the way you want them to be', highlight: 'Fire in the belly, intelligence, integrity, and intellectual honesty'},
    { type: 'paragraph', text: 'I wonder how we might create incentives and social structures that enable the development these things on the same level that we emphasize academic intelligence? I wonder what kinds of kids we would raise, I wonder who we would be?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'What does a human look like who’s not a consumer? [...] Perhaps neighbouring is the best word to describe a person who has the capacity to sustain others.\n\nNothing from this place will ever be sold or bartered, or simply the food isn’t for sale.', highlight:'Nothing from this place will ever be sold or bartered' },
    { type: 'paragraph', text: 'I can’t remember how I came across the video on my YouTube, maybe Google’s algorithm could sense that I’ve been on an anti-consumer kick for a while but this idea of neighbouring and gifting has been stuck in my mind like an old piece of gum on the bottom of a school desk, I just can’t seem to shake it.\n\nThis whole documentary makes me think of generosity, and the question: [[thought:hans-ulrich-obrist-quote|What are all the ways we can be generous?]]' }, ],
    parent: 'podcast:radical-neighbouring',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: '"But surely someone needs this more than I do" [...] So the librarian was willing to have a cooler of soup outside the library and ask people if they would be willing to receive a quart of soup.', highlight:'willing to receive a quart of soup'},
    { type: 'paragraph', text: 'Adam Wilson’s use of the words "willing" and "receive" are particularly interesting to me because Adam makes the deliberate decision to take on the responsibility of asking before giving, the same way he takes the time to ask permission before automatically assuming that  someone is able to receive a gift.\n\nI wish this practice was more socially acceptable, as I have been on the receiving end of gifts that I didn’t ask for, and yet I am the one who seems ungrateful when I politely decline it. I understand that "it’s the thought that counts" but is it not also important to take into account the impact of the action, not just the intention?' }, ],
    parent: 'podcast:radical-neighbouring',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'And I found myself bristling at the word "free bread" because I kept picturing a pile of stuff that you pass on the side of the road with a "free" sign. It’s stuff that used to have a market value but all the sudden the number has been crossed out and has a "zero" next to it. So it’s been made value-less.\n\nIt seems the gift does almost the opposite. The value of the gift can’t be quantified. So it tends to rest heavily in our hands.', highlight:'The value of the gift can’t be quantified. So it tends to rest heavily in our hands.'},
    { type: 'paragraph', text: 'I have never thought of "free" in this manner before, being "value-less" and I think that I often couple the idea of getting something for free as getting a free gift. But I am interested in adopting Adam’s definition of a gift, using that word only in the situations where a value can’t be quantified.' }, ],
    parent: 'podcast:radical-neighbouring',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'So we still serve the food thats grown, harvested, preserved and cooked here family-style and find that simply changing our relationship to the food awakens a capacity for village-mindedness. A capacity to imagine the whole before we serve ourselves. [...] And it’s not a hardship for people to share with one another. It’s actually quite joyful and meaningful and perhaps a whole lot less lonely.', highlight:'awakens a capacity for village-mindedness. A capacity to imagine the whole before we serve ourselves'},
    { type: 'paragraph', text: 'I really like the concept "village-mindedness". It reminds me of another concept that I was researching [[url:https://www.youtube.com/watch?v=BrnhdY0B7Cg&t=382s|Ubuntu]], a Bantu African philosophy that embodies the idea "I am because we are".\n\nIt’s long been one of my strongly held beliefs that people are the core of who I am and I do have faith that it lives within everyone. I wonder how I might awake that capacity in others, the way that Adam has awakened it for the people in his community?' }, ],
    parent: 'podcast:radical-neighbouring',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'I think the medium is the web. There are so many things intrinsic to the web that you can’t neccessarily do in just code. Things like connecting people the way the web is connected by default. The idea of hyperlinks is really web native.', highlight:'idea of hyperlinks is really web native'},
    { type: 'paragraph', text: 'I was struggling for a while trying to come up with a new way to link information, I wanted to create a new UI pattern that was more visual or engaging, that could tell the story of my interconnected ideas better than a hyperlink. But at some point I thought to myself: If it ain’t broke, don’t fix it.\n\n I’ve had a lot of fun stringing together my questions, thoughts, and ideas through internal hyperlinks and I hope that if you follow the thread, you’re able to get a glimpse into my mind, my [[definition:operating-system|operating system]].' }, ],
    parent: 'podcast:agarwal-less-productive',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'How do you convince people to have their own personal website versus making a Twitter account.\n\nWhen you pick a platform the algorithm gives and takes away.\n\n I don’t have to worry about like and dislike buttons, theres no comments on [[url:https://neal.fun|neal.fun]]. And now I’m finding it very grateful, having my own space on the internet.', highlight:'have their own personal website'},
    { type: 'paragraph', text: 'I resonate with Neal deeply, it’s why I started publishing my writing on this website instead of platforms like Substack. I didn’t start writing because I wanted to, I started writing because I needed to, I needed my thoughts to be tangible in a form that wasn’t confined to my own mind. I talk about this concept in my essay, [[article:writing-for-the-reader| Writing for the reader]] but I write for myself, as a form of self preservation rather than a grab for attention. Honestly, it’s probably the [[question:57db1e83-a04d-4bd9-8e77-134da6c4c23f|most self interested thing I do.]]' }, ],
    parent: 'podcast:agarwal-less-productive',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'I think word of mouth is the most intimate form of sharing and it’s kind of the best form still. [...] Yeah like it’s obviously the most human form of curation.', highlight:'word of mouth is the most intimate form of sharing'},
    { type: 'paragraph', text: 'Hank makes a comment "It almost feels to me like the system are so good at it that I feel werid doing it sometimes", but I don’t think I neccessarily believe that. I’ve stopped getting my book recommendations from Instagram because at some point, I just found it to be extremely overwhelming.\n\n The whole debate between mode of discovery: recommendation algorithms vs word of mouth reminds me of the question: [[question:11333350-c29d-429e-9445-cda3acdc50d1| What do you outsource in life?]] and thinking about how many personal relationships have decayed over time because we’ve repalced them with technological solutions.' }, ],
    parent: 'podcast:agarwal-less-productive',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'A list doesn’t have to be something that needs be completed, which is very obvious but not an idea that had ever occured to me', highlight:'A list doesn’t have to be something that needs be completed'},
    { type: 'paragraph', text: 'Moments like these only reinforce my belief that we must actively work to investigate and question the assumptions we attach to the words we use in our daily lives.\n\nI tell this story all the time, but one of my friends (he’s American) didn’t know that mochi was different from mochi ice cream. I would always give him shit, saying things like "How could you not know, those are two seperate things, mochi and ice cream. But honestly, I can’t even blame him because I definetly assume some independent entities are tightly coupled like "todo" and "lists".\n\nI wonder how I can create a program in my mind that scans for these assumptions and forces me to pause and ask myself: [[thought:communication-illusion|Did I say what I mean? Did I mean what I said?]]' }, ],
    parent: 'podcast:agarwal-less-productive',
    width: 'half',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'It’s a matter of my choosing to do the work of somehow altering or getting free of my natural, hard wired default setting which is to be deeply and literally self-centered. ', highlight:'do the work of somehow altering or getting free of my natural, hard wired default setting' },
    { type: 'quote', text: 'Learning how to think really means learning how to exercise some control over how and what you think. It means being conscious and aware enough to choose what you pay attention to and to chose how you construct meaning from experience.', highlight:'being conscious and aware enough to choose what you pay attention' },
    { type: 'paragraph', text: 'As someone who grew up feeling like they were always in the passenger seat of their life, watching the world rush by, seeing the directions on the GPS but not being able to change the destination, the idea of control and choosing what you want in life sounds divine.\n\nBut as David Foster Wallace so beautifully points out in this speech, the world does not reovlve around me and what I believe.\n\n I’ve talked to a couple people about the fear of choice, or more specifically the unknown and responsibility that often comes when making hard decisions. It’s encouraged me deconstruct why I think I’m able to make "hard" decisions in my life. What about my childhood, what about my operating system gives me the confidence to push past the unknown and act depsite the fear of being "wrong" or having to live with the consequences of my actions. I have a couple hypotheses but it’s led me to a new research question: What is the hardest thing you’ve ever had to do? ' }, ],
    parent: 'book:this-is-water',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'We never end up talking about just where these individual templates and beliefs come from. As if a person’s basic orientation toward the world, and the meaning of his expereince were somehow just hard-wired like height or shoe size; or automatically absorbed from the culture, like language.', highlight:'never end up talking about just where these individual templates and beliefs come from' },
    { type: 'paragraph', text: 'The whole debate of nature versus nuture has always confounded me a bit because as someone who is adopted, I have never put much stock into the nature argument. I also have control issues so the idea that you couldn’t control how you think doesn’t sit well with me.\n\nI’ve spent most of my life up until this point trying to understand how and why I am wired the way I am; and more recently how to rewire the parts of my brain that I want to iterate and improve. I’m constantly asking myself why, why did I do that, why do I care, why do I feel this way? And after excuting the program enough times, you start to see patterns, connections between experiences that on the surface might not have seem related at all. And maybe one day you find yourself being able to sit down and answer the question: Where do your individual templates and beliefs come from?' }, ],
    parent: 'book:this-is-water',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'To have just a little critical awareness about my self and my certainites. Because a huge percentage of the stuff that I tend to be automatically certain of is, it turns out, totally wrong and deluded.', highlight:'critical awareness about my self and my certainites' },
    { type: 'paragraph', text: 'I heard about this speech on a hiking trip in Banff when my friend and I ended up chatting with this other solo hiker on the same trail. After we listened to the speech, we asked ourselves "What is the "water" in our lives?". To answer this question, I had to identify the assumptions I hold and validate them externally before acting. Any time I had a thought, I would list out all of the conditions that would have to be true in order for me to hold that belief, as well as all the conditions that would have to be false in order for me to reevaluate. I then asked my friend if what I assumed was true and use that feedback to inform my next thought.\n\nI think my list of certainties are shorter than most (most likely due to the fact that [[question:e9d316d3-ab72-4f6f-afa5-2170c3950059|I know my brain lies to me]]) but even today I am continually suprised by the amount of assumptions I carry around. I hope one day I can make the process of assumption validation my default setting, but in the meantime I guess I have to do it manually.' }, ],
    parent: 'book:this-is-water',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'There is no such thing as not worshipping. Everybody worships. The only choice we get is what to worship.\n\nThe insidious thing about these forms of worship (money, things, beauty, power, intellect) is that they are default settings. They’re the kind of worship you just gradually slip into day after day, getting more and more selective about what you see and how you measure value without ever being fully aware that that’s what youre doing.', highlight:'' },
    { type: 'paragraph', text: 'I don’t know that I’ve ever worshipped anything other than the love from the people in my life, more specifically the pride that I could potentially give them through my accomplishments.\n\nI’ve noticed that I reference the word "pride" when speaking about my parents, the notion that "I want to make them proud" but I can’t help but wonder if my concept of pride is weakly constructed on the false assumption that the placeholder text society has provided to me is real.\n\nWhat would my parents say if I asked them "How can I make you proud?" Would they tell me that it was never something I had to earn, that pride is the smell of turkey on Thanksgiving dinner, it is a byproduct of doing what I believe in and as long as I am in the pursuit of that then they will always be proud.' }, ],
    parent: 'book:this-is-water',
    width: 'full',
    stacked: true,
  },
  { blocks: [
    { type: 'quote', text: 'The really important kind of freedom invovles attention and awareness and discpline, and being able to truly care about other people and to sacrifice for them over and over in myraid, petty little unsexy ways every day.', highlight:'being able to truly care about other people and to sacrifice for them' },
    { type: 'paragraph', text: 'When I saw the word sacrafice, I thought about the book talk that I attended on [[book:american-hagwon|Min Jin Lee]] and she asserted "I finally figured it out, I know what AI can’t do, it can’t sacrifice". At first I had to think about it because I had heard about the [[url:https://www.sciencing.com/2230698/1960s-us-military-detonated-nuke-outer-space-what-happened-next/|experiment that Emergence AI conducted]] where they placed all of the AI agents in a virtual world and some of they were able to "sacrifice" themselves for the common goal. The more that I thought about it, I realized that that isn’t about sacrifice, it’s about altrusim.\n\n It is not a altruistic if you do something because you know I want you to, that is indulgence. Nor is it altruistic if you give up something because you want to reach a common goal, that is sacrifice. It is only altrusitic if you act because you truly want to and do not expect anything in return. Alturism is what is deeply human and that is what I want to worship.' }, ],
    parent: 'book:this-is-water',
    width: 'full',
    stacked: true,
  },
];

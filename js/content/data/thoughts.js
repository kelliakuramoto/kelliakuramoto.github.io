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
    text: 'Did I say what I mean? Did I mean what I said?',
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
      { type: 'paragraph', text: 'I recently found myself in a situation where no one did anything wrong, there was no "bad guy" but I still lost a relationship that meant a lot to me. I was quite upset but it felt a bit misplaced because I didn’t have anyone to blame for how I was feeling.\n\n After a second I remembered this podcast and realized that it felt so fuzzy because the American grammar is wired in a way that associates an actor with an action. The idea that something could happen to me without someone else causing it, is a foreign concept to me. I’m still grappling with the lack of causality and fighting even harder to not blame myself in this situation (that would be the automatic thing to do in my mind).\n\nI want to be the type of person who can accept actions without agents or cause because sometimes in life things just happen.', }, ],
    parent: 'podcast:boroditsky-language-changes-personality',
    date: '2026-11-12',
    width: 'full',
  },
  {
    text: 'I heard this poem for the first time at a [[url:https://www.yuz-sf.org/|Young Urban Zen]] talk at the [[url:https://www.sfzc.org/|San Francisco Zen Center]]. The talk was centered around generosity',
    parent: 'poem:sun-never-says',
  },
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
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/tim-cook|Tim Cook]]\n\nAnd so when you imagine your future, and the winding path that is laid before you, remember the question you should ask is not “What will happen?” but “Who will I be when it does?".', highlight: 'Who will I be when it does?', id: 'tim-cook-quote', },
      { type: 'paragraph', text: 'I referenced this quote in an another essay I wrote [[article:life-is-a-sprint|Life is a Sprint]], it says "I don’t know where I’m going, but I know how to get there". Tim’s quote reminded me of this and my intention to define my life by a [[article:my-meaning-in-life|set of frameworks to help me become the type of person I want to be]].\n\nI’m not really sure I believe in setting external, tangible measures of success anymore, at least not for myself. I feel like they’re more like by products in life, produced in my pursuit of becoming who I hope to be.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/peter-docter|Peter Docter]]\n\nI’m trying to find ideas from beneath— or beyond, or wherever they come from— so that when I’m done with what I’m making I have found something greater than what I already knew.', highlight: 'find ideas from beneath— or beyond, or wherever they come from', },
      { type: 'paragraph', text: 'Peter’s letter reinforces one of my other strongly held beliefs that there are no original thoughts. There are simply translations of ideas in different languages with assumptions and insights woven into the words we choose, all based on everything we’ve ever experienced. And that seemingly random string of words can be understood by a range of people, from a single soul to the whole world.\n\nI’m no longer convinced that original thoughts are necessary, I think, like Peter said, what’s important is finding something greater than what you already knew.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/jony-ive|Jony Ive]]\n\nOur curiosity begs that we learn. And for Steve, wanting to learn was far more important than wanting to be right.', highlight: 'wanting to learn was far more important than wanting to be right', },
      { type: 'paragraph', text: 'One of my friends told me once that they admire how often I respond to questions with "I don’t know". At first I gave her a funny face because I didn’t understand what she was admiring. I thought to myself "Why would give I give someone an answer if I truly didn’t know?". We continued talking and through this conversation I realized that some people are more afraid of seeming dumb than being wrong, but this also never made any sense to me because even if you don’t know the answer, are you not simply someone who doesn’t know, why do you have to be dumb? In fact, this is an easy problem to solve, you can just learn what you don’t know. I think it’s much worse to be ignorantly wrong than currently unknowing, but maybe that’s just me.\n\n I hope everyone learns to love learning as much as I do, life is way more fun this way.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/jon-m-chu|Jon Chu]]\n\nDon’t be me. I am still working on me. Just be you. You’ll be the best version of that. And it might just work. Maybe. Who knows.', highlight: 'Don’t be me. I am still working on me', },
      { type: 'paragraph', text: 'I was quite struck by the tone of Jon’s letter, most of the other letters held a sense of expertise and mentorship, which is definitely justified but it’s also comforting to know that even someone as successful as Jon Chu (who I admire greatly, partly because he’s from my hometown) is unsure of himself somedays and just wants to be a dad and play robots with his kids. Maybe work isn’t everything, maybe you don’t need to be like your heroes, maybe it’s okay to just be me.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/es-devlin|Es Devlin]]\n\nAnd, in a collaboration, I recognise that my self is continuous with my collaborators and everything around them. As Jorge Luis Borges said, “I am not sure that I exist, actually. I am all the writers that I have read, all the people that I have met, all the women that I have loved; all the cities I have visited.”', highlight: 'I am not sure that I exist, actually', },
      { type: 'paragraph', text: 'I really resonate with Borges’ sentiment about existence. I really do believe that [[project:photobook|you are the average of the five people you spend the most time with]]. I think it’s unnecessary to try and tease out who you are apart from them, why wouldn’t I want to be like the people I love?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/davis-guggenheim|Davis Guggenheim]]\n\nSo I wish you failure. The real kind. And the courage to overcome it.', highlight: 'I wish you failure', },
      { type: 'paragraph', text: 'I’m curious how the word failure came to be so closely associated with it’s negative connotation. I’ve noticed that when we use certain words they have a positive or negative charge that we automatically attach to the meaning, but I’m trying to decouple these two and interrupt words as they are. As Guggenheim points out, "Failure isn’t a pitfall- it’s the ground we walk on." Trying to avoid it would be like playing a life long game of The Floor is Lava and that just seems like it would get really tiring after a while.\n\nI’ve tried to start defining failure as simply an unexpected result, one that we can learn from. Sometimes you win, sometimes you learn.' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/hans-ulrich-obrist|Hans Ulrich Obrist]]\n\nGenerosity is at the core of everything. Generosity as a medium…',},
      { type: 'paragraph', text: 'I think generosity for me, is most closely associated with monetary or tangible gifts. I remember when I was in elementary school we saw my teacher at the restaurant we were having dinner at and the end of the meal they came up to our table and thanked my father for paying. He was never the type of man to flaunt his wealth, but he was extremely generous with what we had.\n\nI’ve tried to embody this characteristic throughout my life and expand how I can be generous. Can you be generous with your time? your patience? your knowledge?\n\nWhat are all the ways you can be generous?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/ben-okri|Ben Okri]]\n\nIn fact, success should not be your goal. Only mastery and the joy of the doing, the challenge and the surprise and the growth of the spirit during the long development of the life’s work. The best and truest success is always internal. It is within. It is between you and the work done and the secret pleasure of those who resonate with it now or in the future.', highlight: 'the secret pleasure of those who resonate with it now or in the future', id: 'ben-okri-quote' ,}, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
    { blocks: [
      { type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-2/arthur-rock|Arthur Rock]]\n\nI put a value on things that can’t be measured in dollars. Fire in the belly, intelligence, integrity, and intellectual honesty—the ability to see things as they are, not the way you want them to be', highlight: 'Fire in the belly, intelligence, integrity, and intellectual honesty'},
      { type: 'paragraph', text: 'I wonder how we might create incentives and social structures that enable the development these things on the same level that we emphasize academic intelligence? I wonder what kinds of kids we would raise, I wonder who we would be?' }, ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
];

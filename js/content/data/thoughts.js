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
//   width   optional, 'half' (default) or 'full': on a Consume detail page 'full' spans both columns instead of one (for a long thought).
//           Written inside an essay or experiment, 'half' is one Consume column and 'full' fills the text; the block takes `width` too (see essays.js)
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
  {
    blocks: [
      { 
        type: 'quote', text: 'Because your language has told you that blame has to be assigned, you then assume that blame is necessary.\n\nIf you show a video of a ball rolling onto the screen and it knocks into a vase and the vase falls, you ask English speakers to describe it they’ll say someone rolled a ball into a vase. There’s no someone on the screen at all.', 
        highlight: 'assume that blame is necessary',
      },
      { type: 'paragraph', text: 'I recently found myself in a situation where no one did anything wrong, there was no "bad guy" but I still lost a relationship that meant a lot to me. I was quite upset but it felt a bit misplaced because I didn’t have anyone to blame for how I was feeling.\n\n After a second I remembered this podcast and realized that it felt so fuzzy because the American grammar is wired in a way that associates an actor with an action. The idea that something could happen to me without someone else causing it, is a foreign concept to me. I’m still grappling with the lack of causality and fighting even harder to not blame myself in this situation (that would be the automatic thing to do in my mind).\n\nI want to be the type of person who can accept actions without agents or cause because sometimes in life things just happen.',
      },
    ],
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
    width: 'full',
  },
  {
    blocks: [
      { 
        type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/laurene-powell-jobs|Laurene Powell Jobs]]\n\nAmong the books that mattered to Steve was Rilke’s Letters to a Young Poet. I’m struck by this line from its pages: “Live the questions for now. Perhaps then you will gradually, without noticing it, live your way into the answer, one distant day in the future.”', 
        highlight: 'Live the questions for now', 
      },
      { type: 'paragraph', text: 'When I read this for the first time back in February I wasn’t quite sure what Laurene or Rilke meant. I couldn’t grasp the idea that to answer my questions all I had to do was live, but not in the way I had previously defined it. To live meant to truly become an active participant in the discussion, not to theorize or think, but to act.\n\nFor most of my life I was convinced that in order to solve a problem, I first had to understand how it worked, I had to understand the why. This led me to spend most of my days thinking, thinking about why my [[definition:operating-system|operating system]] was engineered in this way, thinking about why my emotions felt so overwhelming, thinking, thinking, thinking. And I remember thinking (what a surprise) what was the point of all this expended energy if I still didn’t have the answers.\n\nI can’t remember the exact catalyst, but I can remember how exhausted I felt. It was like my brain had been pulled and prodded, stretched and squeezed in every direction you could imagine and all I knew was that I couldn’t do it anymore, I couldn’t think.\n\nSo I started tweaking bits and pieces of my life. Not knowing what would happen but knowing that anything had to be better than the paralyzing circularity that often comes with [[quote:more-actual-troubles|living in your mind, instead of living in your life]].\n\n As I sit here 8 months later, glancing at my notebook from when I first read this quote, I can’t help but chuckle at the sentence "I’m not quite sure that its working but I have to give it my best try."\n\nI am grateful to the past version of myself who had to courage to try, and I hope the future versions never forget to.' },
    ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  {
    blocks: [
      { 
        type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/ed-catmull|Ed Catmull]]\n\nI learned two great lessons while in school. [...] The second was that the culture I was in was extraordinarily supportive, and this was the kind of culture I wanted to experience for the rest of my life. [...] a magical mix of supportive and selfless collaborators.', 
        highlight: 'a magical mix of supportive and selfless collaborators', 
      },
      { type: 'paragraph', text: 'I really enjoyed Ed’s letter and this only reinforced one of my strongly held beliefs that people are essential in this life. Whenever anyone asks me about my time at CMU, I always tell them that it was a privellege to be surrounded by so many people, across so many disciplines, who truly believe "my heart is in the work". I’m lucky to have built a community of those like-minded people in San Francisco (and in my life in general), I hope that I never stop meeting them.\n\nThey’re like infinity stones, I just want to keep collecting them all hehe.' },
        { 
        type: 'quote', text: 'Creativity doesn’t emerge from any one of us. It’s built upon the foundations laid by countless others before you and around you, nurtured by your interactions with peers and mentors, and shaped by the wealth of human knowledge and experiences at your disposal. Your unique contribution comes from how you assimilate these influences and combine them with your personal experiences and intuitions while at the same time helping others make their unique additions', 
      },
      { type: 'paragraph', text: 'This also reinforces one of my other strongly held beliefes that there are no original thoughts. There are simply translations of ideas in different languages with assumptions and insights woven into the words we choose based on everything we’ve ever expreienced and that can be understood by a varying number of people, from a single soul to the whole world.\n\n I don’t know that I would recommended seeking to be understood by everyone, I’ve found that life is lived much smoother when you find people who speak your language.' },
    ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
  {
    blocks: [
      { 
        type: 'quote', text: '[[url:https://letters.stevejobsarchive.com/volume-1/tim-cook|Tim Cook]]\n\nI And so when you imagine your future, and the winding path that is laid before you, remember the question you should ask is not “What will happen?” but “Who will I be when it does?".', 
        highlight: '“Who will I be when it does?', 
      },
      { type: 'paragraph', text: 'I heard a quote once that said "I don’t know where I’m going, but I know how to get there". Tim’s quote reminded me of this and my intention to define my life by a set of processes to help me become the type of person I want to be. I’m not really sure about the specifics, but I know that as long as I stick to the frameworks of my life there will be no wrong decisions. Sometimes you win, sometimes you learn. ' },
    ],
    parent: 'poem:letters-to-a-young-creator',
    width: 'half',
  },
];

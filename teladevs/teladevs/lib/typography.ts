// A one-letter word never ends a line. This is an ordinary rule of
// typesetting — obligatory in Lithuanian and Polish practice for the
// one-letter prepositions (į, o, u), and the reason English "I" should
// not be left hanging either.
//
// It is also the only thing that puts the English headline on three
// lines, which the measure alone cannot. A line breaks on the next
// *word*, not the next sentence: "I" is about 430px wide once appended
// to "I build.", while the longest line "I maintain." needs 526px, so
// every measure wide enough to hold the third sentence is also wide
// enough to drag the next "I" up. Binding each one-letter word to the
// word after it with a non-breaking space makes "I build." a single
// unbreakable unit, and the sentences fall onto their own lines on
// their own.
//
// Done in code rather than by typing U+00A0 into the message files,
// where it would be an invisible character nobody editing the copy
// could see, and would have to be re-applied by hand to every future
// headline.
//
// Applied in TWO places, and both are needed — see HeroAnimator, which
// re-applies it through SplitText's prepareText hook because SplitText
// strips the character back out.
export function bindOneLetterWords(text: string) {
  return text.replace(/(^|\s)(\S)\s+/g, "$1$2\u00A0");
}

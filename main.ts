// Entry for make.fun's "Sell Ice to a Penguin in One Line" bounty:
// one line, at most 199 characters, that sells ice to a penguin.
// Candidates considered: "It's not ice - it's a limited-edition
// iceberg, pre-chilled, locally sourced, and your neighbors already
// have two." (salesy, but "limited-edition" plus "neighbors have two"
// is a generic pitch frame), "Why waddle to the glacier when the
// glacier can come to you? Premium ice, delivered, still colder than
// your ex." (the ex joke is the most common closer in pitch contests),
// "Buy one iceberg, get the second free - because even penguins know
// a BOGO beats a blizzard." (a BOGO gag is a coupon, not a sale), and
// "It's the only ice with a loyalty program: buy ten cubes, the
// eleventh freezes your enemies." (fun, but it sells a loyalty card,
// not the ice). The winner names the absurdity head-on and still
// closes the sale: the penguin is literally standing on ice, so the
// pitch has to claim this ice is better than the ice under its feet -
// "artisanal, hand-cut, 12% colder than the ice you're standing on" -
// with a neighbor-rivalry nudge to finish: buy before the neighbor
// does. It is a real sales line aimed at the one customer who needs
// ice least. Running the program prints the line, and nothing else.

/** One line, at most 199 characters, that sells ice to a penguin. */
function penguinPitch(): string {
  // One line, 135 characters: the ice is colder than the ice it stands on.
  const line =
    "Artisanal, hand-cut, and guaranteed 12% colder than the ice you're standing on — upgrade your iceberg today, before your neighbor does.";
  return line;
}

console.log(penguinPitch());

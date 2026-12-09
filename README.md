# Writers Market

**An exchange where the only currency is reading and writing.** A final project for *The Internet of Care*.

Every story on the site trades like a stock. Visitors read to earn tokens, spend them to buy into the continuation they like, and then write the next line by hand.

## How it works
- **Reading earns tokens.** Every 10 seconds spent reading a story earns one token. The balance is always shown in the corner.
- **Stories branch.** Each line can have several continuations written by different people, each with votes.
- **Buy to follow.** Buying a continuation costs 5 tokens, gives it your vote and adds it to your path. You can cut your path back and pick another branch.
- **Then write.** Your line continues from the end of your path, in the font and color you choose.
- **Write by hand.** Pasting and dropping text are refused. Every keystroke, pause and deletion is recorded, and anyone can replay how a line was written.
- **Effort pays.** Writing time, revisions and pauses earn tokens back. Text that appears all at once earns nothing.
- **The daily first line.** Each day a new listing opens from a famous public-domain first line (Dickens, Tolstoy, Brontë, Twain, Cervantes, Fitzgerald and more). Your first line written there earns a 15-token bonus.
- **Book and quote of the day.** A public-domain book recommendation (with a free Project Gutenberg link, and a link to its listing when it trades on the market) and a quote from a classic writer, both changing every day.
- **Writer trivia.** Eight questions a day, each about a different author, shown with an illustrated portrait. Right answers pay 3 tokens, three in a row pay 5 more, and a perfect round wins a line pass.
- **Word game.** Fill a blank with the most surprising adjective that still fits, rated for sense and creativity.
- **Music.** Piano, rain and fireplace sounds, composed live in the browser with the Web Audio API (no audio files), mixed from the Music button.
- **How stories end.** A writer can mark a line as the ending. When readers give it 3 votes, the *closing bell* rings: the branch is printed as a finished book and its writers split a 30-token dividend. Every story also has a *term* (12 lines or a set date); at maturity its most-voted path becomes the official edition. A story with no activity for 7 days goes *out of print* until someone revives it for 20 tokens.
- **The Library.** Every finished book, printed as a clean edition with its writers credited, plus each writer's own library (every contributor keeps a copy) and the out-of-print shelf. It opens with an epigraph from Jorge Luis Borges's "Poema de los dones" (1960), quoted briefly with attribution; the English translation was written for this site.
- **Quiet stories fade.** Stories nobody reads or writes in lose value and grey out.

## Sources
Each story opens from a public-domain passage: Virginia Woolf (*Mrs Dalloway*, 1925), Emily Dickinson (1891), Walt Whitman (*Leaves of Grass*, 1892), Rabindranath Tagore (*Gitanjali*, 1912), Rubén Darío (*Cantos de vida y esperanza*, 1905), José Martí (*Versos sencillos*, 1891) and William Shakespeare (Sonnet 18, 1609). English translations of Darío and Martí were written for this site. The daily first lines come from public-domain editions on Project Gutenberg. Writer portraits are original SVG illustrations; real public-domain portraits can be added in `img/authors/`. Framing draws on the Internet Society's *A Brief History of the Internet*.

## Running it
Open `index.html` in a browser, or publish with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). Everything is stored in the visitor's browser (localStorage); there is no server. The sample lines are marked as samples.

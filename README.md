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
- **Quiet stories fade.** Stories nobody reads or writes in lose value and grey out.

## Sources
Each story opens from a public-domain passage: Virginia Woolf (*Mrs Dalloway*, 1925), Emily Dickinson (1891), Walt Whitman (*Leaves of Grass*, 1892), Rabindranath Tagore (*Gitanjali*, 1912), Rubén Darío (*Cantos de vida y esperanza*, 1905), José Martí (*Versos sencillos*, 1891) and William Shakespeare (Sonnet 18, 1609). English translations of Darío and Martí were written for this site. Framing draws on the Internet Society's *A Brief History of the Internet*.

## Running it
Open `index.html` in a browser, or publish with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). Everything is stored in the visitor's browser (localStorage); there is no server. The sample lines are marked as samples.

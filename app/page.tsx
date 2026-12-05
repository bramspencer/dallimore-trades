import Image from "next/image";

/** Holding page at the root of go.dallimoretrades.com.au: just the logo on navy.
 *  Landing pages live at /bathroom-renovations/<location>. */
export default function Home() {
  return (
    <main className="holding">
      <h1>
        <Image src="/logos/DallimoreTrades_Logo_LandscapeLight.svg" alt="Dallimore Trades" width={351} height={103} priority unoptimized />
      </h1>
    </main>
  );
}

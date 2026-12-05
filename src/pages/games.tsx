import React from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import PageCards, {type PageItem} from "@site/src/components/PageCards";

const games: PageItem[] = [
	{
		title: "Who's That?",
		description: "A face-memory game: study a face, then pick it out, spot what changed, or build it back",
		link: "https://whos-that.motlin.com/",
		iconUrl: "/img/whos-that-favicon.svg",
		previewUrl: "https://whos-that.motlin.com/og.jpg",
	},
];

const kids: PageItem[] = [
	{
		title: "Levi's Games",
		description: "Strategy, puzzle, and party games Levi and I made together",
		link: "https://levi.motlin.com/",
		emoji: "🎮",
	},
	{
		title: "Nathan's Games",
		description: "Arcade games Nathan and I made together",
		link: "https://nathan.motlin.com/",
		emoji: "🕹️",
	},
];

export default function GamesIndex()
{
	return (
		<Layout title="Games" description="Games you can play on motlin.com">
			<main className="container margin-vert--lg">
				<Heading as="h1">🎮 Games</Heading>
				<p className="text--lg margin-bottom--lg">
					Puzzles, party games, and strategy games you can play in the browser.
				</p>

				<PageCards pages={games} buttonLabel="Play" />

				<Heading as="h2">Collaborations with my kids</Heading>
				<PageCards pages={kids} buttonLabel="Visit" />
			</main>
		</Layout>
	);
}

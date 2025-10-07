import { useEffect, useState } from "react";
import CardComp from "./components/CardComp";
import ModalComp from "./components/ModalComp";
import cards from "./data/cards.json";
import type { TCard, TCardList } from "./types/card.types";

// --- helpers ---
const createGameCards = (): TCardList => {
	const pairs = (cards as TCard[]).flatMap((card) => [
		{ ...card, id: card.id },
		{ ...card, id: card.id + 100 },
	]);
	return pairs;
};

const shuffleCards = (arr: TCardList): TCardList =>
	[...arr].sort(() => Math.random() - 0.5);

const App = () => {
	// state
	const [gameCards, setGameCards] = useState<TCardList>(() =>
		shuffleCards(createGameCards())
	);

	const resetGame = () => {
		setGameOver(false);
		setMoves(0);
		setMatches(0);
		setFlippedCards([]);
		setIsBusy(false);
		setGameCards(shuffleCards(createGameCards())); // fresh, shuffled deck
	};



	// flipped cards store only the card "name" (type safe!)
	const [flippedCards, setFlippedCards] = useState<TCard["name"][]>([]);

	const [moves, setMoves] = useState(0);
	const [matches, setMatches] = useState(0);
	const [gameOver, setGameOver] = useState(false);

	// to block extra clicks while resolving a pair
	const [isBusy, setIsBusy] = useState(false);
	// derived stats (must come AFTER the hooks above)
	const mistakes = Math.max(0, moves - matches);
	const totalPairs = gameCards.length / 2 || 6;

	const getEmojiForMistakes = (m: number) => {
		if (m <= 2) return "🤯";
		if (m <= 4) return "🎉";
		if (m <= 7) return "🙂";
		return "🫠";
	};


	const handleCardClick = (clickedCard: TCard) => {
		// already resolving? or already matched? or already two open? bail
		if (isBusy) return;
		if (clickedCard.matched) return;
		if (flippedCards.length === 2) return;

		// avoid clicking the same visual card twice (id unique per tile)
		if (clickedCard.flipped) return;

		// flip the clicked card
		setGameCards((prev) =>
			prev.map((card) =>
				card.id === clickedCard.id ? { ...card, flipped: !card.flipped } : card
			)
		);

		// record its "name" for comparison
		setFlippedCards((prev) => [...prev, clickedCard.name]);
	};

	// compare two flipped cards
	useEffect(() => {
		if (flippedCards.length !== 2) return;

		setMoves((prev) => prev + 1);

		const [firstCard, secondCard] = flippedCards;

		if (firstCard === secondCard) {
			// it's a match
			setMatches((prev) => prev + 1);
			setFlippedCards([]); // allow next turn
			setGameCards((prev) =>
				prev.map((card) =>
					card.name === firstCard ? { ...card, matched: true } : card
				)
			);
		} else {
			// not a match -> flip both back after ~1s
			setIsBusy(true);
			setTimeout(() => {
				setGameCards((prev) =>
					prev.map((card) =>
						flippedCards.includes(card.name) ? { ...card, flipped: false } : card
					)
				);
				setFlippedCards([]);
				setIsBusy(false);
			}, 1000);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [flippedCards]);

	// end of game
	useEffect(() => {
		if (gameCards.length > 0 && matches === gameCards.length / 2) {
			setGameOver(true);
		}
	}, [matches, gameCards.length]);

	return (
		<div className="main_section">
			<header className="topbar">
				<h1>Memory Game</h1>

				<div className="stats">
					<span><strong>Moves:</strong> {moves}</span>
					<span><strong>Matches:</strong> {matches}/{totalPairs}</span>
					<span><strong>Mistakes:</strong> {mistakes}</span>
					<button className="btn btn-primary" onClick={resetGame} aria-label="Restart game">
						↻ Restart
					</button>
				</div>
			</header>

			<div className={`card_container ${isBusy ? "is-busy" : ""}`}>
				{gameCards.map((card) => (
					<CardComp key={card.id} card={card} clickProp={handleCardClick} />
				))}
			</div>

			<ModalComp
				showModal={gameOver}
				toggleModal={setGameOver}
				onRestart={resetGame}
				emoji={getEmojiForMistakes(mistakes)}
				moves={moves}
				matches={matches}
				mistakes={mistakes}
			/>


		</div>
	);
};

export default App;

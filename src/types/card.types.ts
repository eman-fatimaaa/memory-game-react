// Base shape coming from cards.json
export type TCardBase = {
	id: number;
	name: string;
	image: string;
  };
  
  // Runtime shape used in the app (flip/match are added in state)
  export type TCard = TCardBase & {
	flipped?: boolean;   // optional so JSON without these still type-checks
	matched?: boolean;   // optional so JSON without these still type-checks
  };
  
  // Convenience type for arrays of cards
  export type TCardList = TCard[];
  
  export type TCardProps = {
	card: TCard;
	clickProp: (card: TCard) => void; // will trigger a function in App
  };
  

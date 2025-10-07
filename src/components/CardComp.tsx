import type { TCardProps } from "../types/card.types";

export default function CardComp({ clickProp, card }: TCardProps) {
  const handleClick = () => {
    if (card.matched) return;
    clickProp(card);
  };

  const onKey = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const imgSrc = new URL(`../assets/${card.image}`, import.meta.url).href;

  const classNames = [
    "card",
    card.flipped ? "animate__rotate" : "",
    card.matched ? "is-matched animate__animated animate__pulse" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={!!card.flipped}
      aria-label={card.name}
      onKeyDown={onKey}
      onClick={handleClick}
      className={classNames}
    >
      <img src={imgSrc} alt={card.name} />
    </article>
  );
}

// Pick a stable color from the title, so each missing cover looks different
function colorFor(title = "") {
  let hash = 0;
  for (const ch of title) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${190 + (hash % 70)} 45% 28%)`; // blues and teals only
}

function Cover({ title, cover }) {
  const shape = "aspect-[2/3] w-full rounded-sm shadow-lg";

  if (cover) {
    return (
      <img
        src={cover}
        alt={`Cover of ${title}`}
        loading="lazy"
        className={`${shape} object-cover`}
      />
    );
  }

  return (
    <div
      style={{ backgroundColor: colorFor(title) }}
      className={`${shape} flex items-end border-l-8 border-black/20 p-4`}
    >
      <span className="line-clamp-5 font-serif text-lg font-bold leading-tight text-white/90">
        {title}
      </span>
    </div>
  );
}

export default Cover;
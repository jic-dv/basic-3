/* eslint-disable no-unused-vars */
const PropertyTypeIcons = ({ value, onChange, items = [] }) => {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {items.map(({ id, label, Icon }) => {
        const active = value === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={[
              "group inline-flex items-center justify-center rounded-full border transition",
              "h-12 w-12",
              active
                ? "border-white/30 bg-white text-zinc-900"
                : "border-white/20 bg-white/10 text-white hover:bg-white/15",
            ].join(" ")}
            aria-label={label}
            title={label}
          >
            <Icon
              className={[
                "text-xl transition-transform duration-200 ease-out",
                active ? "" : "group-hover:scale-110",
              ].join(" ")}
            />
          </button>
        );
      })}
    </div>
  );
};

export default PropertyTypeIcons;

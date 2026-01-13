const CommuneSelect = ({ value, onChange, options = [], disabled }) => {
  return (
    <label className="block w-full">
      <span className="text-[11px] font-bold text-zinc-500">Comuna</span>

      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : "")}
        disabled={disabled}
        className={[
          "mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold text-zinc-800 outline-none",
          "focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20",
          disabled ? "opacity-60" : "",
        ].join(" ")}
      >
        <option value="">Seleccione</option>
        {options.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );
};

export default CommuneSelect;

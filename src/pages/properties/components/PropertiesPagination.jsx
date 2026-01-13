import { useMemo } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useFilterProperties } from "../../../context/filters/FilterPropertiesContext";
import { useProperties } from "../../../context/properties/PropertiesContext";

const getPaginationRange = (current, total) => {
  // Devuelve array con números y "..."
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  const range = [1];

  if (left > 2) range.push("...");

  for (let i = left; i <= right; i++) range.push(i);

  if (right < total - 1) range.push("...");

  range.push(total);

  return range;
};

const PageButton = ({ active, disabled, children, onClick }) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        "h-10 min-w-10 rounded-xl px-3 text-sm font-bold transition",
        "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100",
        "disabled:cursor-not-allowed disabled:opacity-50",
        active
          ? "border-brand-500 bg-brand-500 text-white hover:bg-brand-500"
          : "",
      ].join(" ")}
    >
      {children}
    </button>
  );
};

const PropertiesPagination = () => {
  const { meta } = useProperties();
  const { filters, setFilterField } = useFilterProperties();

  const totalPages = Number(meta?.totalPages || 1);
  const currentPage = Number(filters?.page || 1);

  const range = useMemo(
    () => getPaginationRange(currentPage, totalPages),
    [currentPage, totalPages]
  );

  if (totalPages <= 1) return null;

  const goTo = (p) => setFilterField("page", p);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <PageButton
        disabled={currentPage <= 1}
        onClick={() => goTo(Math.max(1, currentPage - 1))}
      >
        <FiChevronLeft />
      </PageButton>

      {range.map((item, idx) =>
        item === "..." ? (
          <div
            key={`dots-${idx}`}
            className="px-2 text-sm font-bold text-zinc-400"
          >
            …
          </div>
        ) : (
          <PageButton
            key={item}
            active={item === currentPage}
            onClick={() => goTo(item)}
          >
            {item}
          </PageButton>
        )
      )}

      <PageButton
        disabled={currentPage >= totalPages}
        onClick={() => goTo(Math.min(totalPages, currentPage + 1))}
      >
        <FiChevronRight />
      </PageButton>
    </div>
  );
};

export default PropertiesPagination;

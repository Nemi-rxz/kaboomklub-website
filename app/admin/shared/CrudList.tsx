import Link from "next/link";
import StatusBadge from "@/components/admin/StatusBadge";

type Column = { key: string; label: string };

function CellValue({ row, column }: { row: Record<string, unknown>; column: Column }) {
  if (column.key === "status") {
    return <StatusBadge status={String(row[column.key] ?? "")} />;
  }
  return <>{String(row[column.key] ?? "-")}</>;
}

export default function CrudList({
  title,
  eyebrow,
  createHref,
  editBase,
  search,
  rows,
  columns,
  deleteAction,
  showCreate = true,
}: {
  title: string;
  eyebrow: string;
  createHref: string;
  editBase: string;
  search?: string;
  rows: Record<string, unknown>[];
  columns: Column[];
  deleteAction?: (id: string) => Promise<void>;
  showCreate?: boolean;
}) {
  const titleColumn = columns[0];
  const detailColumns = columns.slice(1);

  return (
    <div className="p-4 text-white sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b3241b]">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-black uppercase sm:text-3xl">{title}</h1>
        </div>
        {showCreate && (
          <Link
            href={createHref}
            className="bg-[#b3241b] px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] sm:px-5 sm:py-3"
          >
            New +
          </Link>
        )}
      </div>

      <form className="mb-6 flex flex-col gap-2 sm:max-w-xl sm:flex-row sm:gap-3">
        <input
          name="q"
          defaultValue={search}
          placeholder={`Search ${title.toLowerCase()}`}
          className="w-full border border-white/10 bg-[#111] px-3 py-2.5 text-sm text-white outline-none focus:border-[#b3241b]"
        />
        <button className="border border-white/20 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.15em]">
          Search
        </button>
      </form>

      {rows.length === 0 ? (
        <div className="border border-white/10 bg-[#111]">
          <p className="p-10 text-center text-sm text-white/30">
            No {title.toLowerCase()} found.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile: stacked cards */}
          <ul className="space-y-3 md:hidden">
            {rows.map((row) => {
              const id = String(row._id);
              return (
                <li key={id} className="border border-white/10 bg-[#111] p-4">
                  <Link
                    href={`${editBase}/${id}`}
                    className="block break-words text-sm font-bold text-white hover:text-[#f2c14e]"
                  >
                    {String(row[titleColumn.key] ?? "")}
                  </Link>
                  <dl className="mt-3 space-y-1.5">
                    {detailColumns.map((column) => (
                      <div
                        key={column.key}
                        className="flex items-start justify-between gap-4 text-xs"
                      >
                        <dt className="shrink-0 font-black uppercase tracking-[0.15em] text-white/35">
                          {column.label}
                        </dt>
                        <dd className="min-w-0 break-words text-right text-white/70">
                          <CellValue row={row} column={column} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center gap-4 border-t border-white/5 pt-3 text-[10px] font-bold uppercase tracking-[0.1em]">
                    <Link href={`${editBase}/${id}`} className="text-[#f2c14e]">
                      View
                    </Link>
                    {deleteAction && (
                      <form action={deleteAction.bind(null, id)}>
                        <button className="text-[#b3241b]">Delete</button>
                      </form>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop: table */}
          <div className="hidden overflow-x-auto border border-white/10 bg-[#111] md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.15em] text-white/40">
                  {columns.map((column) => (
                    <th key={column.key} className="px-4 py-3">
                      {column.label}
                    </th>
                  ))}
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const id = String(row._id);
                  return (
                    <tr key={id} className="border-b border-white/5">
                      <td className="px-4 py-3 font-bold text-white">
                        <Link
                          href={`${editBase}/${id}`}
                          className="hover:text-[#f2c14e]"
                        >
                          {String(row[titleColumn.key] ?? "")}
                        </Link>
                      </td>
                      {detailColumns.map((column) => (
                        <td key={column.key} className="px-4 py-3 text-white/60">
                          <CellValue row={row} column={column} />
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex gap-3 text-[10px] font-bold uppercase tracking-[0.1em]">
                          <Link href={`${editBase}/${id}`} className="text-[#f2c14e]">
                            View
                          </Link>
                          {deleteAction && (
                            <form action={deleteAction.bind(null, id)}>
                              <button className="text-[#b3241b]">Delete</button>
                            </form>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function getAlignClass(align = 'left') {
  if (align === 'right') return 'text-right'
  if (align === 'center') return 'text-center'
  return 'text-left'
}

function getRowKey(row, rowKey, index) {
  if (typeof rowKey === 'function') return rowKey(row)
  if (typeof rowKey === 'string') return row[rowKey]
  return row.id || index
}

export default function DataTable({
  columns,
  rows,
  rowKey = 'id',
  emptyMessage = 'No hay datos disponibles para mostrar.',
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                className={`border-b border-slate-100 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-brand-700)] ${getAlignClass(column.align)}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-sm text-slate-500"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr key={getRowKey(row, rowKey, index)} className="transition hover:bg-slate-50/80">
                {columns.map((column) => (
                  <td
                    key={`${getRowKey(row, rowKey, index)}-${column.header}`}
                    className={`border-b border-slate-100 px-4 py-4 text-sm text-slate-600 ${getAlignClass(column.align)} ${column.cellClassName || ''}`.trim()}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

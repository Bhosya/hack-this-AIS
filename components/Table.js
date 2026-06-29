import { Search, Inbox } from 'lucide-react';

export default function Table({ headers, data, renderRow, onSearch, searchPlaceholder }) {
  return (
    <div className="card overflow-hidden !p-0">
      {onSearch && (
        <div className="p-4 border-b border-slate-800">
          <div className="relative">
            <input
              type="text"
              placeholder={searchPlaceholder || 'Cari data...'}
              onChange={(e) => onSearch(e.target.value)}
              className="input-field pl-10 text-xs"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800/60">
          <thead>
            <tr>
              {headers.map((header, i) => (
                <th key={i} className="table-header">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {data.length === 0 ? (
              <tr>
                <td colSpan={headers.length} className="px-6 py-12 text-center text-slate-500">
                  <Inbox className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                  <p className="text-xs">Tidak ada data yang ditemukan</p>
                </td>
              </tr>
            ) : (
              data.map((row, i) => renderRow(row, i))
            )}
          </tbody>
        </table>
      </div>
      {data.length > 0 && (
        <div className="px-6 py-3.5 bg-slate-950/20 border-t border-slate-800/60 text-xs text-slate-400 font-medium">
          Menampilkan {data.length} data
        </div>
      )}
    </div>
  );
}

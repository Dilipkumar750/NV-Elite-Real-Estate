import { useMemo, useRef, useState } from 'react';
import { AllCommunityModule, ModuleRegistry, themeQuartz } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { Download, Search } from 'lucide-react';
import { resolveImgUrl } from '../utils/imageUrl.js';

ModuleRegistry.registerModules([AllCommunityModule]);

const nvEliteGridTheme = themeQuartz.withParams({
  backgroundColor: '#FFFFFF',
  headerBackgroundColor: '#0B2347',
  headerTextColor: '#FFFFFF',
  oddRowBackgroundColor: '#F8FAFC',
  rowHoverColor: '#FBF4E4',
  accentColor: '#EA580C',
  borderColor: '#E2E8F0',
  fontFamily: '"Roboto Condensed", ui-sans-serif, system-ui, sans-serif',
  headerFontFamily: '"Roboto Mono", ui-monospace, monospace',
  fontSize: 15,
  headerFontSize: 12,
  rowHeight: 58,
  headerHeight: 46,
  wrapperBorderRadius: 12,
});

export function PropertyAgGrid({ properties, onViewProperty }) {
  const gridRef = useRef(null);
  const [quickFilterText, setQuickFilterText] = useState('');

  const columnDefs = useMemo(
    () => [
      {
        field: 'siteName',
        headerName: 'Site Name',
        minWidth: 220,
        flex: 1.4,
        filter: true,
        cellRenderer: (params) => {
          const item = params.data || {};
          const imgSrc = resolveImgUrl(
            item.image || (Array.isArray(item.images) && item.images[0]),
            '/images/tn_gated_community_plots_1794897580657.jpg'
          );
          return (
            <div className="flex items-center gap-3 py-1">
              <img
                src={imgSrc}
                alt={item.siteName || 'Property'}
                className="w-10 h-10 rounded-md object-cover shrink-0 border border-slate-200"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/tn_gated_community_plots_1794897580657.jpg';
                }}
              />
              <div className="min-w-0 leading-tight">
                <div className="font-bold text-[#0B2347] truncate">
                  {item.siteName}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  {item.status}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        field: 'type',
        headerName: 'Property Type',
        minWidth: 165,
        flex: 1,
        filter: true,
      },
      {
        field: 'location',
        headerName: 'Location',
        minWidth: 195,
        flex: 1.2,
        filter: true,
      },
      {
        field: 'priceFormatted',
        headerName: 'Price',
        minWidth: 125,
        flex: 0.8,
        comparator: (_a, _b, nodeA, nodeB) =>
          (nodeA?.data?.priceInLakhs || 0) - (nodeB?.data?.priceInLakhs || 0),
        cellClass: 'font-bold text-[#0B2347] tabular-nums',
      },
      {
        field: 'areaSqFt',
        headerName: 'Area (sq. ft.)',
        minWidth: 130,
        flex: 0.8,
        valueFormatter: (p) =>
          p.value ? `${Number(p.value).toLocaleString('en-IN')} sq.ft` : '',
        cellClass: 'tabular-nums',
      },
      {
        field: 'dtcpApprovedYear',
        headerName: 'DTCP Year',
        minWidth: 110,
        flex: 0.65,
        filter: true,
        cellClass: 'tabular-nums',
      },
      {
        field: 'dtcpNumber',
        headerName: 'Approval No.',
        minWidth: 165,
        flex: 1,
        filter: true,
        cellClass: 'tabular-nums text-slate-700',
      },
      {
        field: 'surveyNumber',
        headerName: 'Survey No.',
        minWidth: 155,
        flex: 0.95,
        filter: true,
        cellClass: 'tabular-nums text-slate-700',
      },
      {
        field: 'availablePlots',
        headerName: 'Availability',
        minWidth: 155,
        flex: 0.95,
        filter: true,
        cellClass: 'font-semibold text-emerald-800',
      },
      {
        headerName: 'Actions',
        colId: 'actions',
        minWidth: 205,
        sortable: false,
        filter: false,
        pinned: 'right',
        cellRenderer: (params) => {
          const item = params.data;
          return (
            <div className="flex items-center gap-2 h-full">
              <button
                type="button"
                onClick={() => onViewProperty(item, false)}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-md transition-colors whitespace-nowrap"
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => onViewProperty(item, true)}
                className="px-3 py-1.5 text-xs font-semibold text-[#0B2347] bg-white border border-slate-300 hover:border-[#0B2347] rounded-md transition-colors whitespace-nowrap"
              >
                Book Visit
              </button>
            </div>
          );
        },
      },
    ],
    [onViewProperty]
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      filter: false,
    }),
    []
  );

  const handleExportCsv = () => {
    gridRef.current?.api?.exportDataAsCsv({
      fileName: 'nv-elite-properties-dtcp-directory.csv',
      columnKeys: [
        'siteName',
        'type',
        'location',
        'priceFormatted',
        'areaSqFt',
        'dtcpApprovedYear',
        'dtcpNumber',
        'surveyNumber',
        'availablePlots',
        'status',
      ],
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="small-orange-label text-xs uppercase">
            AG Grid Property &amp; DTCP Ledger
          </span>
          <h3 className="font-display text-2xl font-bold text-[#0B2347] mt-0.5">
            Interactive Property Directory
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={quickFilterText}
              onChange={(e) => setQuickFilterText(e.target.value)}
              placeholder="Search site, DTCP no, survey..."
              aria-label="Quick search AG Grid property directory"
              className="pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B2347] w-64"
            />
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#FB923C]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="w-full" style={{ height: 470 }}>
        <AgGridReact
          ref={gridRef}
          theme={nvEliteGridTheme}
          rowData={properties}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          quickFilterText={quickFilterText}
          pagination={true}
          paginationPageSize={8}
          paginationPageSizeSelector={[5, 8, 12, 20]}
          animateRows={true}
        />
      </div>
    </div>
  );
}

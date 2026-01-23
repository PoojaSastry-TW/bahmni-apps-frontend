import {
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  DataTableHeader,
  DataTableSkeleton,
  TableExpandRow,
  TableExpandHeader,
  TableExpandedRow,
} from '@carbon/react';
import classnames from 'classnames';
import React, { useState } from 'react';
import styles from './styles/SortableDataTable.module.scss';

interface SortableDataTableProps<T> {
  headers: DataTableHeader[];
  rows: T[];
  sortable?: { key: string; sortable: boolean }[];
  ariaLabel: string;
  loading?: boolean;
  errorStateMessage?: string | null;
  emptyStateMessage?: string;
  renderCell?: (row: T, cellId: string) => React.ReactNode;
  className?: string;
  expandable?: boolean;
  renderExpandedContent?: (row: T) => React.ReactNode;
}

export const SortableDataTable = <T extends { id: string }>({
  headers,
  rows,
  ariaLabel,
  sortable = headers.map((header) => ({ key: header.key, sortable: true })),
  loading = false,
  errorStateMessage = null,
  emptyStateMessage = 'No data available.',
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  renderCell = (row, cellId) => (row as any)[cellId],
  className = 'sortable-data-table',
  expandable = false,
  renderExpandedContent,
}: SortableDataTableProps<T>) => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  if (errorStateMessage) {
    return (
      <p
        data-testid="sortable-table-error"
        className={styles.sortableDataTableBodyEmpty}
      >
        {errorStateMessage}
      </p>
    );
  }

  if (loading) {
    return (
      <div data-testid="sortable-table-skeleton" className={className}>
        <DataTableSkeleton
          columnCount={headers.length}
          rowCount={5}
          showHeader={false}
          showToolbar={false}
          compact
          className={styles.sortableDataTableSkeleton}
        />
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <p
        data-testid="sortable-table-empty"
        className={styles.sortableDataTableBodyEmpty}
      >
        {emptyStateMessage}
      </p>
    );
  }

  const rowMap = new Map(rows.map((row) => [row.id, row]));

  const toggleRow = (rowId: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  };

  return (
    <div
      className={classnames(className, styles.sortableDataTableBody)}
      data-testid="sortable-data-table"
    >
      <DataTable rows={rows} headers={headers} isSortable size="md">
        {({
          rows: tableRows,
          headers: tableHeaders,
          getHeaderProps,
          getRowProps,
          getTableProps,
        }) => (
          <Table {...getTableProps()} aria-label={ariaLabel} size="md">
            <TableHead>
              <TableRow>
                {expandable && <TableExpandHeader />}
                {tableHeaders.map((header) => {
                  const headerProps = getHeaderProps({
                    header,
                    isSortable:
                      sortable.find((s) => s.key === header.key)?.sortable ??
                      false,
                  });
                  return (
                    <TableHeader {...headerProps} key={header.key}>
                      {header.header}
                    </TableHeader>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableRows.map((row) => {
                const originalRow = rowMap.get(row.id)!;
                const isExpanded = expandedRows.has(row.id);
                return (
                  <React.Fragment key={row.id}>
                    <TableExpandRow
                      {...getRowProps({ row })}
                      isExpanded={isExpanded}
                      onExpand={() => toggleRow(row.id)}
                    >
                      {row.cells.map((cell) => (
                        <TableCell key={cell.id}>
                          {renderCell(originalRow, cell.info.header)}
                        </TableCell>
                      ))}
                    </TableExpandRow>
                    {expandable && isExpanded && renderExpandedContent && (
                      <TableExpandedRow colSpan={tableHeaders.length + 1}>
                        {renderExpandedContent(originalRow)}
                      </TableExpandedRow>
                    )}
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        )}
      </DataTable>
    </div>
  );
};

import DataTable, { TableColumn } from "react-data-table-component";
import { dataTableStyles } from "../shared/customStyles";
import useTheme from "../hooks/useTheme";

interface DataTableBaseProps<T> {
    title?: string;
    columns: TableColumn<T>[];
    data: T[];
    pagination?: boolean;
    paginationPerPage?: number;
    paginationTotalRows?: number;
    onChangePage?: (page: number, totalRows: number) => void;
    onChangeRowsPerPage?: (
        currentRowsPerPage: number,
        currentPage: number
    ) => void;
    progressPending?: boolean;
};

function DataTableBase<T>({
    title,
    columns,
    data,
    pagination = true,
    paginationPerPage = 10,
    paginationTotalRows,
    onChangePage,
    onChangeRowsPerPage,
    progressPending = false,
}: DataTableBaseProps<T>) {

    const themeColor = useTheme();

    const tableColors = themeColor?.[0] === "dark" ? { textColor: "white", bgColor: "#1f2937" } : { textColor: "black", bgColor: "white" };

    return (
        <DataTable
            title={title}
            columns={columns}
            data={data}
            customStyles={dataTableStyles(tableColors)}
            pagination={pagination}
            paginationServer={Boolean(onChangePage)}
            paginationPerPage={paginationPerPage}
            paginationTotalRows={paginationTotalRows}
            onChangePage={onChangePage}
            onChangeRowsPerPage={onChangeRowsPerPage}
            progressPending={progressPending}
            responsive
        />
    );
};

export default DataTableBase;
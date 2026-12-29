import { TableStyles } from "react-data-table-component";
import { GroupBase, StylesConfig } from "react-select";

export type SelectOption = {
    label: string;
    value: string;
};

export const reactSelectCustomStyles: StylesConfig<
    SelectOption,
    false,
    GroupBase<SelectOption>
> = {
    menuPortal: (base) => ({
        ...base,
        zIndex: 9999,
    }),

    groupHeading: (base) => ({
        ...base,
        backgroundColor: "#2A2443",
        padding: "6px 10px",
        margin: 0,
        display: "flex",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
        fontWeight: "bold",
        boxSizing: "border-box",
    }),

    control: (base, state) => ({
        ...base,
        borderColor: "#d1d5db",
        backgroundColor: state.isDisabled ? "#f9fafb" : 'white',
        boxShadow: "none",
        "&:hover": {
            borderColor: "#d1d5db",
        },
        fontSize: "14px",
        padding: "2px 4px",
        color: "black",
        borderRadius: "6px",
    }),

    singleValue: (base) => ({
        ...base,
        color: "black",
        fontWeight: 500,
    }),

    input: (base) => ({
        ...base,
        color: "black",
    }),

    placeholder: (base) => ({
        ...base,
        color: "#9CA3AF",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
    }),

    option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
            ? "#2A2443"
            : state.isFocused
                ? "#DBEAFE"
                : "white",
        color: state.isSelected ? "white" : "black",
        fontSize: "14px",
        margin: "4px 0",
        cursor: state.isDisabled ? "not-allowed" : "pointer",
    }),
};

interface tableColorsProps {
    textColor: string;
    bgColor: string;
};

export const dataTableStyles = (tableColors: tableColorsProps): TableStyles => {
    return {
        header: {
            style: {
                fontSize: "22px",
                fontWeight: "bold",
                color: "#333",
                padding: "10px",
            },
        },
        headRow: {
            style: {
                backgroundColor: tableColors.bgColor,
                fontSize: "14px",
                margin: "0 6px",
                borderTopLeftRadius: "5px",
                borderTopRightRadius: "5px",
            },
        },
        headCells: {
            style: {
                color: tableColors.textColor,
                fontWeight: 600,
            },
        },
        rows: {
            style: {
                fontSize: "14px",
                color: tableColors.textColor,
                fontWeight: 400,
                backgroundColor: tableColors.bgColor,
            },
        },
        pagination: {
            style: {
                borderTop: "1px solid #ccc",
                padding: "10px",
                backgroundColor: tableColors.bgColor,
                color: tableColors.textColor,
            },
            pageButtonsStyle: {
                color: tableColors.textColor,
            },
        },
    }
};
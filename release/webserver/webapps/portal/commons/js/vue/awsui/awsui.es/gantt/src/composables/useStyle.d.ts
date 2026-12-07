import { ColorSelectStr } from '../typings/ParamOptions';
export declare function useDark(): {
    dark: import("vue").ComputedRef<boolean>;
    colorSelectStr: import("vue").ComputedRef<ColorSelectStr>;
};
declare const _default: () => {
    tableRowStyle: import("vue").ComputedRef<(level?: number | undefined) => {
        backgroundColor: string;
        height: string;
        borderColor: string;
        color: string | undefined;
    } | {
        backgroundColor?: undefined;
        height: string;
        borderColor: string;
        color: string | undefined;
    }>;
    ganttRowStyle: import("vue").ComputedRef<(level?: number | undefined) => {
        backgroundColor: string;
        height: string;
        borderColor: string;
        color: string | undefined;
        backgroundSize: string;
        backgroundImage: string;
    } | {
        backgroundColor?: undefined;
        height: string;
        borderColor: string;
        color: string | undefined;
        backgroundSize: string;
        backgroundImage: string;
    }>;
    rowWrapStyle: import("vue").ComputedRef<(index: number, uuid: string, transparent?: boolean) => {
        height: string;
        position: string;
        width: string;
        top: string;
    }>;
    headerStyle: import("vue").ComputedRef<{
        backgroundColor: string;
        borderColor: string;
        color: string;
    }>;
};
export default _default;

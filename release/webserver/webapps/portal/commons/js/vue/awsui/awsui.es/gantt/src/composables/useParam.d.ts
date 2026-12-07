import { Slots } from 'vue';
import { HeaderDateUnit } from '../typings/ParamOptions';
declare const _default: () => {
    GtParam: {
        levelColor: string[];
        expandWidth: number;
        showCheckbox: boolean;
        showExpand: boolean;
        dark: boolean;
        init: (options: import("../models/param/options").default) => void;
        readonly colNodes: {
            key: number;
            label: string;
            node: import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
                [key: string]: any;
            }> | null;
            merge: boolean;
            initData: (data: import("../typings/ParamOptions").ColumnNodeDataOptions) => import("../models/param/columnNode").ColumnNode;
        }[];
        setColNodes: (v?: any) => void;
        readonly sliderNode: import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
            [key: string]: any;
        }> | null;
        readonly tableHeaders: {
            key: number;
            label: string;
            text: string;
            initData: (data: import("../typings/ParamOptions").TableHeaderDataOptions) => import("../models/param/header").TableHeader;
            readonly width: number;
            setWidth: (v: number) => void;
        }[];
        setTableHeaders: (v?: any) => void;
        readonly ganttHeaders: {
            length: number;
            list: {
                unit: string;
                one: {
                    len: number;
                    text: string;
                }[];
            }[];
        };
        readonly ganttOptions: {
            columnSize?: import("../typings/ParamOptions").GanttColumnSize | undefined;
            showToday?: boolean | undefined;
            showWeekend?: boolean | undefined;
            showProgress?: boolean | undefined;
            header?: {
                bgColor?: string | undefined;
                textColor?: string | undefined;
            } | undefined;
            body?: {
                todayColor?: string | undefined;
                weekendColor?: string | undefined;
                bgColor?: string | undefined;
                textColor?: string | undefined;
                hoverColor?: string | undefined;
                selectColor?: string | undefined;
            } | undefined;
        };
        checkBoxWidth: number;
        rowHeight: number;
        headerHeight: number;
        readonly startDate: {
            toString: () => string;
            toDateString: () => string;
            toTimeString: () => string;
            toLocaleString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            toLocaleDateString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            toLocaleTimeString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            valueOf: () => number;
            getTime: () => number;
            getFullYear: () => number;
            getUTCFullYear: () => number;
            getMonth: () => number;
            getUTCMonth: () => number;
            getDate: () => number;
            getUTCDate: () => number;
            getDay: () => number;
            getUTCDay: () => number;
            getHours: () => number;
            getUTCHours: () => number;
            getMinutes: () => number;
            getUTCMinutes: () => number;
            getSeconds: () => number;
            getUTCSeconds: () => number;
            getMilliseconds: () => number;
            getUTCMilliseconds: () => number;
            getTimezoneOffset: () => number;
            setTime: (time: number) => number;
            setMilliseconds: (ms: number) => number;
            setUTCMilliseconds: (ms: number) => number;
            setSeconds: (sec: number, ms?: number | undefined) => number;
            setUTCSeconds: (sec: number, ms?: number | undefined) => number;
            setMinutes: (min: number, sec?: number | undefined, ms?: number | undefined) => number;
            setUTCMinutes: (min: number, sec?: number | undefined, ms?: number | undefined) => number;
            setHours: (hours: number, min?: number | undefined, sec?: number | undefined, ms?: number | undefined) => number;
            setUTCHours: (hours: number, min?: number | undefined, sec?: number | undefined, ms?: number | undefined) => number;
            setDate: (date: number) => number;
            setUTCDate: (date: number) => number;
            setMonth: (month: number, date?: number | undefined) => number;
            setUTCMonth: (month: number, date?: number | undefined) => number;
            setFullYear: (year: number, month?: number | undefined, date?: number | undefined) => number;
            setUTCFullYear: (year: number, month?: number | undefined, date?: number | undefined) => number;
            toUTCString: () => string;
            toISOString: () => string;
            toJSON: (key?: any) => string;
            getVarDate: () => VarDate;
        };
        readonly endDate: {
            toString: () => string;
            toDateString: () => string;
            toTimeString: () => string;
            toLocaleString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            toLocaleDateString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            toLocaleTimeString: {
                (): string;
                (locales?: string | string[] | undefined, options?: Intl.DateTimeFormatOptions | undefined): string;
            };
            valueOf: () => number;
            getTime: () => number;
            getFullYear: () => number;
            getUTCFullYear: () => number;
            getMonth: () => number;
            getUTCMonth: () => number;
            getDate: () => number;
            getUTCDate: () => number;
            getDay: () => number;
            getUTCDay: () => number;
            getHours: () => number;
            getUTCHours: () => number;
            getMinutes: () => number;
            getUTCMinutes: () => number;
            getSeconds: () => number;
            getUTCSeconds: () => number;
            getMilliseconds: () => number;
            getUTCMilliseconds: () => number;
            getTimezoneOffset: () => number;
            setTime: (time: number) => number;
            setMilliseconds: (ms: number) => number;
            setUTCMilliseconds: (ms: number) => number;
            setSeconds: (sec: number, ms?: number | undefined) => number;
            setUTCSeconds: (sec: number, ms?: number | undefined) => number;
            setMinutes: (min: number, sec?: number | undefined, ms?: number | undefined) => number;
            setUTCMinutes: (min: number, sec?: number | undefined, ms?: number | undefined) => number;
            setHours: (hours: number, min?: number | undefined, sec?: number | undefined, ms?: number | undefined) => number;
            setUTCHours: (hours: number, min?: number | undefined, sec?: number | undefined, ms?: number | undefined) => number;
            setDate: (date: number) => number;
            setUTCDate: (date: number) => number;
            setMonth: (month: number, date?: number | undefined) => number;
            setUTCMonth: (month: number, date?: number | undefined) => number;
            setFullYear: (year: number, month?: number | undefined, date?: number | undefined) => number;
            setUTCFullYear: (year: number, month?: number | undefined, date?: number | undefined) => number;
            toUTCString: () => string;
            toISOString: () => string;
            toJSON: (key?: any) => string;
            getVarDate: () => VarDate;
        };
        headerUnit: HeaderDateUnit;
        setGanttOptions: (opt: import("../typings/ParamOptions").ParamOptions) => void;
        setGanttHeaders: (start: string | number | Date, end: string | number | Date) => void;
        updateGanttHeaders: () => void;
        setNodes: (nodes: import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
            [key: string]: any;
        }>[] | null) => void;
        customColumn: (type: string, colVNodeKey: number, v: any) => void;
        addSlot: (name: string, slot: any) => void;
        getSlot: (name: string) => any;
        resetSize: () => void;
    };
    colSize: import("vue").ComputedRef<import("../typings/ParamOptions").GanttColumnSize>;
    oneDayWidth: import("vue").ComputedRef<4 | 7 | 8 | 15 | 30 | 60>;
};
export default _default;
export declare function useSetGanttHeader(): {
    initGanttWidth: import("vue").Ref<number>;
    setHeaders: () => void;
};
export declare function useInitParam(props: any, slots: Readonly<Slots>): void;
export declare function useExportParamFunc(): {
    updateGanttHeaderUnit: (unit: HeaderDateUnit) => void;
};

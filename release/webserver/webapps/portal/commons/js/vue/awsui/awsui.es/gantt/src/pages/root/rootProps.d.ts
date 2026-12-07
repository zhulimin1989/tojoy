import { PropType } from 'vue';
import { GanttColumnSize, ParamBodyOptions, ParamHeaderOptions } from '../../typings/ParamOptions';
declare const _default: {
    /**
     * 数据列表
     */
    data: {
        type: ArrayConstructor;
        default: () => never[];
    };
    /**
     * 数据索引的label，应当确保它是唯一的，如果不是，则会引起渲染错误。
     */
    dataIndex: {
        type: StringConstructor;
        required: boolean;
        validator: (v: string) => boolean;
    };
    /**
     * 数据中起始日期的label，默认值：startDate，如果找不到，则不会渲染甘特条
     */
    startKey: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 数据中截止日期的label，默认值：endDate。如果找不到，同时没有起始日期，则不会渲染甘特条
     */
    endKey: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 接收一个表头高度，应该保证大于30，默认值为60
     */
    headerHeight: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
        validator: (v: number | string) => true;
    };
    /**
     * 接收一个内容的行高，应该保证大于20，默认行高30（含1px的border）
     */
    rowHeight: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
        validator: (v: number | string) => true;
    };
    /**
     * 边框尺寸，0 为不显示。默认为 1
     */
    border: {
        type: NumberConstructor;
        default: number;
        validator: (v: number) => true;
    };
    /**
     * border 颜色
     */
    borderColor: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 是否显示复选框，默认为隐藏
     */
    showCheckbox: {
        type: BooleanConstructor;
    };
    /**
     * 是否显示展开按钮，如果为否，则全部展开。默认为是
     */
    showExpand: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 展开所有数据，默认展开。仅当传入了 `showExpand` 才生效
     */
    expandAll: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 甘特图表的每一列宽度
     */
    ganttColumnSize: {
        type: PropType<GanttColumnSize>;
        default: string;
        validator: (v: GanttColumnSize) => boolean;
    };
    /**
     * 显示甘特图的今日线
     */
    showToday: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 显示进度
     */
    showProgress: {
        type: BooleanConstructor;
        default: boolean;
    };
    alignment: {
        type: StringConstructor;
        default: string;
    };
    tags: {
        type: ArrayConstructor;
        default: () => never[];
    };
    rowKey: {
        type: StringConstructor;
        default: () => string;
    };
    sliderColor: {
        type: StringConstructor;
        default: () => string;
    };
    /**
     * 显示甘特图的周末背景
     */
    showWeekend: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 定义层级颜色，循环显示
     */
    levelColor: {
        type: PropType<string[]>;
        default: () => never[];
    };
    /**
     * 头部样式，一个对象
     */
    headerStyle: {
        type: PropType<ParamHeaderOptions>;
        defalut: () => {};
    };
    /**
     * 内容样式，一个对象
     */
    bodyStyle: {
        type: PropType<ParamBodyOptions>;
        default: () => {};
    };
    /**
     * 暗黑模式
     */
    dark: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 主色。它会显示在表头以及按钮上
     */
    primaryColor: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 显示设置按钮
     */
    showSettingBtn: {
        type: BooleanConstructor;
        default: boolean;
    };
};
export default _default;

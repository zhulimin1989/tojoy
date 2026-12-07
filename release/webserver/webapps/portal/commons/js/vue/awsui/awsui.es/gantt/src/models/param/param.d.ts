import { VNode } from 'vue';
import { HeaderDateOptions, HeaderDateUnit, ParamOptions } from '../../typings/ParamOptions';
import { ColumnNode } from './columnNode';
import { TableHeader } from './header';
import DefaultOptions from './options';
export declare class ParamData {
    private __cns;
    private __sn;
    private __ths;
    private __ghs;
    private __cbw;
    private __rh;
    private __hh;
    private __gos;
    private __slots;
    private __start;
    private __end;
    private __default;
    private __hu;
    /**
     * 层级颜色，循环展示
     */
    levelColor: string[];
    /**
     * 展开宽度。（每层缩进宽度）
     */
    expandWidth: number;
    /**
     * 是否显示选择框
     */
    showCheckbox: boolean;
    /**
     * 是否可以展开
     */
    showExpand: boolean;
    /**
     * 是否深色模式
     */
    dark: boolean;
    constructor();
    init(options: DefaultOptions): void;
    /**
     * 获取表格列节点
     */
    get colNodes(): ColumnNode[];
    /**
     * 设置表格列节点
     * @param v
     */
    setColNodes(v?: any | null): void;
    /**
     * 获取滑块节点
     */
    get sliderNode(): VNode<import("vue").RendererNode, import("vue").RendererElement, {
        [key: string]: any;
    }> | null;
    /**
     * 获取表格表头内容
     */
    get tableHeaders(): TableHeader[];
    /**
     * 设置表格表头内容
     * @param v
     */
    setTableHeaders(v?: any | null): void;
    /**
     * 获取甘特表头内容
     */
    get ganttHeaders(): {
        length: number;
        list: HeaderDateOptions[];
    };
    /**
     * 获取甘特属性参数
     */
    get ganttOptions(): ParamOptions;
    /**
     * 获取选择框的宽度
     */
    get checkBoxWidth(): number;
    /**
     * 设置选择框的宽度
     */
    set checkBoxWidth(w: number);
    /**
     * 获取行高
     */
    get rowHeight(): number;
    /**
     * 设置行高
     */
    set rowHeight(h: number);
    /**
     * 获取表头高度
     */
    get headerHeight(): number;
    /**
     * 设置表头高度
     */
    set headerHeight(h: number);
    /**
     * 获取表头起始日期
     */
    get startDate(): Date;
    /**
     * 获取表头截止日期
     */
    get endDate(): Date;
    /**
     * 获取表头的显示单位，用于切换
     */
    get headerUnit(): HeaderDateUnit;
    /**
     * 设置表头的显示单位
     */
    set headerUnit(unit: HeaderDateUnit);
    /**
     * 设置甘特属性参数，自动与当前的参数合并
     * @param opt
     */
    setGanttOptions(opt: ParamOptions): void;
    /**
     * 设置甘特表头的内容
     * @param start 起始日期
     * @param end 截止日期
     */
    setGanttHeaders(start: Date | number | string, end: Date | number | string): void;
    updateGanttHeaders(): void;
    private __addCNode;
    private __addTHeader;
    private static __checkType;
    private static __isComponent;
    /**
     * 拦截所有插槽内容节点，处理后统一使用。
     * @param nodes
     * @returns
     */
    setNodes(nodes: VNode[] | null): void;
    /**
     *  分别对不同组件进行整理
     * */
    customColumn(type: string, colVNodeKey: number, v: any): void;
    addSlot(name: string, slot: any): void;
    getSlot(name: string): any;
    /**
     * 重置甘特图的行高和列宽
     */
    resetSize(): void;
}
export default ParamData;

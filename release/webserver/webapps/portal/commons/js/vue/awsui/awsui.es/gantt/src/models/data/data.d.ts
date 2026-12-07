import { Row } from './row';
interface RowOperateOptions {
    index: number;
    uuid?: undefined | string;
    rowid?: undefined | string;
}
/**
 * 整个gantt项目的数据结构，整理外部的数据
 */
export declare class GanttData {
    /**
     * 数据集合，内部使用
     */
    data: Row[];
    /**
     * 源数据集合
     */
    originData: any[];
    private __start;
    private __end;
    private __hierarchy;
    private __selected;
    private __hovered;
    private __len;
    private readonly __that;
    constructor();
    /**
     * 初始化数据
     * @param data 源数据集合
     * @param options 数据属性参数
     */
    initData(data: any[], options?: DataOptions): void;
    /**
     * 获取数据的展示长度。可通过该属性计算wrap的完整高度
     */
    get len(): number;
    /**
     * 获取选中的信息
     */
    get selected(): RowOperateOptions;
    /**
     * 获取鼠标悬停的信息
     */
    get hovered(): RowOperateOptions;
    /**
     * 获取数据集合的最起始时间
     */
    get start(): Date | null;
    /**
     * 设置一个起始时间
     * @param v
     */
    setStart(v?: Date | null): void;
    /**
     * 获取数据集合的最截止时间
     */
    get end(): Date | null;
    /**
     * 设置一个截止时间
     * @param v
     */
    setEnd(v?: Date | null): void;
    private __createDataTree;
    private __createDataNode;
    /**
     * 更新起止时间
     */
    private __updateDate;
    /**
     * 更新数据
     * @param newData 新的数据集合
     * @param item 选中的内容，如果存在，将在更新数据后选中该内容
     * @returns
     */
    update(newData: any[], item?: Row | null, options?: DataOptions): void;
    /**
     * 更新算法
     * @param originData 原数据
     * @param newData 新数据
     * @param parentNode 父节点
     */
    private __diff;
    /**
     * 设置指定数据为选中内容
     * @param data 要选中的数据
     */
    setSelectedByData(data: Row): void;
    /**
     * 设置悬停项
     * @param options
     */
    setHovered(options: RowOperateOptions): void;
    /**
     * 设置选中项
     * @param options
     */
    setSelected(options: RowOperateOptions): void;
    /**
     * 获取整个数据集合的层级规模
     */
    get hierarchy(): number;
    /**
     * 获取数据的展平列表
     */
    get flatData(): Row[];
    private __flatten;
}
export default GanttData;

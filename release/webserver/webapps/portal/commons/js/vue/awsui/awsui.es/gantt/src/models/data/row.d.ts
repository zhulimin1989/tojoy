import { HeaderDateUnit } from '../../typings/ParamOptions';
export declare class Row {
    /**
     * 当前数据唯一 ID
     */
    readonly uuid: string;
    /**
     * 该数据索引位置
     */
    index: number;
    /**
     * 当前数据的父级路径集合
     */
    parentId: number[];
    /**
     * 父级节点
     */
    parentNode: Row | null;
    /**
     * 层级
     */
    level: number;
    /**
     * 子节点
     */
    children: Row[];
    /**
     * 数据属性
     */
    options: DataOptions & {
        sl?: string;
        el?: string;
    };
    /**
     * 该数据在展开状态下的索引位置，仅用于渲染
     */
    __uindex: number;
    private __data;
    private __isExpand;
    constructor();
    /**
     * 原始数据
     */
    get data(): any;
    /**
     * 是否展开
     */
    get isExpand(): boolean;
    /**
     * 起始时间
     */
    get start(): Date;
    /**
     * 截止时间
     */
    get end(): Date;
    /**
     * 进度
     */
    get progress(): any;
    setProgress(v: number): void;
    /**
     * 初始化数据
     * @param data 源数据
     * @param options 数据属性参数
     */
    initData(data: any, options: DataOptions): void;
    /**
     * 判断一个数据对象是否与当前数据对象相等
     * @param obj 需要判断的对象
     * @returns 返回 true 表示相等，否则不等
     */
    isSame(obj: any): boolean;
    /**
     * 复制当前数据
     * @returns 返回全新的数据
     */
    cloneData(): any;
    _clone(data: any): any;
    /**
     * 设置展开/闭合数据
     * @param expand true 为展开，false 为闭合
     */
    setExpand(expand: boolean): void;
    /**
     * 赋值起始日期，判断是否联动。如果联动，则先判断父节点，然后递归判断子节点
     * @param date 日期
     * @param unit 日期单位
     * @param linkage 联动
     */
    setStart(date: Date, unit: HeaderDateUnit, linkage?: boolean, modifyArr?: any[]): void;
    setEnd(date: Date, unit: HeaderDateUnit, linkage?: boolean, modifyArr?: any[]): void;
    /**
     * 逻辑上不需要子集联动。因为本身子集就不应该超过父级，这在创建内容时就应该避免。
     * 而且这里子集联动，会导致大量计算，如果数据很多，容易卡顿。
     * 并且，如果是分页，或者其他情况下数据不全，联动就没有意义。
     */
    private __setChildrenDate;
}
export default Row;

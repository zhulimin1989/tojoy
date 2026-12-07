import { TableHeaderDataOptions } from '../../typings/ParamOptions';
export declare class TableHeader {
    /**
     * 表头 key
     */
    key: number;
    /**
     * 表头对应 label 名
     */
    label: string;
    /**
     * 表头显示文字
     */
    text: string;
    private __w;
    constructor();
    initData(data: TableHeaderDataOptions): this;
    /**
     * 获取表头宽度
     */
    get width(): number;
    /**
     * 设置表头宽度
     * @param v
     */
    setWidth(v: number): void;
}
export default TableHeader;

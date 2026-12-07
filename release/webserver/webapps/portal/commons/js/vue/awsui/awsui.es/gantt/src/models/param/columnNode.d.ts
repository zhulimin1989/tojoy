import { VNode } from 'vue';
import { ColumnNodeDataOptions } from '../../typings/ParamOptions';
export declare class ColumnNode {
    /**
     * 节点key
     */
    key: number;
    /**
     * 节点 label 名
     */
    label: string;
    /**
     * 节点内容
     */
    node: VNode | null;
    /**
     * 是否合并
     */
    merge: boolean;
    constructor();
    initData(data: ColumnNodeDataOptions): this;
}
export default ColumnNode;

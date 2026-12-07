import { PropType } from 'vue';
import { Alignment } from '../../typings/ParamOptions';
declare const _default: {
    /**
     * 设置需要显示的内容字段
     */
    label: {
        type: StringConstructor;
    };
    tags: {
        type: ArrayConstructor;
    };
    /**
     * 自定义显示日期的格式。
     */
    dateFormat: {
        type: StringConstructor;
    };
    /**
     * 扁平风格
     */
    flat: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 背景颜色
     */
    sliderColor: {
        type: ArrayConstructor;
        default: string;
    };
    /**
     * 对齐方式
     * 接收 left, center, right
     */
    alignment: {
        type: PropType<Alignment>;
        default: string;
        validator: (v: Alignment) => boolean;
    };
    /**
     * 允许移动
     */
    move: {
        type: (FunctionConstructor | BooleanConstructor)[];
        default: () => boolean;
    };
    /**
     * 允许左侧移动
     */
    resizeLeft: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 允许右侧移动
     */
    resizeRight: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 空值内容
     */
    emptyData: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 允许父子级别移动时大小联动。如果设置为 true，在移动时会计算父子的最大边缘值，保证子内容不会超过父内容。
     */
    linkedResize: {
        type: BooleanConstructor;
    };
    /**
     * 启用进度条显示
     */
    progress: {
        type: BooleanConstructor;
        default: boolean;
    };
};
export default _default;

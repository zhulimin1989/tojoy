declare const _default: {
    /**
     * 数据键
     */
    label: {
        type: StringConstructor;
        required: boolean;
    };
    /**
     * 表头显示的文字，如果没有，则显示label
     */
    name: StringConstructor;
    width: {
        type: (StringConstructor | NumberConstructor)[];
        validator: (v: number | string) => boolean;
    };
    /**
     * 居中显示
     */
    center: {
        type: BooleanConstructor;
        default: boolean;
    };
    /**
     * 是否合并，一个函数，抛出当前数据，接收true / false，true为合并当前行，与前置列合并
     */
    merge: {
        type: (FunctionConstructor | BooleanConstructor)[];
        default: () => boolean;
    };
    /**
     * 自定义格式化显示日期。如果列内需要显示日期时间，提供一个格式化字符串
     * * 只有提供了该字段才会生效。哪怕只给了key，会使用 yyyy-MM-dd 进行解析
     * * 注意，这里不能提供默认值，否则所有数据都会被作为日期解析
     */
    dateFormat: StringConstructor;
    /**
     * 设置空数据显示内容。默认 "无数据 😢"
     */
    emptyData: {
        type: StringConstructor;
        default: string;
    };
    /**
     * 是否可以选择文本
     */
    selectable: {
        type: BooleanConstructor;
        default: boolean;
    };
};
export default _default;

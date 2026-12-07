declare const getColumnColorMap: (fieldName: string, componentSetting: any) => any;
declare const colorSwitchLabelPlus: {
    name: string;
    props: {
        value: StringConstructor;
        fieldName: StringConstructor;
        componentSetting: ObjectConstructor;
        label: StringConstructor;
        fieldType: StringConstructor;
    };
    render(instance: any): any;
};
export { colorSwitchLabelPlus, getColumnColorMap };

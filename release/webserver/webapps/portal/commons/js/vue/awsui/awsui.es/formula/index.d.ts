import { App } from "vue";
declare interface formulaOption {
    url: string;
    data: {
        sid: string;
        cmd: string;
        contextData: string;
    };
    callback?: (acList: any) => void;
}
declare interface dialogAfter {
    callback?: () => void;
}
declare const _default: {
    install: (app: App) => void;
    openFormula: (options: formulaOption, fun: dialogAfter) => void;
    closeFormula: () => void;
    formulaDialog: any;
};
export default _default;

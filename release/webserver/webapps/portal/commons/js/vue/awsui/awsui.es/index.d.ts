declare module 'axios' {
    interface AxiosResponse {
        result: string;
    }
}
import { App } from "vue";
import ElementUI from "./ele/index";
import "../static/css/reset.css";
import "../static/css/public.css";
import AwsuiCodemirror from "./codemirror/index";
import axios from "./api/awsAxios";
import getSid from "./utils/sid";
import tools from "./utils/tools";
import { ElAlert } from "element-plus";
declare const CodeMirror: any;
declare module '@vue/runtime-core' {
    interface ComponentCustomProperties {
        AWSPageContext?: {
            devUserInfo?: any;
            formulaLabelMap?: any;
            settingParam?: any;
            axiosBaseUrl?: string;
            production?: boolean;
            iconfontMap?: any;
        };
    }
}
declare const install: (app: App, opt: any) => void;
import AwsuiFormulaDialog from "./codemirror-impl/formula/index";
export { CodeMirror, AwsuiCodemirror, install, AwsuiFormulaDialog, ElementUI, getSid, tools, ElAlert, axios };
declare const _default: {
    HelloWorld: any;
    CodeMirror: any;
    AwsuiCodemirror: any;
    install: (app: App<any>, opt: any) => void;
    ElementUI: {
        Element: {
            version: string;
            install: (app: App<any>, options?: Partial<import("element-plus/lib/components").ConfigProviderProps> | undefined) => void;
        };
        install(app: App<any>): void;
    };
    tools: {
        tools: {
            getConstByName<T = any>(name: string, defaultValue: T): T;
            uuid(): string;
            uuid_kebab(): string;
            getCountIndex(type?: string | undefined): number;
            isNotNull(str: string): boolean;
            isNull(str: string): boolean;
            isNotNullObject(obj: any): boolean;
            queryObjectInArrayIndex(arr: string[], objKey: any, filed: string): number;
            filterParams(obj: {
                [x: string]: any;
            }): {};
            arrayFilterParams(arr: any[]): any[];
            isJsonFormatStr(str: string): boolean;
            getOffset: (elem: HTMLElement) => {
                top: number;
                left: number;
                height: number;
                width: number;
            };
            addCls: (toDom: HTMLElement, cls: string) => void;
            removeCls: (toDom: HTMLElement, cls: string) => void;
            _buildIndex(baseId: string, ...args: any[]): string;
            formatDate(date: Date, fmt: string): string;
            generMenuId(item: any, baseId: string, i?: number | null | undefined): void;
            getBrowser(): {
                isStrict: boolean;
                isOpera: boolean;
                isSafari: boolean;
                isIE: boolean;
                isIE6: boolean;
                isIE7: boolean;
                isIE8: boolean;
                isIE9: boolean;
                isIE10: boolean;
                isIE11: boolean;
                isGecko: boolean;
                isFirefox: boolean;
                isChrome: boolean;
                isBorderBox: boolean;
                isWindows: boolean;
                isMac: boolean;
                isAir: boolean;
                isLinux: boolean;
                isSecure: boolean;
                isIPhone: boolean;
                isIPhoneX: boolean;
                isIPad: boolean;
                isAWSMobilePortalApp: boolean;
                isAndroid: boolean;
                isDingtalk: boolean;
                isWechat: boolean;
                isWxWork: boolean;
                isFeishu: boolean;
                isWeLink: boolean;
                isMobile: boolean;
            };
            buildReleasePath(path: string, instance?: any): string;
            buildCustomFunction: (functionBody: string, ...args: any) => any;
            buildAsyncCustomFunction: (functionBody: string, ...args: any) => any;
            execCustomEvent: (functionBody: string, params: any, errorMsg?: string, thisParams?: any) => any;
            execAsyncCustomEvent: (functionBody: string, params: any, errorMsg?: string, thisParams?: any) => any;
            appendCSS: (style: string, id: string) => string;
            loadCSS: (url: string, fn?: () => void) => void;
            loadJS: (url: string, fn?: () => void) => void;
            loadJSPromise: (url: string, resolveParams?: any) => Promise<unknown>;
            replaceWXName: (isYijingWechat: boolean, str: string) => string;
            getClsManager: () => {
                new (id?: string): {
                    id: string;
                    get(): {
                        $el: HTMLElement;
                    };
                    set(style: string): void;
                    remove(): void;
                };
                cache: {
                    [id: string]: {
                        $el: HTMLElement;
                    };
                };
            };
            bindAllWWOpenData(isYijingWechat: boolean): void;
        };
        install(app: App<any>): void;
    };
    getSid: {
        exec(app: App<any>): Promise<any>;
    };
    axios: {
        config: (AWSPageContext: any, opt?: any) => void;
        get(params: any): void;
        post<T_1 = any>(params: {
            url: string;
            data: T_1;
        }): Promise<import("axios").AxiosResponse<any>>;
        upFile<T_2 = any>(params: {
            url: string;
            data: T_2;
        }): Promise<import("axios").AxiosResponse<any>>;
        aslp(params: any): Promise<import("axios").AxiosResponse<any>>;
    };
};
export default _default;

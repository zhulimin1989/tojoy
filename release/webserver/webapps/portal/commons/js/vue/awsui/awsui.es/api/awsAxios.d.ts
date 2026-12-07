declare module 'axios' {
    interface AxiosRequestConfig {
        awsuiConfig?: any;
    }
}
declare module 'axios' {
    interface AxiosResponse {
        awsuiConfig?: any;
    }
}
declare const _default: {
    config: (AWSPageContext: any, opt?: any) => void;
    get(params: any): void;
    post<T = any>(params: {
        url: string;
        data: T;
    }): Promise<import("axios").AxiosResponse<any>>;
    upFile<T_1 = any>(params: {
        url: string;
        data: T_1;
    }): Promise<import("axios").AxiosResponse<any>>;
    aslp(params: any): Promise<import("axios").AxiosResponse<any>>;
};
export default _default;

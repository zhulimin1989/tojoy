import { Row } from '../models/data/row';
declare const _default: (data: Row) => {
    isMerge: (m: string | boolean | ((data: any) => boolean)) => boolean;
    scopeData: (dateFormat: string | undefined) => {
        data: any;
        level: number;
    };
    textData: (tags: symbol | undefined, label: string | undefined, dateFormat: string | undefined, empty: string | undefined) => any;
};
export default _default;

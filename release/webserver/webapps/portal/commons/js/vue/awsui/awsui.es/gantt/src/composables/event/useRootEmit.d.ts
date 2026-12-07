import { Row } from '../../models/data/row';
declare const _default: () => {
    IFClickRow: (data: Row | undefined) => void;
    IFDblClickRow: (data: Row | undefined) => void;
    IFCheckedRow: (state: boolean, data: Row | undefined) => void;
    IFMoveSlider: (data: Array<any>, old: {
        start: Date;
        end: Date;
    }) => void;
    IFMoveProgress: (data: Row, old: number) => void;
    IFAddRow: (data: Row, level: any) => void;
    INoDateError: (date: Date) => void;
};
export default _default;

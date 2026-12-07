export declare function useCheckDate(): {
    isInArea: (date: Date) => boolean;
};
export declare function useToday(): {
    isTodayInArea: import("vue").ComputedRef<boolean>;
    showTodayLine: import("vue").ComputedRef<boolean | undefined>;
    todayLineStyle: import("vue").ComputedRef<{
        left: string;
        width: string;
        height: string;
        'background-color': string;
    }>;
    todayLeft: import("vue").ComputedRef<number>;
    todayArrowStyle: import("vue").ComputedRef<{
        left: string;
        'border-width': string;
        'border-color': string | undefined;
    }>;
};
export declare function useWeekend(): {
    weekendList: import("vue").ComputedRef<number[]>;
    weekendStyle: import("vue").ComputedRef<(item: number) => {
        left: string;
        width: string;
        height: string;
        'background-color': string;
    }>;
};
export declare function useJumpDate(): {
    handleJumpTo: (date: Date | undefined) => void;
    ganttRef: import("vue").Ref<HTMLDivElement | undefined>;
};

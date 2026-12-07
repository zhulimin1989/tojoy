import { HeaderDateOptions, HeaderDateUnit } from '../typings/ParamOptions';
/**
 * 创建日期的工厂函数，生成一个指定日期，如果无效，返回当日日期
 * @param date 日期
 */
export declare function createDate(date?: string | number | Date | null): Date;
/**
 * 判断给定的日期是否有效
 * @param date 日期
 */
export declare function isValidDate(date: number | Date | string): boolean;
export declare function getWeekStr(date: Date | number): string;
export declare function getMonthStr(date: Date | number): string;
export declare function getDayStr(date: Date | number): string;
/**
 * 获取两个日期间的所有日期列表
 * @param startDate
 * @param endDate
 * @param format
 */
export declare function dateList(startDate: string | number | Date, endDate: string | number | Date, unit: HeaderDateUnit): HeaderDateOptions[];
/**
 * 获取两个时间的间隔时间戳
 * @param startDate 起始日期
 * @param endDate 截止日期
 */
export declare function getDateInterval(startDate: string | number | Date, endDate: string | number | Date): number;
/**
 * 比较大小，返回字符，l 左小，r 右小，e 相等
 * @param date1 左日期
 * @param date2 右日期
 */
export declare function compareDate(date1: string | number | Date, date2: string | number | Date): "r" | "l" | "e";
/** ********************************** */
/** ********************************** */
/**
 * 计算日期偏移值，给定一个偏移值，返回新日期的时间戳
 * @param  date 日期
 * @param offset 日期偏移值的时间戳
 */
export declare function getDateOffset(date: string | number | Date, offset: number): number;
/**
 * 判断两个日期是否相等
 * @param date1
 * @param date2
 */
export declare function sameDate(date1: string | number | Date, date2: string | number | Date): boolean;
/**
 * 检测给出了内容是否可以转成一个日期对象，如果可以，返回日期对象，如果不能，返回null
 * @param date
 */
export declare function checkDate(date: string | number | Date): Date | null;
export declare type LanguageKey = 'zh' | 'en';
/**
 * 格式化时间
 * @param date 日期对象，或一个日期字符串，对其进行格式化
 * @param fmt 格式文本，y:年，q:季度，M:月，d:日，D:星期，H:小时，m:分钟，s:秒，S:毫秒。例：`yyyy-MM-dd`
 * @param lang 显示星期的文本，中文或者英文
 * @return 格式化的内容
 */
export declare function formatDate(date: Date | string | number, fmt?: string, lang?: LanguageKey): string;
export declare function getMillisecond(unit: HeaderDateUnit): number;

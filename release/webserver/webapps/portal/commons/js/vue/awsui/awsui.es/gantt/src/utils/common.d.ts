/**
 * 从任意对象中获取一个数字，如果无法获取，返回默认值（如果没有提供，返回0）
 * @param v 任何需要转成数字的内容
 * @param defaultNumber 默认值
 * @param radix A value between 2 and 36 that specifies the base of the number in string. If this argument is not supplied, strings with a prefix of '0x' are considered hexadecimal. All other strings are considered decimal.
 */
export declare function parseNumber(v: any, defaultNumber?: number, radix?: number): number;
/**
 * 生成uuid
 * @param len 指定uuid的长度
 * @param radix 进制，默认16进制
 */
export declare function uuid(len: number, radix?: number): string;
/**
 * 获得一个随机字符串
 * @param len 获取字符串长度
 */
export declare function getRandomString(len: number): string;
/**
 * 将短横线分隔样式转为驼峰样式
 * @param str 标签名
 */
export declare function kebabCasedToCamel(str: string): string;
/**
 * 将驼峰样式转为短横线分隔样式
 * @param str 标签名
 * @returns
 */
export declare function camelToKebabCased(str: string): string;
/**
 * 查找一个数组是否存在该元素，如果不存在，则将其添加
 */
export declare function addIfNotExist<T>(arr: T[], item: T): T[];

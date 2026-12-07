export declare function isDeepEqual(a: any, b: any): boolean;
/**
 * 对象类型是否为 Null
 * @param o 任意对象
 * @returns 如果为 Null 返回 true，否则返回 false
 */
export declare const isNull: (o: any) => o is null;
/**
 * 对象类型是否为 Undefined
 * @param o 任意对象
 * @returns 如果为 Undefined 返回 true，否则返回 false
 */
export declare const isUndefined: (o: any) => o is undefined;
/**
 * 对象类型是否为 Object
 * @param o 任意对象
 * @returns 如果为 Object 返回 true，否则返回 false
 */
export declare const isObject: (o: any) => o is Object;
/**
 * 对象类型是否为 Array
 * @param o 任意对象
 * @returns 如果为 Array 返回 true，否则返回 false
 */
export declare const isArray: (o: any) => o is any[];
/**
 * 对象类型是否为 Date
 * @param o 任意对象
 * @returns 如果为 Date 返回 true，否则返回 false
 */
export declare const isDate: (o: any) => o is Date;
/**
 * 对象类型是否为 Function
 * @param o 任意对象
 * @returns 如果为 Function 返回 true，否则返回 false
 */
export declare const isFunction: (o: any) => o is Function;
/**
 * 对象类型是否为 Boolean
 * @param o 任意对象
 * @returns 如果为 Boolean 返回 true，否则返回 false
 */
export declare const isBoolean: (o: any) => o is boolean;
/**
 * 对象类型是否为 String
 * @param o 任意对象
 * @returns 如果为 String 返回 true，否则返回 false
 */
export declare const isString: (o: any) => o is string;
/**
 * 对象类型是否为 Number
 * @param o 任意对象
 * @returns 如果为 Number 返回 true，否则返回 false
 */
export declare const isNumber: (o: any) => o is number;

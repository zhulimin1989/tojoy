import { App } from "vue";
import acAddress from "./src/ac-address.vue";
import acAddressContent from './src/ac-address-content.vue';
declare interface acOption {
    sid: '';
    width: number;
    resourceId: string;
    resourceType: string;
    assignmentTypes?: string;
    groupType: string;
    title: string;
    permissionType: string;
    accessModeScope: string;
    isRestrict: Boolean;
    callback?: (acList: any, type: string) => void;
}
declare const openAc: (options: acOption) => void;
declare const closeAc: () => void;
export { acOption, openAc, closeAc, acAddress, acAddressContent };
declare const _default: {
    install: (app: App) => void;
    openAc: (options: acOption) => void;
    closeAc: () => void;
};
export default _default;

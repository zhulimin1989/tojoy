import AwsuiAddress from './src/address.vue';
import AwsuiAddressTree from './src/address-tree.vue';
import type { App } from "vue";
declare const openAddress: (options: any) => void;
declare const closeAddress: () => void;
export { openAddress, closeAddress, AwsuiAddress, AwsuiAddressTree };
declare const _default: {
    install: (app: App) => void;
    openAddress: (options: any) => void;
    closeAddress: () => void;
};
export default _default;

export default popoverOverflowModifiers;
declare namespace popoverOverflowModifiers {
    namespace preventOverflow {
        namespace options {
            let rootBoundary: string;
        }
    }
    namespace hide {
        let enabled: boolean;
    }
    namespace flip {
        export namespace options_1 {
            let rootBoundary_1: string;
            export { rootBoundary_1 as rootBoundary };
        }
        export { options_1 as options };
    }
}

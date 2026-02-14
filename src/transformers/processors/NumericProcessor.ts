import AbstractProcessor from './AbstractProcessor';

export default class NumericProcessor extends AbstractProcessor<number> {
    protected process(value :number): string {
        return value.toString();
    }
}
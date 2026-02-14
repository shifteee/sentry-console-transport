import AbstractProcessor from './AbstractProcessor';

export default class FunctionProcessor extends AbstractProcessor<() => unknown> {
    protected process(val :() => unknown) :string {
        return `function ${val.name || 'anonimous'}`;
    }
}
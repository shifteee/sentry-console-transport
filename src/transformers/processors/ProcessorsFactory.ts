import type { SimpleFactory, Processor } from '../../../@types';

export default class ProcessorsFactory implements SimpleFactory<Processor> {
    private readonly queries :Map<string, Processor>;

    constructor() {
        this.queries = new Map();
    }

    register(type :string, entity :Processor) {
        this.queries.set(type, entity);
    }

    create(type :string) :Processor {
        return this.queries.get(type);
    }
}